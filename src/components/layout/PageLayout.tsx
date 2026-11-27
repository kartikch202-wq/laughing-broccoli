import { useEffect, useState, type ReactNode } from 'react';
import { CustomCursor } from '@/components/common/CustomCursor';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { STORAGE_KEYS } from '@/utils/constants';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const [devMode, setDevMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.devMode) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dev-mode', devMode);
    try {
      localStorage.setItem(STORAGE_KEYS.devMode, String(devMode));
    } catch {
      // Ignore storage errors
    }
  }, [devMode]);

  // Pause CSS animations when browser tab is hidden to save CPU/battery
  useEffect(() => {
    const onVisibilityChange = () => {
      document.documentElement.classList.toggle('tab-hidden', document.hidden);
    };
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return (
    <div className="relative min-h-screen bg-void text-ink-primary">
      {/* Lightweight static background grid + soft ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-neural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(139, 92, 246, 0.14), transparent 36%), radial-gradient(circle at 82% 24%, rgba(0, 217, 255, 0.1), transparent 34%)',
        }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-accent-purple focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar devMode={devMode} onToggleDevMode={() => setDevMode((v) => !v)} />

      <main id="main-content" className="relative z-10 pt-16 sm:pt-[70px]">
        {children}
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <CustomCursor />
    </div>
  );
}
