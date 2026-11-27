import { ExternalLink, GitFork, Github, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { Badge } from '@/components/common/Badge';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { profile } from '@/data/profile';
import {
  fetchGithubActivity,
  getStaticGithubFallback,
  type GithubActivityData,
} from '@/services/githubService';
import { isConfiguredUrl } from '@/utils/helpers';

// Static decorative matrix representing a developer contribution grid preview
const CONTRIBUTION_PREVIEW_GRID = [
  1, 2, 0, 3, 2, 1, 4, 2, 1, 3, 2, 0, 2, 3, 4, 2,
  2, 3, 1, 2, 4, 3, 2, 1, 0, 2, 3, 2, 1, 4, 3, 2,
  0, 1, 3, 2, 1, 2, 4, 3, 2, 1, 4, 3, 2, 1, 2, 3,
  2, 1, 2, 4, 3, 1, 2, 3, 1, 2, 2, 4, 3, 2, 1, 4,
];

const intensityColors = [
  'bg-white/[0.04]',
  'bg-accent-purple/25',
  'bg-accent-purple/50',
  'bg-accent-cyan/60',
  'bg-accent-neon/75',
];

export function GithubSection() {
  const [activity, setActivity] = useState<GithubActivityData>(() =>
    getStaticGithubFallback(profile.githubUsername),
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchGithubActivity(profile.githubUsername, controller.signal)
      .then((data) => setActivity(data))
      .catch(() => {
        // Ignore aborted requests; service handles network errors gracefully
      });
    return () => controller.abort();
  }, []);

  const hasProfileUrl = isConfiguredUrl(activity.profileUrl || profile.github);
  const resolvedProfileUrl = activity.profileUrl || profile.github;

  return (
    <section id="github" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Open Source & Code"
          title="Developer Activity"
          description="Configurable via githubUsername in src/data/profile.ts with cached API fetching and resilient offline fallback."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* GitHub Profile & Contribution Grid Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {activity.avatarUrl ? (
                      <img
                        src={activity.avatarUrl}
                        alt={`${activity.displayName} GitHub avatar`}
                        loading="lazy"
                        className="h-12 w-12 rounded-2xl border border-white/15 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-purple/40 bg-accent-purple/15 text-white">
                        <Github className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-primary">
                        {activity.displayName}
                      </h3>
                      <p className="font-mono text-xs text-accent-cyan">
                        @{activity.username}
                      </p>
                    </div>
                  </div>

                  <Badge tone={activity.source === 'fallback' ? 'neutral' : 'neon'}>
                    {activity.source === 'fallback' ? 'Static Fallback' : 'Live GitHub'}
                  </Badge>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{activity.bio}</p>

                {activity.statusNote ? (
                  <p className="mt-3 rounded-xl border border-dashed border-white/12 bg-void/50 px-3 py-2 font-mono text-[11px] text-ink-muted">
                    {activity.statusNote}
                  </p>
                ) : null}

                {/* Primary Languages */}
                <div className="mt-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Core Languages
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activity.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-ink-primary"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contribution Activity Matrix Preview */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-ink-muted">
                    <span className="font-mono uppercase tracking-wider">
                      Contribution Pulse {activity.source === 'fallback' ? '(Visual Preview)' : ''}
                    </span>
                    {typeof activity.publicRepos === 'number' ? (
                      <span className="font-mono text-accent-cyan">
                        {activity.publicRepos} public repos
                      </span>
                    ) : null}
                  </div>
                  <div
                    className="grid grid-cols-16 gap-1.5 rounded-2xl border border-white/8 bg-void/60 p-3"
                    style={{ gridTemplateColumns: 'repeat(16, minmax(0, 1fr))' }}
                    aria-hidden="true"
                  >
                    {CONTRIBUTION_PREVIEW_GRID.map((level, idx) => (
                      <span
                        key={idx}
                        className={`aspect-square rounded-[3px] ${intensityColors[level]}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                {hasProfileUrl ? (
                  <a
                    href={resolvedProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:text-white"
                  >
                    <span>Open GitHub Profile</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-ink-muted">
                    Set profile.github &amp; githubUsername in src/data/profile.ts
                  </span>
                )}
              </div>
            </div>
          </Reveal>

          {/* Latest Repositories Grid */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {activity.repos.map((repo) => {
                const hasRepoUrl = isConfiguredUrl(repo.url);
                return (
                  <article
                    key={repo.id}
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-ink-primary">
                          {repo.name}
                        </h4>
                        <span className="shrink-0 font-mono text-[11px] text-accent-cyan">
                          {repo.language}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3 text-xs text-ink-muted">
                      <div className="flex items-center gap-3 font-mono">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-accent-purple" aria-hidden="true" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      </div>

                      {hasRepoUrl ? (
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent-cyan hover:text-white"
                        >
                          <span>Repo</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-[11px]">{repo.updatedAt}</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
