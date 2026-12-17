// Fades-up any element with [data-reveal] inside `ref` in a stagger as it scrolls into view.
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion';

export default function useReveal(ref, deps = []) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (prefersReducedMotion()) {
      gsap.set(els, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(els, { opacity: 0, y: 32 });
      ScrollTrigger.batch(els, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
