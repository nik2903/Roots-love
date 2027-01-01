import { useEffect, useRef } from 'react';

interface ParallaxOptions {
  /** Multiplier for vertical movement. Positive moves down slightly, negative moves up. */
  speed?: number;
  /** Maximum pixel shift in either direction to avoid clipping gaps. */
  maxOffset?: number;
  /** Base scale applied alongside translate3d so image edges stay covered. */
  scale?: number;
  /** Optional opacity fade range for hero foreground (0 to 1 progress). */
  fadeOut?: boolean;
  /** 'hero' tracks window.scrollY from top; 'element' tracks position relative to viewport center. */
  mode?: 'hero' | 'element';
}

export function useParallax<T extends HTMLElement = HTMLDivElement>({
  speed = 0.14,
  maxOffset = 72,
  scale = 1,
  fadeOut = false,
  mode = 'element',
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      let offset = 0;

      if (mode === 'hero') {
        const y = Math.max(0, window.scrollY);
        offset = Math.min(maxOffset, Math.max(-maxOffset, y * speed));
        if (fadeOut) {
          const progress = Math.min(1, y / (vh * 0.72));
          el.style.opacity = String(Math.max(0, 1 - progress * 0.92));
        }
      } else {
        const rect = el.getBoundingClientRect();
        // Only compute when near viewport
        if (rect.bottom < -160 || rect.top > vh + 160) return;
        const center = rect.top + rect.height / 2;
        const delta = center - vh / 2;
        offset = Math.min(maxOffset, Math.max(-maxOffset, delta * speed));
      }

      const scalePart = scale !== 1 ? ` scale(${scale})` : '';
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)${scalePart}`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    el.style.willChange = fadeOut ? 'transform, opacity' : 'transform';
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      el.style.willChange = '';
    };
  }, [speed, maxOffset, scale, fadeOut, mode]);

  return ref;
}
