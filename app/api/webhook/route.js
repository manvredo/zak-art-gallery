import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { getStockInfo } from '@/app/lib/offers';
import { createInvoicePdf } from '@/app/lib/invoice/createInvoicePdf';
import { addressLines, confirmationEmail, escapeHtml, formatEuro, sendMail } from '@/app/lib/mail/orderEmails';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// After payment: prints with stock tracking lose the bought quantity, every
// other product (originals) is marked sold and its reservation removed.
async function markProductsSold(lineItems) {
  for (const item of lineItems) {
    const productId = Number(item.price?.product?.metadata?.product_id);
    if (!productId) continue;

    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single();
    if (error) throw error;

    const stock = getStockInfo(product);
    if (stock) {
      const { error: updateError } = await supabase
        .from('products')
        .update({ stock_quantity: Math.max(0, stock.quantity - (item.quantity || 1)) })
        .eq('id', productId);
      if (updateError) throw updateError;
    } else {
      const { error: updateError } = await supabase
        .from('products')
        .update({ sold: true })
        .eq('id', productId);
      if (updateError) throw updateError;

      const { error: reservationError } = await supabase
        .from('product_reservations')
        .delete()
        .eq('product_id', productId);
      if (reservationError) throw reservationError;
    }
    console.log('Product updated after sale:', productId);
  }
}

// Builds our own invoice PDF (logo, VAT per item) for the confirmation email.
// The invoice number comes from the Stripe invoice. Returns null on failure.
async function getInvoiceAttachment(session, lineItems) {
  try {
    const invoice = session.invoice ? await stripe.invoices.retrieve(session.invoice) : null;
    const number = invoice?.number || session.id.slice(-12).toUpperCase();

    const paymentIntent = session.payment_intent
      ? await stripe.paymentIntents.retrieve(session.payment_intent, { expand: ['latest_charge'] })
      : null;

    const productIds = lineItems
      .map((item) => Number(item.price?.product?.metadata?.product_id))
      .filter(Boolean);
    const { data: products, error } = productIds.length
      ? await supabase.from('products').select('id, category').in('id', productIds)
      : { data: [] };
    if (error) throw error;

    const content = await createInvoicePdf({
      number,
      date: new Date(session.created * 1000),
      customer: {
        name: session.customer_details?.name,
        email: session.customer_details?.email,
        address: session.customer_details?.address,
      },
      shipping: session.collected_information?.shipping_details || session.shipping_details,
      charge: paymentIntent?.latest_charge,
      items: lineItems.map((item) => {
        const product = products.find((p) => p.id === Number(item.price?.product?.metadata?.product_id));
        return {
          name: item.description,
          quantity: item.quantity,
          amountTotal: item.amount_total,
          isPrint: product?.category === 'Prints',
        };
      }),
    });

    return { filename: `Rechnung-Invoice-${number}.pdf`, content };
  } catch (err) {
    console.error('Error creating invoice PDF:', err);
    return null;
  }
}

export async function POST(request) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    try {
      // Hole die Line Items von Stripe
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        expand: ['data.price.product']
      });
      
      // Speichere in Supabase
      const { error } = await supabase
        .from('orders')
        .insert({
          stripe_session_id: session.id,
          customer_email: session.customer_details.email,
          customer_name: session.customer_details.name,
          amount_total: session.amount_total,
          status: 'paid',
          items: lineItems.data,
          created_at: new Date().toISOString()
        });

      if (error) {
        console.error('Supabase error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      console.log('Order saved successfully:', session.id);

      if (session.payment_status === 'paid') {
        try {
          await markProductsSold(lineItems.data);
        } catch (soldError) {
          console.error('Error marking products sold:', soldError);
          // Continue - the order is saved, the product can be marked by hand
        }
      }

      // ======== EMAIL BENACHRICHTIGUNGEN ========

      const customerEmail = session.customer_details.email;
      const customerName = session.customer_details.name || '';
      // The language the customer chose for the checkout
      const language = session.locale === 'de' ? 'de' : 'en';
      const shipping = session.collected_information?.shipping_details || session.shipping_details;
      const invoiceAttachment = await getInvoiceAttachment(session, lineItems.data);
      const attachments = invoiceAttachment ? { attachments: [invoiceAttachment] } : {};

      // Each mail on its own: a bad customer address must not stop yours.
      let customerMailError = null;
      try {
        await sendMail(resend, {
          to: [customerEmail],
          replyTo: 'info@manfredzak.com',
          ...confirmationEmail({
            language,
            name: customerName,
            items: lineItems.data,
            total: session.amount_total,
            shipping,
            hasInvoice: Boolean(invoiceAttachment),
          }),
          ...attachments,
        });
      } catch (emailError) {
        customerMailError = emailError.message;
        console.error('Error sending confirmation email:', emailError);
      }

      // Email an dich (Admin)
      const itemList = lineItems.data
        .map((item) => `<li>${escapeHtml(item.description)} × ${item.quantity}: ${formatEuro(item.amount_total, 'de')}</li>`)
        .join('');
      try {
        await sendMail(resend, {
          to: [process.env.EMAIL_TO || 'info@manfredzak.com'],
          subject: `🎨 Neue Bestellung - ${customerName}`,
          html: `<div style="font-family:Arial,sans-serif;">
            <h2>Neue Bestellung</h2>
            ${customerMailError ? `<p style="background:#fde2e2;padding:12px;"><strong>Achtung: Die Bestätigung an den Käufer ging NICHT raus.</strong><br>${escapeHtml(customerMailError)}</p>` : ''}
            <p><strong>${escapeHtml(customerName)}</strong><br>${escapeHtml(customerEmail)}</p>
            <p><strong>Lieferadresse</strong><br>${addressLines(shipping).map(escapeHtml).join('<br>') || 'keine angegeben'}</p>
            <ul>${itemList}</ul>
            <p><strong>Gesamt: ${formatEuro(session.amount_total, 'de')}</strong></p>
            <p>Nach dem Verpacken: <a href="https://www.manfredzak.com/admin/orders">Bestellungen öffnen</a> und „Versendet“ wählen.</p>
          </div>`,
          ...attachments,
        });
      } catch (emailError) {
        console.error('Error sending admin email:', emailError);
      }

    } catch (error) {
      console.error('Error processing webhook:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}