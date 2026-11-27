import { useEffect } from 'react';
import { X } from 'lucide-react';
import { NAV_ITEMS } from '@/utils/constants';
import { cn } from '@/utils/helpers';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string, sectionId: string) => void;
  activeSection: string;
  currentPath: string;
}

export function MobileMenu({
  open,
  onClose,
  onNavigate,
  activeSection,
  currentPath,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-l border-white/10 bg-surface p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg border border-white/10 p-2 text-ink-muted hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isHome = currentPath === '/';
            const isActive = isHome
              ? activeSection === item.sectionId
              : currentPath === item.path;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onNavigate(item.path, item.sectionId);
                  onClose();
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors',
                  isActive
                    ? 'border border-accent-purple/40 bg-accent-purple/15 text-white'
                    : 'text-ink-muted hover:bg-white/[0.04] hover:text-ink-primary',
                )}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
