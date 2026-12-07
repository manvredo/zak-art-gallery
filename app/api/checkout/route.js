import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { CartError, loadCartItems } from '@/app/lib/checkoutItems';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Returns the confirmed email of the logged-in customer, verified with
// Supabase from the access token, or null for guests.
async function getCustomerEmail(request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!token) return null;
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user?.email || !user.email_confirmed_at) return null;
  return user.email;
}

export async function POST(request) {
  try {
    const { items, language = 'de' } = await request.json();
    const customerEmail = await getCustomerEmail(request);

    // Names, prices and quantities come from the database, not from the request
    const cartItems = await loadCartItems(supabase, items);

    // Determine locale for Stripe Checkout
    const locale = language === 'de' ? 'de' : 'en';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'paypal', 'amazon_pay', 'klarna'],
      line_items: cartItems.map(item => ({
        price_data: {
          currency: 'eur',
          product_data: {
            name: item.name,
            ...(item.image && { images: [item.image] }),
            ...(item.description && { description: item.description }),
            // Lets the webhook mark the product sold / reduce stock after payment
            metadata: { product_id: String(item.id) },
          },
          unit_amount: Math.round(item.price * 100), // Stripe uses cents
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      ...(customerEmail && { customer_email: customerEmail }),
      success_url: `${request.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/cart?canceled=true`,
      locale: locale,
      shipping_address_collection: {
        // Free shipping covers Germany and Europe; other countries on request
        allowed_countries: [
          'DE', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'GR', 'HU', 'IE', 'IT',
          'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
          'CH', 'GB', 'NO', 'IS', 'LI',
        ]
      },
      // Automatically create invoice with receipt for customer
      invoice_creation: {
        enabled: true,
      },
      // Require the customer to actively accept the terms/withdrawal policy
      // before paying, per EU distance-selling disclosure requirements.
      consent_collection: {
        terms_of_service: 'required',
      },
      custom_text: {
        terms_of_service_acceptance: {
          message: locale === 'de'
            ? `Ich akzeptiere die [Allgemeinen Geschäftsbedingungen](${request.headers.get('origin')}/terms) und habe die [Widerrufsbelehrung](${request.headers.get('origin')}/withdrawal) zur Kenntnis genommen.`
            : `I accept the [Terms of Service](${request.headers.get('origin')}/terms) and have read the [Right of Withdrawal](${request.headers.get('origin')}/withdrawal).`,
        },
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err) {
    if (err instanceof CartError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    console.error('Stripe checkout error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}