import { ArrowRight, ExternalLink, Trophy } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { CertificationCard } from '@/components/cards/CertificationCard';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { achievements } from '@/data/achievements';
import { certifications } from '@/data/certifications';
import { isConfiguredUrl } from '@/utils/helpers';

interface AchievementsSectionProps {
  compact?: boolean;
}

export function AchievementsSection({ compact = true }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Credentials & Milestones"
          title="Certifications & Achievements"
          description="Verified courses, certifications, hackathons, and academic recognitions managed from src/data/certifications.ts & src/data/achievements.ts."
          action={
            compact ? (
              <Button to="/certifications" variant="ghost" size="sm">
                <span>All Credentials</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : undefined
          }
        />

        {/* Certifications & Courses Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <CertificationCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Hackathons, Awards & Publications Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {achievements.map((entry, idx) => {
            const hasLink = isConfiguredUrl(entry.link);
            return (
              <Reveal key={entry.id} delay={idx * 0.05}>
                <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="neon">
                        <Trophy className="h-3 w-3" aria-hidden="true" />
                        {entry.category}
                      </Badge>
                      <span className="font-mono text-xs text-ink-muted">{entry.date}</span>
                    </div>

                    <h3 className="mt-3 font-display text-base font-semibold text-ink-primary sm:text-lg">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-accent-cyan">
                      {entry.organization}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {entry.description}
                    </p>
                  </div>

                  {hasLink ? (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyan hover:text-white"
                    >
                      <span>View Reference</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
