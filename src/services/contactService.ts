import { profile } from '@/data/profile';
import { buildMailtoHref } from '@/utils/helpers';
import type { ContactFormValues } from '@/utils/validators';

export interface ContactSubmissionResult {
  ok: boolean;
  mode: 'endpoint' | 'mailto' | 'configured-needed' | 'blocked';
  message: string;
  mailtoHref?: string;
}

const COOLDOWN_MS = 15_000;
let lastSubmissionTime = 0;

export async function submitContactMessage(
  values: ContactFormValues,
): Promise<ContactSubmissionResult> {
  // Honeypot spam protection: bots filling hidden `website` field are silently blocked
  if (values.website && values.website.trim().length > 0) {
    return {
      ok: false,
      mode: 'blocked',
      message: 'Submission flagged by spam protection.',
    };
  }

  const now = Date.now();
  if (now - lastSubmissionTime < COOLDOWN_MS) {
    return {
      ok: false,
      mode: 'blocked',
      message: 'Please wait a few seconds before sending another message.',
    };
  }

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        lastSubmissionTime = now;
        return {
          ok: true,
          mode: 'endpoint',
          message: 'Your message was sent successfully. Thank you for reaching out!',
        };
      }
    } catch {
      // Fall through gracefully to mailto fallback below
    }
  }

  const bodyText = `Hi ${profile.name},\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;

  if (profile.email.trim()) {
    lastSubmissionTime = now;
    const mailtoHref = buildMailtoHref({
      to: profile.email.trim(),
      subject: values.subject.trim(),
      body: bodyText,
    });
    return {
      ok: true,
      mode: 'mailto',
      message:
        'No backend email webhook is configured yet — your message is ready to send via your default email client.',
      mailtoHref,
    };
  }

  lastSubmissionTime = now;
  return {
    ok: true,
    mode: 'configured-needed',
    message:
      'Form validated! Add `email` in `src/data/profile.ts` or `VITE_CONTACT_ENDPOINT` in `.env` to enable live delivery or direct mailto launch.',
  };
}
