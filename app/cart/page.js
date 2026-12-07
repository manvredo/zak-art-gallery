'use client';

import { useState } from 'react';
import CartPage from '@/app/components/CartPage';
import { useCart } from '@/app/context/CartContext';
import { useLanguage } from '@/app/context/LanguageContext';
import { supabase } from '@/app/lib/supabaseClient';

export default function Cart() {
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const { cart } = useCart();
  const { language } = useLanguage();

  const handleCheckout = async () => {
    try {
      setCheckoutLoading(true);
      setCheckoutError(null);

      // Logged-in customers get their account email prefilled in Stripe
      const { data: { session } } = await supabase.auth.getSession();

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(session?.access_token && { Authorization: `Bearer ${session.access_token}` }),
        },
        body: JSON.stringify({ items: cart, language }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Checkout error');
      }

      const { url } = await response.json();
      if (!url) throw new Error('No checkout URL received');
      window.location.href = url;

    } catch (error) {
      console.error('Checkout error:', error);
      setCheckoutError(error.message);
      setCheckoutLoading(false);
    }
  };

  return (
    <CartPage 
      onCheckout={handleCheckout}
      checkoutLoading={checkoutLoading}
      checkoutError={checkoutError}
    />
  );
}