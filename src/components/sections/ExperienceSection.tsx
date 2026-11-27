import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { ExperienceCard } from '@/components/cards/ExperienceCard';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { experiences } from '@/data/experience';

interface ExperienceSectionProps {
  compact?: boolean;
}

export function ExperienceSection({ compact = true }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Career Timeline"
          title="Experience & Internships"
          description="Hands-on engineering across AI, software development, and cloud security. Edit entries directly in src/data/experience.ts."
          action={
            compact ? (
              <Button to="/experience" variant="ghost" size="sm">
                <span>View Detailed Timeline</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : undefined
          }
        />

        <div className="relative space-y-6 pl-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-accent-purple before:via-accent-cyan/60 before:to-transparent sm:pl-8 sm:before:left-[11px]">
          {experiences.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[18px] top-7 h-3.5 w-3.5 rounded-full border-2 border-accent-cyan bg-void shadow-glow-cyan sm:-left-[27px]"
              />
              <ExperienceCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
