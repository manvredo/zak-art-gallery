// "Versendet": sends the shipping mail for an order. Address and language come
// from the Stripe checkout session; carrier and tracking number are kept in the
// payment's metadata, so the database needs no new columns.

import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { getAdmin } from '@/app/lib/adminAuth';
import { addressLines, CARRIERS, sendMail, shippedEmail } from '@/app/lib/mail/orderEmails';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function loadOrder(id) {
  const { data: order, error } = await supabase.from('orders').select('*').eq('id', id).single();
  if (error || !order) throw new Error('Bestellung nicht gefunden');
  const session = await stripe.checkout.sessions.retrieve(order.stripe_session_id, { expand: ['payment_intent'] });
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
  return {
    order,
    session,
    items: lineItems.data,
    shipping: session.collected_information?.shipping_details || session.shipping_details,
    language: session.locale === 'de' ? 'de' : 'en',
  };
}

// Without id: all orders (the table is closed to the browser).
// With id: what was bought, where it goes, whether it was shipped.
export async function GET(request) {
  try {
    if (!(await getAdmin(supabase, request))) {
      return NextResponse.json({ error: 'Nicht erlaubt' }, { status: 403 });
    }
    const id = new URL(request.url).searchParams.get('id');
    if (!id) {
      const { data: orders, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return NextResponse.json({ orders });
    }
    const { items, shipping, session } = await loadOrder(id);
    const meta = session.payment_intent?.metadata || {};
    return NextResponse.json({
      items: items.map((item) => `${item.description} × ${item.quantity}`),
      address: addressLines(shipping),
      shipped: meta.shipped_at ? { at: meta.shipped_at, carrier: meta.carrier, trackingNumber: meta.tracking_number } : null,
    });
  } catch (err) {
    console.error('Order details error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!(await getAdmin(supabase, request))) {
      return NextResponse.json({ error: 'Nicht erlaubt' }, { status: 403 });
    }
    const { id, carrier = 'dhl', trackingNumber = '' } = await request.json();
    if (!CARRIERS[carrier]) return NextResponse.json({ error: 'Unbekannter Versanddienst' }, { status: 400 });
    const tracking = String(trackingNumber).trim().slice(0, 60);

    const { order, session, items, shipping, language } = await loadOrder(id);
    await sendMail(resend, {
      to: [order.customer_email],
      replyTo: 'info@manfredzak.com',
      ...shippedEmail({
        language,
        name: order.customer_name || '',
        items,
        total: order.amount_total,
        shipping,
        carrier,
        trackingNumber: tracking,
      }),
    });

    // The mail is out - failing to note that down must not look like a failure.
    const warnings = [];
    if (session.payment_intent?.id) {
      await stripe.paymentIntents
        .update(session.payment_intent.id, {
          metadata: { shipped_at: new Date().toISOString(), carrier, tracking_number: tracking },
        })
        .catch((err) => warnings.push(err.message));
    }
    const { error: statusError } = await supabase.from('orders').update({ status: 'shipped' }).eq('id', id);
    if (statusError) warnings.push(statusError.message);
    if (warnings.length) console.error('Shipping mail sent, but not recorded:', warnings);

    return NextResponse.json({ ok: true, warning: warnings.join(' ') || null });
  } catch (err) {
    console.error('Shipping mail error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
