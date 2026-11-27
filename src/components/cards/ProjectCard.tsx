import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/common/Badge';
import type { ProjectItem } from '@/types/project';
import { cn, isConfiguredUrl } from '@/utils/helpers';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLive = isConfiguredUrl(project.liveUrl);

  return (
    <article
      className={cn(
        'glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-2xl',
        featuredLayout && 'md:col-span-2 md:grid md:grid-cols-12',
      )}
    >
      {/* Visual Preview */}
      <Link
        to={`/projects/${project.slug}`}
        className={cn(
          'relative block overflow-hidden bg-void/70',
          featuredLayout ? 'aspect-[16/10] md:col-span-6 md:aspect-auto md:h-full' : 'aspect-[16/10]',
        )}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <Badge tone="cyan">{project.category}</Badge>
          {project.featured ? (
            <Badge tone="purple">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </Badge>
          ) : null}
        </div>
      </Link>

      {/* Card Body */}
      <div
        className={cn(
          'flex flex-1 flex-col justify-between p-5 sm:p-6',
          featuredLayout && 'md:col-span-6 md:p-7',
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {project.status}
            </span>
          </div>

          <Link to={`/projects/${project.slug}`} className="mt-2 block">
            <h3 className="font-display text-xl font-semibold text-ink-primary transition-colors group-hover:text-accent-cyan sm:text-2xl">
              {project.title}
            </h3>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {project.shortDescription}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-colors hover:text-white"
          >
            <span>Architecture &amp; Details</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-ink-muted transition-colors hover:border-white/25 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            ) : null}

            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex items-center gap-1 rounded-lg border border-accent-purple/35 bg-accent-purple/10 px-2.5 py-1.5 text-xs text-[#C4B5FD] transition-colors hover:bg-accent-purple/20"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
