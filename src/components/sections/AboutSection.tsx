import { ArrowRight, Compass, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { profile } from '@/data/profile';

interface AboutSectionProps {
  compact?: boolean;
}

export function AboutSection({ compact = true }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Beyond the Code."
          description="Engineering software systems where applied artificial intelligence, cloud infrastructure, and clean architecture meet."
          action={
            compact ? (
              <Button to="/about" variant="ghost" size="sm">
                <span>Full Profile &amp; Education</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : undefined
          }
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Creative Profile Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel relative h-full overflow-hidden rounded-3xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent-purple/15 blur-2xl"
              />

              <div className="relative flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent-cyan/40 bg-gradient-to-br from-accent-purple/30 to-accent-cyan/20 font-display text-xl font-bold text-white">
                  {profile.monogram}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-primary">
                    {profile.name}
                  </h3>
                  <p className="text-sm text-accent-cyan">{profile.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">{profile.location}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/8 bg-void/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-purple">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-ink-primary">
                    B.Tech Graduate | M.Tech Pursuing
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-void/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>Focus</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-ink-primary">
                    {profile.focusPillars.join(' | ')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-void/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-neon">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Interests</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                    {profile.interests.map((interest) => (
                      <li key={interest} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-neon" aria-hidden="true" />
                        <span>{interest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative, Philosophy & Goals */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <Badge tone="purple" className="mb-4">
                  Engineer &amp; Builder Mindset
                </Badge>

                <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {profile.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-ink-primary">
                    <Compass className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
                    Development Philosophy
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {profile.philosophy}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-ink-primary">
                    <Sparkles className="h-4 w-4 text-accent-purple" aria-hidden="true" />
                    Career Goals
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {profile.careerGoals}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
