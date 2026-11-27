import { CheckCircle2, Download, Mail, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SocialLinks } from '@/components/common/SocialLinks';
import { profile } from '@/data/profile';
import { submitContactMessage, type ContactSubmissionResult } from '@/services/contactService';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/utils/validators';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);

  const handleChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactMessage(values);
      setResult(response);
      if (response.ok && response.mode === 'endpoint') {
        setValues(INITIAL_FORM);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an interesting idea? Let's build something."
          description="Open to Software Developer, AI Engineer, and Machine Learning Engineer roles, internships, and collaborative builds."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Info & Socials */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div className="space-y-5">
                <div className="rounded-2xl border border-white/8 bg-void/60 p-4">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Direct Email
                  </span>
                  {profile.email ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1.5 block text-sm font-medium text-ink-primary hover:text-accent-cyan"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Editable placeholder — add your email in{' '}
                      <code className="font-mono text-xs text-accent-cyan">
                        src/data/profile.ts
                      </code>
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-white/8 bg-void/60 p-4">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-purple">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Location &amp; Status
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink-primary">
                    {profile.location} &bull; {profile.availability}
                  </p>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Profiles &amp; Links
                  </p>
                  <SocialLinks />
                </div>
              </div>

              <div className="mt-8 border-t border-white/8 pt-6">
                <Button href={profile.resume} download variant="secondary" className="w-full">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="w-full rounded-xl border border-white/12 bg-void/70 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full rounded-xl border border-white/12 bg-void/70 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.email ? (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Role opportunity, AI project collaboration, etc."
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className="w-full rounded-xl border border-white/12 bg-void/70 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-cyan focus:outline-none"
                />
                {errors.subject ? (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about the opportunity, timeline, or project idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="w-full resize-y rounded-xl border border-white/12 bg-void/70 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-accent-cyan focus:outline-none"
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {result ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-2xl border p-4 text-sm ${
                    result.ok
                      ? 'border-accent-neon/35 bg-accent-neon/10 text-ink-primary'
                      : 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-neon" aria-hidden="true" />
                    <div>
                      <p>{result.message}</p>
                      {result.mailtoHref ? (
                        <a
                          href={result.mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan underline underline-offset-4 hover:text-white"
                        >
                          Open Email Client Draft
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-xs text-ink-muted">
                  Protected with validation &amp; spam honeypot.
                </span>
                <Button type="submit" disabled={submitting} variant="primary" size="md">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
