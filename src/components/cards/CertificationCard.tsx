import { Award, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import type { CertificationEntry } from '@/types/experience';
import { isConfiguredUrl } from '@/utils/helpers';

interface CertificationCardProps {
  item: CertificationEntry;
}

export function CertificationCard({ item }: CertificationCardProps) {
  const hasCredentialLink = isConfiguredUrl(item.credentialUrl);

  return (
    <article className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/9] overflow-hidden bg-void/70">
        <img
          src={item.certificateImage}
          alt={`${item.title} certificate preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <Badge tone="purple">{item.kind}</Badge>
          {item.isPlaceholder ? <Badge tone="neutral">Editable</Badge> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent-cyan">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {item.organization}
            </span>
            <span className="font-mono">{item.date}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold text-ink-primary">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>

          {item.skills && item.skills.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-5 border-t border-white/8 pt-3.5">
          {hasCredentialLink ? (
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyan hover:text-white"
            >
              <span>Verify Credential</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-ink-muted">
              Add credentialUrl in src/data/certifications.ts
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
