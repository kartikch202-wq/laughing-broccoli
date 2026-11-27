import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { SkillCard } from '@/components/cards/SkillCard';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { skillCategories } from '@/data/skills';
import { cn } from '@/utils/helpers';

export function SkillsSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCategoryId === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.id === selectedCategoryId);
  }, [selectedCategoryId]);

  return (
    <section id="skills" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Skills & Stack"
          description="Organized across AI, Generative AI, Software Engineering, Cloud, Security, and Data — easily editable in src/data/skills.ts."
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => setSelectedCategoryId('all')}
            className={cn(
              'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
              selectedCategoryId === 'all'
                ? 'border-accent-purple/60 bg-accent-purple/20 text-white'
                : 'border-white/10 bg-surface/70 text-ink-muted hover:border-white/25 hover:text-ink-primary',
            )}
          >
            All Domains
          </button>

          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === category.id}
              onClick={() => setSelectedCategoryId(category.id)}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                selectedCategoryId === category.id
                  ? 'border-accent-cyan/60 bg-accent-cyan/15 text-white'
                  : 'border-white/10 bg-surface/70 text-ink-muted hover:border-white/25 hover:text-ink-primary',
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Dynamic Category Blocks */}
        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <div className="rounded-3xl border border-white/8 bg-surface/40 p-5 sm:p-7">
                <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-primary sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="text-xs text-ink-muted sm:text-sm">{category.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-accent-cyan">
                    {category.skills.length} tools
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} accent={category.accent} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
