import { redirect } from 'next/navigation';

// Old address of the shipping page.
export default function OldShippingPage() {
  redirect('/shipping');
}
