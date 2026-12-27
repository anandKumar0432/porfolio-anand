import nodemailer from 'nodemailer';

export interface ContactResult {
  status: number;
  payload: {
    ok: boolean;
    message: string;
  };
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

export async function sendContactEmail(
  rawBody: unknown,
  clientIp = 'unknown'
): Promise<ContactResult> {
  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      payload: {
        ok: false,
        message: 'Too many messages sent recently. Please wait a few minutes and try again.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return {
      status: 400,
      payload: { ok: false, message: 'Invalid request body.' },
    };
  }

  const body = rawBody as Record<string, unknown>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    return {
      status: 400,
      payload: { ok: false, message: 'Please complete your name, email, and message.' },
    };
  }

  if (name.length > 120 || email.length > 254 || message.length > 5000) {
    return {
      status: 400,
      payload: { ok: false, message: 'Message exceeds maximum allowed length.' },
    };
  }

  if (/[\r\n]/.test(name) || /[\r\n]/.test(email)) {
    return {
      status: 400,
      payload: { ok: false, message: 'Invalid characters in name or email.' },
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: 400,
      payload: { ok: false, message: 'Please enter a valid email address.' },
    };
  }

  const gmailUser = (process.env.GMAIL_USER || 'anandkumarsaidi2005@gmail.com').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailUser || !gmailPass) {
    return {
      status: 503,
      payload: {
        ok: false,
        message: `Contact email service is not configured yet. Please email ${gmailUser || 'anandkumarsaidi2005@gmail.com'} directly.`,
      },
    };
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

    return {
      status: 200,
      payload: { ok: true, message: 'Message sent successfully.' },
    };
  } catch (err) {
    console.error('Failed to send contact email:', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 502,
      payload: {
        ok: false,
        message: `Could not send right now. You can email directly at ${gmailUser}.`,
      },
    };
  }
}
