import type { IncomingMessage, ServerResponse } from 'http';
import nodemailer from 'nodemailer';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(clientKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(clientKey, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n"]/g, ' ').trim();
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  return new Promise((resolve) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk: Buffer | string) => {
      size += chunk.length;
      if (size > 16 * 1024) {
        resolve(null);
        req.destroy();
        return;
      }
      raw += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : null);
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, message: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      message: 'Too many messages sent recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const rawBody = await readJsonBody(req);
  if (!rawBody || typeof rawBody !== 'object') {
    res.status(400).json({ ok: false, message: 'Invalid request body.' });
    return;
  }

  const body = rawBody as Record<string, unknown>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    res.status(400).json({ ok: false, message: 'Please complete your name, email, and message.' });
    return;
  }

  if (name.length > 120 || email.length > 254 || message.length > 5000) {
    res.status(400).json({ ok: false, message: 'Message exceeds maximum allowed length.' });
    return;
  }

  if (/[\r\n]/.test(name) || /[\r\n]/.test(email)) {
    res.status(400).json({ ok: false, message: 'Invalid characters in name or email.' });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ ok: false, message: 'Please enter a valid email address.' });
    return;
  }

  const gmailUser = (process.env.GMAIL_USER || 'anandkumarsaidi2005@gmail.com').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailUser || !gmailPass) {
    res.status(503).json({
      ok: false,
      message: `Contact email service is not configured yet. Please email ${gmailUser || 'anandkumarsaidi2005@gmail.com'} directly.`,
    });
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = sanitizeHeaderValue(name);
    const escapedName = escapeHtml(name);
    const escapedEmail = escapeHtml(email);
    const escapedMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: `"${safeName} (Portfolio)" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `Portfolio inquiry from ${safeName}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111111; max-width: 600px;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">New Portfolio Inquiry</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapedName}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapedEmail}">${escapedEmail}</a></p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="margin: 0; white-space: pre-wrap;">${escapedMessage}</p>
        </div>
      `,
    });

    res.status(200).json({ ok: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Failed to send contact email:', err instanceof Error ? err.message : 'Unknown error');
    res.status(502).json({
      ok: false,
      message: `Could not send right now. You can email directly at ${gmailUser}.`,
    });
  }
}
