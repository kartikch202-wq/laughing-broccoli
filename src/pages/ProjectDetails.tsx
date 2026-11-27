import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { isConfiguredUrl } from '@/utils/helpers';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project
      ? `${project.title} | ${profile.name}`
      : `Project Not Found | ${profile.name}`;
  }, [project]);

  if (!project) {
    return (
      <section className="py-24">
        <Container className="max-w-2xl text-center">
          <Badge tone="neutral">404 // Project</Badge>
          <h1 className="mt-4 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
            Project not found
          </h1>
          <p className="mt-3 text-sm text-ink-muted sm:text-base">
            The project slug <code className="font-mono text-accent-cyan">{slug}</code> does not
            exist in <code className="font-mono text-accent-cyan">src/data/projects.ts</code>.
          </p>
          <Button to="/projects" variant="primary" className="mt-6">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Button>
        </Container>
      </section>
    );
  }

  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLive = isConfiguredUrl(project.liveUrl);

  return (
    <article className="py-14 sm:py-20">
      <Container className="max-w-5xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent-cyan"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="cyan">{project.category}</Badge>
            {project.featured ? (
              <Badge tone="purple">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Featured
              </Badge>
            ) : null}
            <Badge tone="neutral">{project.status}</Badge>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {hasGithub ? (
              <Button href={project.githubUrl!} target="_blank" rel="noopener noreferrer" variant="secondary">
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
              </Button>
            ) : (
              <span className="rounded-xl border border-dashed border-white/15 px-3.5 py-2 font-mono text-xs text-ink-muted">
                Add githubUrl in src/data/projects.ts
              </span>
            )}

            {hasLive ? (
              <Button href={project.liveUrl!} target="_blank" rel="noopener noreferrer" variant="primary">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </Button>
            ) : null}
          </div>
        </header>

        {/* Hero Preview */}
        <div className="glass-panel mt-10 overflow-hidden rounded-3xl">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Overview, Problem & Solution */}
        <div className="mt-10 grid gap-6">
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
              Project Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.overview}
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-lg font-bold text-accent-purple sm:text-xl">
                Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {project.problemStatement}
              </p>
            </section>

            <section className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-lg font-bold text-accent-cyan sm:text-xl">
                Solution Approach
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {project.solution}
              </p>
            </section>
          </div>

          {/* Architecture & Technologies */}
          <div className="grid gap-6 md:grid-cols-12">
            <section className="glass-panel rounded-3xl p-6 md:col-span-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink-primary sm:text-xl">
                <Layers className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
                Architecture Flow
              </h2>
              <ol className="mt-4 space-y-3">
                {project.architecture.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-ink-muted">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 font-mono text-xs text-accent-cyan">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="glass-panel rounded-3xl p-6 md:col-span-5">
              <h2 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
                Technologies Used
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-ink-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Key Features & Challenges */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="glass-panel rounded-3xl p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink-primary sm:text-xl">
                <CheckCircle2 className="h-5 w-5 text-accent-neon" aria-hidden="true" />
                Key Features
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-neon" />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel rounded-3xl p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink-primary sm:text-xl">
                <ShieldAlert className="h-5 w-5 text-accent-purple" aria-hidden="true" />
                Engineering Challenges
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple" />
                    <span className="leading-relaxed">{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Screenshots */}
          {project.screenshots.length > 0 ? (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
                Visual Screenshots
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot, idx) => (
                  <figure
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-void/70"
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="px-4 py-2.5 text-xs text-ink-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
