import { ArrowLeft, Compass } from 'lucide-react';
import { useEffect } from 'react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { profile } from '@/data/profile';

export default function NotFound() {
  useEffect(() => {
    document.title = `404 — Route Not Found | ${profile.name}`;
  }, []);

  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <Container className="max-w-2xl text-center">
        <Badge tone="cyan">404 // SIGNAL LOST</Badge>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-ink-primary sm:text-6xl">
          <span className="gradient-text">Route Not Found</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          The page you requested doesn&apos;t exist on this node. Return to the portfolio home or
          explore the project archive.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Button to="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to="/projects" variant="secondary" size="lg">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Browse Projects</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
