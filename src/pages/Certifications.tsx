import { useEffect, useState } from 'react';
import { CertificationCard } from '@/components/cards/CertificationCard';
import { Badge } from '@/components/common/Badge';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { achievements } from '@/data/achievements';
import { certifications } from '@/data/certifications';
import { profile } from '@/data/profile';
import type { CredentialKind } from '@/types/experience';
import { cn, isConfiguredUrl } from '@/utils/helpers';

const KINDS: Array<'All' | CredentialKind> = [
  'All',
  'Certification',
  'Course',
  'Hackathon',
  'Award',
  'Publication',
];

export default function Certifications() {
  const [selectedKind, setSelectedKind] = useState<'All' | CredentialKind>('All');

  useEffect(() => {
    document.title = `Certifications & Achievements | ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  const filteredCertifications = certifications.filter(
    (item) => selectedKind === 'All' || item.kind === selectedKind,
  );

  const filteredAchievements = achievements.filter(
    (item) =>
      selectedKind === 'All' ||
      (selectedKind as string) === item.category,
  );

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Verified Growth"
          title="Certifications & Achievements"
          description="Centralized credentials, courses, hackathons, and publications. Customize in src/data/certifications.ts and src/data/achievements.ts."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter credentials">
          {KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              role="tab"
              aria-selected={selectedKind === kind}
              onClick={() => setSelectedKind(kind)}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                selectedKind === kind
                  ? 'border-accent-purple/60 bg-accent-purple/20 text-white'
                  : 'border-white/10 bg-surface/70 text-ink-muted hover:border-white/25 hover:text-ink-primary',
              )}
            >
              {kind}
            </button>
          ))}
        </div>

        {filteredCertifications.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCertifications.map((item) => (
              <CertificationCard key={item.id} item={item} />
            ))}
          </div>
        ) : null}

        {filteredAchievements.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {filteredAchievements.map((entry) => (
              <article
                key={entry.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="neon">{entry.category}</Badge>
                    <span className="font-mono text-xs text-ink-muted">{entry.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                    {entry.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-accent-cyan">
                    {entry.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {entry.description}
                  </p>
                </div>

                {isConfiguredUrl(entry.link) ? (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 font-mono text-xs text-accent-cyan hover:text-white"
                  >
                    Open Reference &rarr;
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
