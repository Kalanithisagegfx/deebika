import { createServer } from 'node:http';

const recipient = 'deebika02032005@gmail.com';
const port = Number(process.env.CONTACT_API_PORT || 3001);
const apiKey = process.env.RESEND_API_KEY?.trim();
const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim();
const origins = (process.env.CONTACT_ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);
const submissionsByIp = new Map();
const rateWindowMs = 10 * 60 * 1000;
const maxSubmissionsPerWindow = 5;
const maxBodyBytes = 12_000;

function respond(response, status, payload, origin) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (origin && origins.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers.Vary = 'Origin';
  }
  response.writeHead(status, headers);
  response.end(JSON.stringify(payload));
}

function isValidEmail(value) {
  return typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const server = createServer((request, response) => {
  const origin = request.headers.origin;
  if (origin && !origins.includes(origin)) {
    respond(response, 403, { ok: false, error: 'This origin is not allowed to submit the contact form.' });
    return;
  }

  if (request.method === 'OPTIONS' && request.url === '/api/contact') {
    response.writeHead(204, {
      ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '600'
    });
    response.end();
    return;
  }

  if (request.method !== 'POST' || request.url !== '/api/contact') {
    respond(response, 404, { ok: false, error: 'Not found.' }, origin);
    return;
  }

  const ip = request.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) || []).filter(timestamp => now - timestamp < rateWindowMs);
  if (recent.length >= maxSubmissionsPerWindow) {
    respond(response, 429, { ok: false, error: 'Too many messages. Please wait a few minutes and try again.' }, origin);
    return;
  }
  recent.push(now);
  submissionsByIp.set(ip, recent);

  let receivedBytes = 0;
  let tooLarge = false;
  const chunks = [];
  request.on('data', chunk => {
    if (tooLarge) return;
    receivedBytes += chunk.length;
    if (receivedBytes > maxBodyBytes) {
      tooLarge = true;
      chunks.length = 0;
      respond(response, 413, { ok: false, error: 'Message is too large.' }, origin);
      return;
    }
    chunks.push(chunk);
  });

  request.on('end', async () => {
    if (tooLarge) return;
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      respond(response, 400, { ok: false, error: 'Please submit a valid form.' }, origin);
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';

    if (honeypot) {
      respond(response, 400, { ok: false, error: 'Unable to submit this message.' }, origin);
      return;
    }
    if (!name || name.length > 120 || !isValidEmail(email) || !subject || subject.length > 200 || !message || message.length > 5_000) {
      respond(response, 400, { ok: false, error: 'Check the required fields and email address, then try again.' }, origin);
      return;
    }
    if (!apiKey || !fromAddress || /[\r\n]/.test(fromAddress)) {
      respond(response, 503, { ok: false, error: 'Email delivery is not configured on the server yet.' }, origin);
      return;
    }

    const plainText = [
      'Portfolio contact form submission',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      '',
      message
    ].join('\n');

    try {
      const providerResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: subject.replace(/[\r\n]/g, ' '),
          text: plainText
        })
      });
      const providerResult = await providerResponse.json().catch(() => null);
      if (!providerResponse.ok || !providerResult?.id) {
        console.error('[contact] Email provider rejected the message with status', providerResponse.status);
        respond(response, 502, { ok: false, error: 'The email service could not send the message. Please try again later.' }, origin);
        return;
      }
      respond(response, 200, { ok: true, id: providerResult.id }, origin);
    } catch {
      respond(response, 502, { ok: false, error: 'The email service could not be reached. Please try again later.' }, origin);
    }
  });
});

server.listen(port, () => {
  console.log(`Contact API listening on port ${port}`);
  if (!apiKey || !fromAddress) console.warn('Contact API is not ready to deliver email: configure RESEND_API_KEY and CONTACT_FROM_EMAIL.');
});
