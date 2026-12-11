// Contact form -> email, as a Vercel function (the site itself stays static).
// It forwards the message with Resend's REST API (no SDK) and stores nothing.
// Env vars (Vercel project settings, never in the repo):
//   RESEND_API_KEY  Resend key with "sending" access
//   CONTACT_TO      inbox that receives the messages
//   CONTACT_FROM    optional; defaults to Resend's test sender, which can only deliver to the
//                   address of the Resend account itself (enough while there is no own domain)
// Answers JSON to the page's fetch, or a small HTML page when the browser posts without JS.

const LIMITS = { name: 120, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEXT = {
  es: { ok: 'Recibido. Te contesto pronto.', bad: 'Revisa los campos y vuelve a intentarlo.', fail: 'No se ha podido enviar.', back: 'Volver' },
  en: { ok: 'Got it. I’ll get back to you soon.', bad: 'Please check the fields and try again.', fail: 'It couldn’t be sent.', back: 'Back' },
  ca: { ok: 'Rebut. Et contesto aviat.', bad: 'Revisa els camps i torna-ho a provar.', fail: 'No s’ha pogut enviar.', back: 'Torna' },
};

function reply(request, status, key, lang) {
  const t = TEXT[lang] ?? TEXT.es;
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return Response.json({ ok: status === 200, message: t[key] }, { status });
  }
  const home = lang === 'es' ? '/' : `/${lang}/`;
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>VERTIGO</title><body style="background:#000;color:#f2f2f2;font:18px/1.5 monospace;padding:10vh 8vw">
<p>${t[key]}</p><p><a style="color:#ff4f1f" href="${home}#contacto">← ${t.back}</a></p>`;
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

export async function POST(request) {
  let data;
  try { data = await request.formData(); } catch { return reply(request, 400, 'bad', 'es'); }
  const get = (k) => String(data.get(k) ?? '').trim();
  const lang = ['es', 'en', 'ca'].includes(get('lang')) ? get('lang') : 'es';

  // Honeypot filled = a bot: pretend it worked and send nothing.
  if (get('website')) return reply(request, 200, 'ok', lang);

  const name = get('name'), email = get('email'), message = get('message');
  const valid = name && message && EMAIL_RE.test(email)
    && name.length <= LIMITS.name && email.length <= LIMITS.email && message.length <= LIMITS.message;
  if (!valid) return reply(request, 400, 'bad', lang);

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) { console.error('contact: RESEND_API_KEY or CONTACT_TO missing'); return reply(request, 500, 'fail', lang); }

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Web Vértigo <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `Web · ${name}`,
      text: `${message}\n\n— ${name} <${email}> · idioma: ${lang}`,
    }),
  });
  if (!r.ok) { console.error('contact: resend', r.status, await r.text()); return reply(request, 502, 'fail', lang); }
  return reply(request, 200, 'ok', lang);
}
