export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field for spam protection
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 80) {
    errors.name = 'Name must be under 80 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please add a short subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 120) {
    errors.subject = 'Subject must be under 120 characters.';
  }

  if (!message) {
    errors.message = 'Please write your message.';
  } else if (message.length < 15) {
    errors.message = 'Message should be at least 15 characters so I have enough context.';
  } else if (message.length > 2500) {
    errors.message = 'Message must be under 2,500 characters.';
  }

  return errors;
}
