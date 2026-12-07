"use client";

// Opens under an order row: items, shipping address and the "Versendet" form.

import { useEffect, useState } from 'react';
import { supabase } from '@/app/lib/supabaseClient';

async function api(path, options = {}) {
  const { data: { session } } = await supabase.auth.getSession();
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token}` },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Fehler ${response.status}`);
  return data;
}

export default function ShipOrder({ order, onShipped }) {
  const [details, setDetails] = useState(null);
  const [carrier, setCarrier] = useState('dhl');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api(`/api/admin/ship?id=${order.id}`).then(setDetails).catch((err) => setMessage(err.message));
  }, [order.id]);

  const send = async () => {
    setBusy(true);
    setMessage('');
    try {
      const { warning } = await api('/api/admin/ship', {
        method: 'POST',
        body: JSON.stringify({ id: order.id, carrier, trackingNumber }),
      });
      setMessage(`Versandmail an ${order.customer_email} verschickt.${warning ? ` Hinweis: ${warning}` : ''}`);
      onShipped();
    } catch (err) {
      setMessage(err.message);
    }
    setConfirming(false);
    setBusy(false);
  };

  if (!details) return <p className="text-sm text-gray-600">{message || 'Lade …'}</p>;

  return (
    <div className="grid gap-6 md:grid-cols-3 text-sm text-gray-800">
      <div>
        <p className="font-medium mb-1">Gekauft</p>
        {details.items.map((item) => <p key={item}>{item}</p>)}
      </div>
      <div>
        <p className="font-medium mb-1">Lieferadresse</p>
        {details.address.length ? details.address.map((line) => <p key={line}>{line}</p>) : <p>keine angegeben</p>}
      </div>
      <div>
        <p className="font-medium mb-1">Versand</p>
        {details.shipped && (
          <p className="mb-2">
            Versendet am {new Date(details.shipped.at).toLocaleDateString('de-DE')}
            {details.shipped.trackingNumber ? `, Nr. ${details.shipped.trackingNumber}` : ''}
          </p>
        )}
        <div className="flex flex-wrap gap-1 mb-2">
          {[['dhl', 'DHL'], ['dpd', 'DPD'], ['hermes', 'Hermes'], ['ups', 'UPS'], ['other', 'Andere']].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCarrier(key)}
              className={`px-3 py-1 border rounded ${carrier === key ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          placeholder="Sendungsnummer"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-2"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => (confirming ? send() : setConfirming(true))}
          className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-50"
        >
          {busy ? 'Sende …' : confirming ? `Wirklich an ${order.customer_email} senden` : 'Versendet – Mail schicken'}
        </button>
        {message && <p className="mt-2">{message}</p>}
      </div>
    </div>
  );
}
