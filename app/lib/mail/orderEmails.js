// The e-mails around an order (confirmation, shipped, withdrawal received),
// in German and English and in one shared look. Table layout and inline
// styles, because mail programs ignore most CSS.

const INK = '#292e36';
const ACCENT = '#56697f';
const PAPER = '#efeeee';
const RULE = '#d9d4d2';
const SERIF = "Vollkorn, Georgia, 'Times New Roman', serif";
const SANS = 'Inter, Helvetica, Arial, sans-serif';
const SITE = 'https://www.manfredzak.com';

export const FROM = 'ZAK Fine Art <info@manfredzak.com>';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

export function formatEuro(cents, language) {
  return new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency: 'EUR' })
    .format((cents || 0) / 100);
}

export function addressLines(shipping) {
  const a = shipping?.address;
  if (!a) return [];
  let street = a.line1 || '';
  let extra = a.line2 || '';
  if (/^\d+\s*[a-zA-Z]?$/.test(extra.trim())) {
    street = `${street} ${extra.trim()}`;
    extra = '';
  }
  return [shipping.name, street, extra, [a.postal_code, a.city].filter(Boolean).join(' '), a.country].filter(Boolean);
}

const paragraph = (html) => `<p style="margin:0 0 16px;font:15px/1.65 ${SANS};color:${INK};">${html}</p>`;
const heading = (text) => `<h2 style="margin:28px 0 10px;font:normal 13px/1.4 ${SANS};letter-spacing:1.5px;text-transform:uppercase;color:${ACCENT};">${text}</h2>`;
const button = (href, label) => `<p style="margin:24px 0;"><a href="${href}" style="display:inline-block;padding:12px 28px;background:${INK};color:#ffffff;text-decoration:none;font:14px ${SANS};">${label}</a></p>`;

function layout({ language, title, body }) {
  const de = language === 'de';
  return `<!DOCTYPE html>
<html lang="${de ? 'de' : 'en'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:${PAPER};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;">
  <tr><td align="center" style="padding:36px 32px 20px;border-bottom:1px solid ${RULE};">
    <div style="font:600 20px ${SERIF};letter-spacing:5px;color:${INK};">ZAK FINE ART</div>
  </td></tr>
  <tr><td style="padding:32px;">
    <h1 style="margin:0 0 20px;font:normal 28px/1.25 ${SERIF};color:${INK};">${title}</h1>
    ${body}
    ${paragraph(de ? 'Herzliche Grüße<br>Manfred Zak' : 'Warm regards,<br>Manfred Zak')}
  </td></tr>
  <tr><td align="center" style="padding:24px 32px;border-top:1px solid ${RULE};font:12px/1.7 ${SANS};color:${ACCENT};">
    ZAK Fine Art · Manfred Zak · Rudolf-Breitscheid-Str. 24 · 17326 Brüssow<br>
    <a href="mailto:info@manfredzak.com" style="color:${ACCENT};">info@manfredzak.com</a> · <a href="${SITE}" style="color:${ACCENT};">manfredzak.com</a><br>
    <a href="${SITE}/terms" style="color:${ACCENT};">${de ? 'AGB' : 'Terms'}</a> ·
    <a href="${SITE}/withdrawal" style="color:${ACCENT};">${de ? 'Widerrufsbelehrung' : 'Right of withdrawal'}</a> ·
    <a href="${SITE}/vertrag-widerrufen" style="color:${ACCENT};">${de ? 'Vertrag widerrufen' : 'Withdraw from contract'}</a>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function itemTable(items, total, language) {
  const cell = `padding:12px 0;border-bottom:1px solid ${RULE};font:15px ${SERIF};color:${INK};`;
  const rows = items.map((item) => `<tr>
    <td style="${cell}">${escapeHtml(item.description)}${item.quantity > 1 ? ` × ${item.quantity}` : ''}</td>
    <td align="right" style="${cell}white-space:nowrap;">${formatEuro(item.amount_total, language)}</td>
  </tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
  <tr>
    <td style="padding:14px 0;font:600 15px ${SANS};color:${INK};">${language === 'de' ? 'Gesamtbetrag (inkl. MwSt.)' : 'Total (incl. VAT)'}</td>
    <td align="right" style="padding:14px 0;font:600 20px ${SERIF};color:${INK};">${formatEuro(total, language)}</td>
  </tr></table>`;
}

const addressBlock = (shipping, language) => {
  const lines = addressLines(shipping);
  if (!lines.length) return '';
  return heading(language === 'de' ? 'Lieferadresse' : 'Shipping address') + paragraph(lines.map(escapeHtml).join('<br>'));
};

export function confirmationEmail({ language, name, items, total, shipping, hasInvoice }) {
  const de = language === 'de';
  const body = [
    paragraph(de ? `Hallo ${escapeHtml(name)},` : `Dear ${escapeHtml(name)},`),
    paragraph(de
      ? 'vielen Dank für Ihren Kauf. Ihre Zahlung ist eingegangen. Ich verpacke Ihr Werk sorgfältig und verschicke es innerhalb von 2–3 Werktagen.'
      : 'thank you for your purchase. Your payment has arrived. I will pack your artwork carefully and ship it within 2–3 business days.'),
    heading(de ? 'Ihre Bestellung' : 'Your order'),
    itemTable(items, total, language),
    addressBlock(shipping, language),
    heading(de ? 'Wie es weitergeht' : 'What happens next'),
    paragraph(de
      ? 'Sobald das Paket unterwegs ist, bekommen Sie eine zweite E-Mail mit der Sendungsnummer. Der Versand ist versichert.'
      : 'As soon as the parcel is on its way you will receive a second e-mail with the tracking number. Shipping is insured.'),
    hasInvoice ? paragraph(de ? 'Ihre Rechnung liegt als PDF bei.' : 'Your invoice is attached as a PDF.') : '',
  ].join('');
  return {
    subject: de ? 'Ihre Bestellung bei ZAK Fine Art' : 'Your order at ZAK Fine Art',
    html: layout({ language, title: de ? 'Danke für Ihre Bestellung' : 'Thank you for your order', body }),
  };
}

export const CARRIERS = {
  dhl: { name: 'DHL', url: (n) => `https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=${n}` },
  dpd: { name: 'DPD', url: (n) => `https://tracking.dpd.de/status/de_DE/parcel/${n}` },
  hermes: { name: 'Hermes', url: (n) => `https://www.myhermes.de/empfangen/sendungsverfolgung/sendungsinformation#${n}` },
  ups: { name: 'UPS', url: (n) => `https://www.ups.com/track?tracknum=${n}` },
  other: { name: '', url: () => null },
};

export function shippedEmail({ language, name, items, total, shipping, carrier, trackingNumber }) {
  const de = language === 'de';
  const service = CARRIERS[carrier] || CARRIERS.other;
  const url = trackingNumber ? service.url(encodeURIComponent(trackingNumber)) : null;
  const via = service.name ? `${de ? ' mit ' : ' with '}${service.name}` : '';
  const body = [
    paragraph(de ? `Hallo ${escapeHtml(name)},` : `Dear ${escapeHtml(name)},`),
    paragraph(de ? `Ihr Werk ist gut verpackt und jetzt${via} unterwegs zu Ihnen.` : `your artwork is carefully packed and now on its way to you${via}.`),
    trackingNumber ? heading(de ? 'Sendungsnummer' : 'Tracking number') + paragraph(escapeHtml(trackingNumber)) : '',
    url ? button(url, de ? 'Sendung verfolgen' : 'Track parcel') : '',
    heading(de ? 'Ihre Bestellung' : 'Your order'),
    itemTable(items, total, language),
    addressBlock(shipping, language),
    paragraph(de
      ? 'Bitte prüfen Sie das Paket bei Ankunft. Ist etwas beschädigt, schicken Sie mir einfach ein paar Fotos.'
      : 'Please check the parcel on arrival. If anything is damaged, just send me a few photos.'),
  ].join('');
  return {
    subject: de ? 'Ihr Kunstwerk ist unterwegs' : 'Your artwork is on its way',
    html: layout({ language, title: de ? 'Ihr Werk ist unterwegs' : 'Your artwork is on its way', body }),
  };
}

// Acknowledgement of receipt required by § 356a BGB: content, date and time.
export function withdrawalEmail({ language, name, email, order, message, receivedAt }) {
  const de = language === 'de';
  const when = new Intl.DateTimeFormat(de ? 'de-DE' : 'en-GB', {
    dateStyle: 'long', timeStyle: 'medium', timeZone: 'Europe/Berlin',
  }).format(receivedAt);
  const rows = [
    [de ? 'Eingegangen am' : 'Received on', `${when} (${de ? 'deutsche Zeit' : 'German time'})`],
    ['Name', name],
    ['E-Mail', email],
    [de ? 'Bestellung' : 'Order', order],
    ...(message ? [[de ? 'Anmerkung' : 'Note', message]] : []),
  ].map(([label, value]) => `${heading(label)}${paragraph(escapeHtml(value).replace(/\n/g, '<br>'))}`).join('');
  const body = [
    paragraph(de ? `Hallo ${escapeHtml(name)},` : `Dear ${escapeHtml(name)},`),
    paragraph(de
      ? 'Ihre Widerrufserklärung ist bei mir eingegangen: „Ich widerrufe den Vertrag über die unten genannte Bestellung.“'
      : 'I have received your declaration: “I withdraw from the contract for the order named below.”'),
    rows,
    paragraph(de
      ? 'Diese Mail bestätigt den Eingang. Ich melde mich mit den nächsten Schritten zur Rücksendung.'
      : 'This e-mail confirms receipt. I will get back to you about the return.'),
  ].join('');
  return {
    subject: de ? 'Eingang Ihres Widerrufs' : 'We received your withdrawal',
    html: layout({ language, title: de ? 'Widerruf eingegangen' : 'Withdrawal received', body }),
  };
}

// Resend reports failures in the result instead of throwing.
export async function sendMail(resend, message) {
  const { error } = await resend.emails.send({ from: FROM, ...message });
  if (error) throw new Error(`Mail to ${message.to} failed: ${error.message}`);
}
