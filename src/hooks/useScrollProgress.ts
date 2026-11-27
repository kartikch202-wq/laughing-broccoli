import { useEffect, useState } from 'react';

export function useScrollProgress(): { progress: number; isScrolled: boolean } {
  const [state, setState] = useState({ progress: 0, isScrolled: false });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const isScrolled = scrollTop > 24;
      setState((prev) =>
        prev.progress === progress && prev.isScrolled === isScrolled
          ? prev
          : { progress, isScrolled },
      );
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return state;
}
