import { Compass } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { profile } from '@/data/profile';
import { cn } from '@/utils/helpers';

const accentDot: Record<'purple' | 'cyan' | 'neon', string> = {
  purple: 'bg-accent-purple',
  cyan: 'bg-accent-cyan',
  neon: 'bg-accent-neon',
};

export function ExploringSection() {
  return (
    <section id="exploring" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Continuous Learning"
          title="Currently Exploring"
          description="Deepening research and engineering intuition across emerging AI architectures, cloud systems, and security."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.exploring.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="glass-panel glass-panel-hover group h-full rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-cyan">
                    <span
                      className={cn('h-2 w-2 rounded-full', accentDot[item.accent])}
                      aria-hidden="true"
                    />
                    {item.tag}
                  </span>
                  <Compass
                    className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent-cyan"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
