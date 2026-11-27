import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import type { ExperienceEntry } from '@/types/experience';

interface ExperienceCardProps {
  item: ExperienceEntry;
}

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article className="glass-panel glass-panel-hover relative rounded-2xl p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent-purple/35 bg-gradient-to-br from-accent-purple/20 to-accent-cyan/10 font-display text-sm font-bold text-ink-primary">
            {item.companyLogo ? (
              <img
                src={item.companyLogo}
                alt={`${item.company} logo`}
                loading="lazy"
                className="h-8 w-8 rounded-lg object-contain"
              />
            ) : (
              item.companyMonogram
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-semibold text-ink-primary sm:text-xl">
                {item.role}
              </h3>
              <Badge tone="purple">{item.employmentType}</Badge>
              {item.isPlaceholder ? <Badge tone="neutral">Editable Template</Badge> : null}
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-accent-cyan">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.company}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-ink-muted sm:flex-col sm:items-end sm:gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Calendar className="h-3.5 w-3.5 text-accent-purple" aria-hidden="true" />
            {item.startDate} — {item.endDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
            {item.location}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
        {item.description}
      </p>

      {item.achievements.length > 0 ? (
        <ul className="mt-4 space-y-2 text-sm text-ink-primary/90">
          {item.achievements.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-neon"
                aria-hidden="true"
              />
              <span className="leading-relaxed text-ink-muted">{point}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
        {item.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
