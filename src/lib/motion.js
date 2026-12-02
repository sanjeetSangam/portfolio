import { useEffect, useState } from 'react';

const query = '(prefers-reduced-motion: reduce)';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return undefined;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Tilts an element while it approaches the middle of the viewport and lays it flat once centred.
 * `direction` 1 tilts to the right, -1 to the left.
 */
export function useScrollTilt(ref, direction = 1) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (box.bottom < 0 || box.top > vh) return;
      const p = Math.min(1, Math.max(0, 1 - (box.top + box.height / 2 - vh / 2) / (vh * 0.8)));
      el.style.setProperty('--rx', `${(1 - p) * 10}deg`);
      el.style.setProperty('--ry', `${direction * (1 - p) * 14}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref, direction, reduced]);
}
