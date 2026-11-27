export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function isConfiguredUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes('your-') || trimmed.includes('placeholder') || trimmed === '#') {
    return false;
  }
  return /^https?:\/\//i.test(trimmed) || trimmed.startsWith('/');
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function buildMailtoHref(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const query = new URLSearchParams({
    subject: params.subject,
    body: params.body,
  });
  return `mailto:${encodeURIComponent(params.to)}?${query.toString()}`;
}
