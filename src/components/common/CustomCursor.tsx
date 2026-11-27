import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CustomCursor() {
  const isDesktopPointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDesktopPointer || reducedMotion) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const updatePosition = () => {
      rafId = 0;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${targetX - 14}px, ${targetY - 14}px, 0)`;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktopPointer, reducedMotion, visible]);

  if (!isDesktopPointer || reducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 h-7 w-7 rounded-full border border-accent-cyan/45 bg-accent-purple/10 transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}
