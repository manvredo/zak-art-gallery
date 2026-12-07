"use client";

// Withdrawal function (§ 356a BGB): form without login, a separate
// confirmation step, then an acknowledgement by e-mail.

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

const TEXTS = {
  de: {
    title: 'Vertrag widerrufen',
    intro: 'Hier können Sie einen online geschlossenen Kauf widerrufen. Eine Begründung ist nicht nötig.',
    name: 'Ihr Name',
    email: 'E-Mail für die Eingangsbestätigung',
    order: 'Bestellung (Rechnungsnummer oder Titel des Werks und Kaufdatum)',
    message: 'Anmerkung (freiwillig)',
    next: 'Weiter',
    check: 'Bitte prüfen Sie Ihre Angaben. Mit „Widerruf bestätigen“ erklären Sie: Ich widerrufe den Vertrag über diese Bestellung.',
    back: 'Ändern',
    confirm: 'Widerruf bestätigen',
    sending: 'Sende …',
    done: 'Ihr Widerruf ist eingegangen. Die Eingangsbestätigung mit Datum und Uhrzeit ist an Ihre E-Mail-Adresse unterwegs.',
    error: 'Das hat nicht geklappt. Bitte schreiben Sie an info@manfredzak.com.',
    info: 'Zur Widerrufsbelehrung',
  },
  en: {
    title: 'Withdraw from contract',
    intro: 'Use this form to withdraw from a purchase made online. You do not need to give a reason.',
    name: 'Your name',
    email: 'E-mail for the acknowledgement',
    order: 'Order (invoice number, or title of the work and date of purchase)',
    message: 'Note (optional)',
    next: 'Continue',
    check: 'Please check your details. By clicking “Confirm withdrawal” you declare: I withdraw from the contract for this order.',
    back: 'Edit',
    confirm: 'Confirm withdrawal',
    sending: 'Sending …',
    done: 'Your withdrawal has been received. An acknowledgement with date and time is on its way to your e-mail address.',
    error: 'Something went wrong. Please write to info@manfredzak.com.',
    info: 'Information on the right of withdrawal',
  },
};

const EMPTY = { name: '', email: '', order: '', message: '', website: '' };

export default function WithdrawContractPage() {
  const { language } = useLanguage();
  const t = TEXTS[language] || TEXTS.en;
  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState('form'); // form | check | sending | done
  const [error, setError] = useState(false);

  const field = (key, { type = 'text', required = true, rows } = {}) => {
    const props = {
      id: key,
      required,
      maxLength: key === 'message' ? 2000 : 200,
      value: form[key],
      onChange: (e) => setForm({ ...form, [key]: e.target.value }),
      className: 'w-full border border-gray-300 rounded px-3 py-2 bg-white',
    };
    return (
      <div>
        <label htmlFor={key} className="block text-sm text-gray-700 mb-1">{t[key]}</label>
        {rows ? <textarea {...props} rows={rows} /> : <input {...props} type={type} />}
      </div>
    );
  };

  const submit = async () => {
    setStep('sending');
    setError(false);
    try {
      const response = await fetch('/api/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language }),
      });
      if (!response.ok) throw new Error();
      setStep('done');
    } catch {
      setError(true);
      setStep('check');
    }
  };

  return (
    <div className="min-h-screen py-32">
      <main className="max-w-xl mx-auto px-4">
        <h1 className="text-4xl font-light text-gray-900 mb-4">{t.title}</h1>

        {step === 'done' ? (
          <p className="text-gray-700 leading-relaxed">{t.done}</p>
        ) : step === 'form' ? (
          <form
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); setStep('check'); }}
          >
            <p className="text-gray-700 leading-relaxed">{t.intro}</p>
            {field('name')}
            {field('email', { type: 'email' })}
            {field('order')}
            {field('message', { required: false, rows: 3 })}
            {/* Honeypot against bots */}
            <input
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <button type="submit" className="px-6 py-3 bg-gray-900 text-white rounded">{t.next}</button>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">{t.check}</p>
            <dl className="bg-white rounded p-4 text-gray-800 text-sm space-y-2">
              {['name', 'email', 'order', 'message'].filter((key) => form[key]).map((key) => (
                <div key={key}>
                  <dt className="text-gray-500">{t[key]}</dt>
                  <dd className="whitespace-pre-wrap">{form[key]}</dd>
                </div>
              ))}
            </dl>
            {error && <p className="text-red-700">{t.error}</p>}
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep('form')} className="px-6 py-3 border border-gray-900 rounded">{t.back}</button>
              <button type="button" onClick={submit} disabled={step === 'sending'} className="px-6 py-3 bg-gray-900 text-white rounded disabled:opacity-50">
                {step === 'sending' ? t.sending : t.confirm}
              </button>
            </div>
          </div>
        )}

        <p className="mt-10 text-sm">
          <Link href="/withdrawal" className="underline text-gray-600">{t.info}</Link>
        </p>
      </main>
    </div>
  );
}
