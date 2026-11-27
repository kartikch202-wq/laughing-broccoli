import type { ReactNode } from 'react';
import { cn } from '@/utils/helpers';

type BadgeTone = 'purple' | 'cyan' | 'neon' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneMap: Record<BadgeTone, string> = {
  purple: 'bg-accent-purple/12 text-[#C4B5FD] border-accent-purple/30',
  cyan: 'bg-accent-cyan/10 text-[#67E8F9] border-accent-cyan/30',
  neon: 'bg-accent-neon/10 text-accent-neon border-accent-neon/30',
  neutral: 'bg-white/[0.04] text-ink-muted border-white/10',
};

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        toneMap[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
