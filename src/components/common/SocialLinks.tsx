import { Github, Globe, Linkedin, Mail, Terminal } from 'lucide-react';
import { socialLinks } from '@/data/socialLinks';
import { cn, isConfiguredUrl } from '@/utils/helpers';

interface SocialLinksProps {
  compact?: boolean;
  className?: string;
}

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  globe: Globe,
  terminal: Terminal,
} as const;

export function SocialLinks({ compact = false, className }: SocialLinksProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {socialLinks.map((item) => {
        const Icon = iconMap[item.icon];
        const hasValidHref =
          item.href.startsWith('mailto:') || isConfiguredUrl(item.href);

        if (!hasValidHref) {
          return (
            <span
              key={item.id}
              title={`${item.label}: ${item.handle}`}
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/12 bg-surface/60 px-3 py-2 text-xs text-ink-muted"
            >
              <Icon className="h-4 w-4 text-ink-muted/80" aria-hidden="true" />
              {!compact && <span>{item.label} (Editable)</span>}
            </span>
          );
        }

        const isExternal = item.href.startsWith('http');

        return (
          <a
            key={item.id}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface/80 px-3.5 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {!compact && <span>{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
