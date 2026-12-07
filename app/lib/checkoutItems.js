// Builds the checkout cart from the DATABASE: the browser only says which
// product it wants (and how many) - name, price and availability never come
// from the request, so a manipulated cart can't change what is charged.

import { getEffectivePrice, getStockInfo } from '@/app/lib/offers';
import { normalizeAccessCode } from '@/app/lib/reservations';

export class CartError extends Error {}

export async function loadCartItems(supabase, items) {
  if (!Array.isArray(items) || !items.length) throw new CartError('Your cart is empty.');

  const ids = items.map((item) => Number(item?.id));
  if (ids.some((id) => !Number.isInteger(id) || id <= 0) || new Set(ids).size !== ids.length) {
    throw new CartError('Your cart is invalid. Please add the artworks again.');
  }

  const { data: products, error } = await supabase.from('products').select('*').in('id', ids);
  if (error) throw error;

  const { data: reservations, error: reservationsError } = await supabase
    .from('product_reservations')
    .select('product_id, access_code')
    .in('product_id', ids);
  if (reservationsError) throw reservationsError;

  return items.map((item) => {
    const product = products.find((p) => p.id === Number(item.id));
    if (!product) throw new CartError('An artwork in your cart no longer exists.');
    if (product.sold || product.offline) {
      throw new CartError(`"${product.name}" is no longer available.`);
    }
    if (product.reserved) {
      const reservation = reservations.find((r) => r.product_id === product.id);
      if (!reservation || reservation.access_code !== normalizeAccessCode(item.reservation_code)) {
        throw new CartError(`"${product.name}" is reserved for another customer.`);
      }
    }

    const price = getEffectivePrice(product);
    if (product.on_request || !Number.isFinite(price) || price <= 0) {
      throw new CartError(`"${product.name}" is only available on request.`);
    }

    // Originals exist once; only prints with tracked stock can be bought twice.
    const stock = getStockInfo(product);
    const quantity = stock ? Number(item.quantity) || 1 : 1;
    if (stock && (!Number.isInteger(quantity) || quantity < 1 || quantity > stock.quantity)) {
      throw new CartError(`"${product.name}" is not available in this quantity.`);
    }

    return {
      id: product.id,
      name: product.name,
      description: product.description || '',
      // The picture is only decoration on the Stripe page.
      image: typeof item.image === 'string' && item.image.startsWith('https://') ? item.image : null,
      price,
      quantity,
    };
  });
}
