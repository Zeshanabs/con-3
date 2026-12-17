// Lenis smooth scrolling synced with GSAP ScrollTrigger. Disabled when the user prefers reduced motion.
// Also handles scroll-to-top on route change and scroll-to-#hash (used by the mega-menu links).
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';

export default function SmoothScroll() {
  const lenisRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (hash) {
      // wait for the page to render, then scroll to the anchor (offset for fixed header)
      const t = setTimeout(() => {
        const el = document.querySelector(hash);
        if (!el) return;
        if (lenis) lenis.scrollTo(el, { offset: -90 });
        else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 });
      }, 120);
      return () => clearTimeout(t);
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const r = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(r);
  }, [pathname, hash]);

  return null;
}
