import { Menu, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { NAV_ITEMS, SECTION_IDS } from '@/utils/constants';
import { cn } from '@/utils/helpers';

interface NavbarProps {
  devMode: boolean;
  onToggleDevMode: () => void;
}

export function Navbar({ devMode, onToggleDevMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [easterToast, setEasterToast] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS, isHome);

  const handleNavAction = (path: string, sectionId: string) => {
    if (isHome) {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (path.startsWith('/#')) {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    navigate(path);
  };

  const handleLogoClick = () => {
    const nextClicks = logoClicks + 1;
    if (nextClicks >= 5) {
      onToggleDevMode();
      setLogoClicks(0);
      setEasterToast(
        !devMode ? 'Neural Dev Mode activated (Easter Egg)' : 'Neural Dev Mode deactivated',
      );
      window.setTimeout(() => setEasterToast(null), 2800);
    } else {
      setLogoClicks(nextClicks);
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          isScrolled
            ? 'border-b border-white/8 bg-void/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between sm:h-[70px]">
          {/* Monogram Logo + Easter Egg Trigger */}
          <button
            type="button"
            onClick={handleLogoClick}
            title="Home (Click 5 times for Neural Dev Mode)"
            className="group inline-flex items-center gap-2.5 rounded-xl py-1 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-purple/45 bg-gradient-to-br from-accent-purple/25 to-accent-cyan/15 font-display text-sm font-bold tracking-wider text-white transition-transform group-hover:scale-105">
              {profile.monogram}
            </span>
            <span className="hidden font-display text-sm font-semibold text-ink-primary sm:inline">
              {profile.name}
            </span>
            {devMode ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent-neon/40 bg-accent-neon/10 px-2 py-0.5 font-mono text-[10px] text-accent-neon">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                DEV
              </span>
            ) : null}
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome
                ? activeSection === item.sectionId
                : location.pathname === item.path;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavAction(item.path, item.sectionId)}
                  className={cn(
                    'relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors lg:text-sm',
                    isActive
                      ? 'bg-white/[0.06] text-white'
                      : 'text-ink-muted hover:bg-white/[0.03] hover:text-ink-primary',
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-surface/70 p-2.5 text-ink-primary md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </Container>

        {/* Lightweight scroll progress indicator */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-neon transition-transform duration-100"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {easterToast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-accent-neon/40 bg-surface/95 px-4 py-2.5 font-mono text-xs text-accent-neon shadow-lg backdrop-blur-md"
        >
          {easterToast}
        </div>
      ) : null}

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavAction}
        activeSection={activeSection}
        currentPath={location.pathname}
      />
    </>
  );
}
