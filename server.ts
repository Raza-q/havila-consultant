import express, {type Request, type Response} from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', 1);
app.use(express.json({limit: '32kb'}));

interface EnquiryPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  submissionId?: unknown;
  website?: unknown; // Honeypot field for automated bots
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory rate limiting & duplicate suppression (bounded size)
const ipHits = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 8;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes

function pruneMaps(now: number): void {
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const kept = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (kept.length === 0) ipHits.delete(key);
      else ipHits.set(key, kept);
    }
  }
  if (recentSubmissions.size > 500) {
    for (const [key, ts] of recentSubmissions.entries()) {
      if (now - ts >= DUPLICATE_WINDOW_MS) recentSubmissions.delete(key);
    }
  }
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
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isAllowedFormspreeEndpoint(endpoint: string): boolean {
  try {
    const parsed = new URL(endpoint);
    return parsed.protocol === 'https:' && parsed.hostname === 'formspree.io' && parsed.pathname.startsWith('/f/');
  } catch {
    return false;
  }
}

async function sendViaResend(data: {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ok: true} | {ok: false; error: string}> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || 'Havila Consultant Enquiries <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return {ok: false, error: 'Resend delivery is not fully configured on the server.'};
  }

  const emailSubject = sanitizeHeaderValue(
    data.subject
      ? `Property Enquiry: ${data.subject} – ${data.fullName}`
      : `New Property Enquiry from ${data.fullName}`,
  );

  const plainText = [
    'New Property Enquiry — Havila Consultant',
    '--------------------------------------------------',
    `Full Name: ${data.fullName}`,
    `Phone Number: ${data.phone}`,
    `Email Address: ${data.email}`,
    `Subject: ${data.subject || '5-Bedroom Fully Furnished Duplex + BQ'}`,
    '',
    'Message:',
    data.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #173D30; max-width: 600px; line-height: 1.6;">
      <div style="background: #075B43; padding: 20px 24px; border-bottom: 4px solid #F5B900;">
        <h2 style="margin: 0; color: #FFFFFF; font-size: 20px;">New Property Enquiry</h2>
        <p style="margin: 4px 0 0; color: #F5B900; font-size: 13px;">Havila Consultant · Right Location. Right Investment.</p>
      </div>
      <div style="padding: 24px; background: #FFFFFF; border: 1px solid #ECEEE9;">
        <p style="margin: 0 0 12px;"><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p style="margin: 0 0 12px;"><strong>Phone Number:</strong> ${escapeHtml(data.phone)}</p>
        <p style="margin: 0 0 12px;"><strong>Email Address:</strong> ${escapeHtml(data.email)}</p>
        <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(
          data.subject || '5-Bedroom Fully Furnished Duplex + BQ',
        )}</p>
        <div style="padding: 16px; background: #F6F7F4; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(
          data.message,
        )}</div>
      </div>
    </div>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: emailSubject,
      text: plainText,
      html,
    }),
  });

  if (!response.ok) {
    console.error('Resend API error status:', response.status);
    return {
      ok: false,
      error: 'Unable to deliver your enquiry right now. Please try again or reach us via WhatsApp or phone.',
    };
  }

  return {ok: true};
}

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejbyby';

function getFormspreeEndpoint(): string {
  return process.env.FORMSPREE_ENDPOINT?.trim() || DEFAULT_FORMSPREE_ENDPOINT;
}

async function sendViaFormspree(data: {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ok: true} | {ok: false; error: string}> {
  const endpoint = getFormspreeEndpoint();
  if (!endpoint || !isAllowedFormspreeEndpoint(endpoint)) {
    return {ok: false, error: 'Formspree delivery endpoint is not properly configured.'};
  }

  const enquirySubject = data.subject || '5-Bedroom Fully Furnished Duplex + BQ Enquiry';

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      _replyto: data.email,
      _subject: `Havila Consultant Enquiry: ${enquirySubject}`,
      subject: enquirySubject,
      message: data.message,
    }),
  });

  if (!response.ok) {
    console.error('Formspree API error status:', response.status);
    return {
      ok: false,
      error: 'Unable to deliver your enquiry right now. Please try again or reach us via WhatsApp or phone.',
    };
  }

  return {ok: true};
}

app.post('/api/enquiry', async (req: Request, res: Response) => {
  const now = Date.now();
  pruneMaps(now);

  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const body = (req.body ?? {}) as EnquiryPayload;

  // Silent reject for bot honeypot triggers
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(400).json({
      error: 'Submission could not be processed. Please contact us via WhatsApp or phone.',
    });
    return;
  }

  // Rate limiting
  const hits = (ipHits.get(clientIp) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (hits.length >= MAX_REQUESTS_PER_WINDOW) {
    res.status(429).json({
      error: 'Too many enquiries sent recently. Please wait a few minutes or contact us via WhatsApp at 081435000041.',
    });
    return;
  }

  // Strict input validation
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const submissionId = typeof body.submissionId === 'string' ? body.submissionId.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    res.status(400).json({error: 'Please enter your full name (between 2 and 120 characters).'});
    return;
  }
  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (phone.length < 7 || phone.length > 30 || phoneDigits.length < 7) {
    res.status(400).json({error: 'Please enter a valid phone number.'});
    return;
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    res.status(400).json({error: 'Please enter a valid email address.'});
    return;
  }
  if (subject.length > 160) {
    res.status(400).json({error: 'Subject of enquiry must be 160 characters or fewer.'});
    return;
  }
  if (message.length < 10 || message.length > 2500) {
    res.status(400).json({error: 'Please enter a message between 10 and 2,500 characters.'});
    return;
  }

  // Duplicate submission guard
  const fingerprint = crypto
    .createHash('sha256')
    .update(`${email.toLowerCase()}|${phoneDigits}|${subject}|${message}|${submissionId}`)
    .digest('hex');

  const lastSeen = recentSubmissions.get(fingerprint);
  if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
    res.status(409).json({
      error: 'This enquiry was just submitted. Please wait a moment before sending again.',
    });
    return;
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim() && process.env.ENQUIRY_TO_EMAIL?.trim());
  const formspreeEndpoint = getFormspreeEndpoint();
  const hasFormspree = Boolean(formspreeEndpoint && isAllowedFormspreeEndpoint(formspreeEndpoint));

  if (!hasResend && !hasFormspree) {
    res.status(503).json({
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Online email delivery has not been configured yet. Please reach Havila Consultant directly on WhatsApp or call 081435000041.',
    });
    return;
  }

  try {
    hits.push(now);
    ipHits.set(clientIp, hits);

    const payload = {fullName, phone, email, subject, message};
    const result = hasResend ? await sendViaResend(payload) : await sendViaFormspree(payload);

    if (!result.ok) {
      res.status(502).json({error: result.error});
      return;
    }

    recentSubmissions.set(fingerprint, now);
    res.status(200).json({
      ok: true,
      message: 'Thank you for your enquiry. Your message has been sent to Havila Consultant.',
    });
  } catch (err) {
    console.error('Enquiry delivery error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(502).json({
      error: 'Could not reach the email delivery service. Please try again or contact us via WhatsApp at 081435000041.',
    });
  }
});

async function startServer(): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Havila Consultant server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
