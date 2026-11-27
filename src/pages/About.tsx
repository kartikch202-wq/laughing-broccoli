import { GraduationCap } from 'lucide-react';
import { useEffect } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { Badge } from '@/components/common/Badge';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExploringSection } from '@/components/sections/ExploringSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { profile } from '@/data/profile';

export default function About() {
  useEffect(() => {
    document.title = `About | ${profile.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AboutSection compact={false} />

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Academic Foundation"
            title="Education Journey"
            description="Edit institutions, specializations, and academic highlights directly in src/data/profile.ts."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {profile.education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.05}>
                <article className="glass-panel glass-panel-hover h-full rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={edu.status === 'Pursuing' ? 'cyan' : 'purple'}>
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.status}
                    </Badge>
                    <span className="font-mono text-xs text-ink-muted">{edu.period}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-ink-primary">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-cyan">{edu.field}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{edu.institution}</p>

                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{edu.summary}</p>

                  <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                    {edu.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-neon"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SkillsSection />
      <ExploringSection />
    </>
  );
}
