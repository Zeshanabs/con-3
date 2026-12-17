// Counts up from 0 when scrolled into view (CountUp.js).
import { useEffect, useRef } from 'react';
import { CountUp } from 'countup.js';
import { prefersReducedMotion } from '../lib/motion';

export default function CountUpNumber({ value, decimals = 0, suffix = '', prefix = '', duration = 2.4, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
      return;
    }
    const cu = new CountUp(el, value, { decimalPlaces: decimals, duration, suffix, prefix, enableScrollSpy: false, useGrouping: true });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cu.start();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, decimals, suffix, prefix, duration]);
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}0{suffix}
    </span>
  );
}
