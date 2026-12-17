// Survey → Design → Approvals → Construction → Handover. A bronze line draws as you scroll.
import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import timeline from '../data/timeline.json';

export default function ProcessTimeline() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 };
      gsap.fromTo('.line-h', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.line-v', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: st });
      gsap.utils.toArray('.step-dot').forEach((dot, i, arr) => {
        gsap.fromTo(dot, { backgroundColor: '#082B36', scale: 0.7 }, {
          backgroundColor: '#AA784E', scale: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: `top+=${(i / arr.length) * 100}% 75%`, end: `top+=${(i / arr.length) * 100 + 5}% 70%`, scrub: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* horizontal line (desktop) */}
      <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-ivory/15 lg:block" aria-hidden="true">
        <div className="line-h h-[2px] origin-left bg-bronze" />
      </div>
      {/* vertical line (mobile) */}
      <div className="absolute bottom-0 left-[27px] top-0 w-px bg-ivory/15 lg:hidden" aria-hidden="true">
        <div className="line-v h-full w-[2px] origin-top bg-bronze" />
      </div>
      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        {timeline.process.map((s, i) => (
          <li key={s.step} className="flex gap-5 lg:block">
            <span className="step-dot relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border-2 border-bronze bg-navy text-sm font-extrabold text-ivory">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="lg:mt-6">
              <h3 className="text-lg tracking-tight">{s.step}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/65">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
