import { useEffect, useState } from 'react';

/**
 * Returns how many slides should be visible at the current viewport width.
 * `breakpoints` is a descending list of [minWidth, visibleCount] pairs.
 */
export default function useVisibleSlides(breakpoints, initial) {
  const resolve = () => {
    if (typeof window === 'undefined') return initial;
    const match = breakpoints.find(([minWidth]) => window.innerWidth >= minWidth);
    return match ? match[1] : initial;
  };

  const [visible, setVisible] = useState(resolve);

  useEffect(() => {
    const onResize = () => setVisible(resolve());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return visible;
}
