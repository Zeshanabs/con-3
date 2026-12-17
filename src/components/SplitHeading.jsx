// Uppercase heading that slides up word by word; the *starred* word is OUTLINED and fills
// with bronze as you scroll.  Usage:  <SplitHeading text="Building|Pakistan's *Future*|On solid ground" />
//   "|" = line break,  *word* = outlined key word.
import { createElement, useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

export default function SplitHeading({ text, as = 'h2', className = '', immediate = false, delay = 0, fillTrigger, fillStart = 'top 80%', fillEnd = 'top 35%' }) {
  const ref = useRef(null);
  const plain = text.replace(/[*|]/g, (m) => (m === '|' ? ' ' : ''));

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.split-word');
      gsap.set(words, { yPercent: 115 });
      const tweenVars = { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.07, delay };
      if (immediate) gsap.to(words, tweenVars);
      else gsap.to(words, { ...tweenVars, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });

      el.querySelectorAll('.outline-word .fill').forEach((fill) => {
        gsap.fromTo(
          fill,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'none',
            scrollTrigger: { trigger: fillTrigger || el, start: fillStart, end: fillEnd, scrub: 0.6 },
          }
        );
      });
    }, el);
    return () => ctx.revert();
  }, [text, immediate, delay, fillTrigger, fillStart, fillEnd]);

  const lines = text.split('|');
  return createElement(
    as,
    { ref, className, 'aria-label': plain },
    lines.map((line, li) => (
      <span key={li} aria-hidden="true" className="block">
        {line.trim().split(/\s+/).map((w, wi, arr) => {
          const outlined = /^\*.*\*[^\w]*$/.test(w);
          const word = w.replace(/\*/g, '');
          return (
            <span key={wi}>
              <span className="split-line">
                <span className="split-word">
                  {outlined ? (
                    <span className="outline-word">
                      {word}
                      <span className="fill" aria-hidden="true">{word}</span>
                    </span>
                  ) : (
                    word
                  )}
                </span>
              </span>
              {wi < arr.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    ))
  );
}
