import type { ReactNode } from 'react';
import { cn } from '@/utils/helpers';

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function FloatingElement({ children, className, delayMs = 0 }: FloatingElementProps) {
  return (
    <div
      className={cn('animate-float-slow', className)}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
