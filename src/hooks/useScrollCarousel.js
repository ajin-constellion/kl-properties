import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives a horizontally scrolling, scroll-snapped carousel with
 * previous / next chevrons. Tracks overflow so buttons can disable.
 */
export default function useScrollCarousel() {
  const ref = useRef(null);
  const [state, setState] = useState({ canPrev: false, canNext: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const canPrev = el.scrollLeft > 4;
    const canNext = el.scrollLeft < max - 4;
    setState((prev) => (prev.canPrev === canPrev && prev.canNext === canNext ? prev : { canPrev, canNext }));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    update();
    el.addEventListener('scroll', update, { passive: true });
    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update);
      observer.observe(el);
      Array.from(el.children).forEach((child) => observer.observe(child));
    }
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (observer) observer.disconnect();
    };
  }, [update]);

  const scrollByDir = useCallback((direction) => {
    const el = ref.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.8, 260);
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  }, []);

  const scrollPrev = useCallback(() => scrollByDir(-1), [scrollByDir]);
  const scrollNext = useCallback(() => scrollByDir(1), [scrollByDir]);

  return { ref, canPrev: state.canPrev, canNext: state.canNext, scrollPrev, scrollNext, update };
}
