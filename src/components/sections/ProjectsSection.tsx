import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { projects } from '@/data/projects';
import type { ProjectCategory } from '@/types/project';
import { cn } from '@/utils/helpers';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Generative AI',
  'Web Development',
  'Cybersecurity',
  'Cloud',
];

interface ProjectsSectionProps {
  limit?: number;
  showViewAllButton?: boolean;
}

export function ProjectsSection({
  limit,
  showViewAllButton = true,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = projects.filter((project) => {
      const categoryMatch =
        selectedCategory === 'All' || project.category === selectedCategory;
      if (!categoryMatch) return false;

      if (!query) return true;
      const searchable = [
        project.title,
        project.shortDescription,
        project.category,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });

    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }, [limit, searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="projects" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Selected Engineering"
          title="Projects Showcase"
          description="Modular AI systems, web engineering templates, and cloud-security builds managed from src/data/projects.ts."
          action={
            showViewAllButton ? (
              <Button to="/projects" variant="ghost" size="sm">
                <span>All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : undefined
          }
        />

        {/* Filter Bar + Search */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                  selectedCategory === category
                    ? 'border-accent-purple/60 bg-accent-purple/20 text-white'
                    : 'border-white/10 bg-surface/70 text-ink-muted hover:border-white/25 hover:text-ink-primary',
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title or technology
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or stack..."
              className="w-full rounded-xl border border-white/10 bg-surface/80 py-2.5 pl-10 pr-9 text-sm text-ink-primary placeholder:text-ink-muted/70 focus:border-accent-cyan focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-ink-primary">
              No projects match your current filter.
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Try clearing your search or switching back to all categories.
            </p>
            <Button onClick={resetFilters} variant="secondary" size="sm" className="mt-5">
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04} className={project.featured ? 'md:col-span-2' : ''}>
                <ProjectCard project={project} featuredLayout={project.featured} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
