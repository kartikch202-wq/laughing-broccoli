import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { SocialLinks } from '@/components/common/SocialLinks';
import { profile } from '@/data/profile';
import { NAV_ITEMS } from '@/utils/constants';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-surface/50 py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-purple/45 bg-gradient-to-br from-accent-purple/25 to-accent-cyan/15 font-display text-sm font-bold text-white">
                {profile.monogram}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink-primary">
                  {profile.name}
                </p>
                <p className="text-xs text-ink-muted">{profile.title}</p>
              </div>
            </Link>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent-neon/30 bg-accent-neon/10 px-3 py-1 text-xs font-medium text-accent-neon">
              <span className="h-2 w-2 rounded-full bg-accent-neon" aria-hidden="true" />
              Available for opportunities
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.path.startsWith('/#') ? '/' : item.path}
                className="text-xs font-medium text-ink-muted transition-colors hover:text-ink-primary sm:text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <SocialLinks compact />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; Built by {profile.name}</p>
        </div>
      </Container>
    </footer>
  );
}
