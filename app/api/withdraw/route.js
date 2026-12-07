// Receives a withdrawal from /vertrag-widerrufen: tells the shop owner and
// sends the customer the acknowledgement of receipt.

import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { sendMail, withdrawalEmail } from '@/app/lib/mail/orderEmails';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, email, order, message = '', website, language } = await request.json();
    if (website) return NextResponse.json({ ok: true }); // bot

    const values = [name, email, order].map((v) => String(v || '').trim());
    if (values.some((v) => !v || v.length > 200) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[1]) || String(message).length > 2000) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const data = {
      language: language === 'de' ? 'de' : 'en',
      name: values[0],
      email: values[1],
      order: values[2],
      message: String(message).trim(),
      receivedAt: new Date(),
    };

    // The owner first: this one must arrive for the withdrawal to count here.
    const owner = withdrawalEmail({ ...data, language: 'de' });
    await sendMail(resend, {
      to: [process.env.EMAIL_TO || 'info@manfredzak.com'],
      replyTo: data.email,
      subject: `WIDERRUF von ${data.name}`,
      html: owner.html,
    });
    await sendMail(resend, { to: [data.email], replyTo: 'info@manfredzak.com', ...withdrawalEmail(data) });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Withdrawal error:', err);
    return NextResponse.json({ error: 'Could not send' }, { status: 500 });
  }
}
