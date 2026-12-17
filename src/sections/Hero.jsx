// HOMEPAGE HERO
// - Change the photo: HERO_IMAGE below.  - Change headline/text: the JSX below.
// - Stats come from src/data/company.json (placeholders marked *).
import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SplitHeading from '../components/SplitHeading';
import CountUpNumber from '../components/CountUpNumber';
import Icon from '../components/Icon';
import company from '../data/company.json';
import { gsap, prefersReducedMotion } from '../lib/motion';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=70';

const W = 1440, H = 960, STEP = 48;

function BlueprintLines() {
  const v = Array.from({ length: Math.ceil(W / STEP) + 1 }, (_, i) => i * STEP);
  const h = Array.from({ length: Math.ceil(H / STEP) + 1 }, (_, i) => i * STEP);
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMin slice" aria-hidden="true">
      <g stroke="#AA784E" strokeOpacity="0.09" strokeWidth="1">
        {v.map((x) => <line key={`v${x}`} className="bp-line" x1={x + 0.5} y1="0" x2={x + 0.5} y2={H} pathLength="1" />)}
        {h.map((y) => <line key={`h${y}`} className="bp-line" x1="0" y1={y + 0.5} x2={W} y2={y + 0.5} pathLength="1" />)}
      </g>
      {/* drafting accents: dimension lines + circle, slightly stronger */}
      <g stroke="#AA784E" strokeOpacity="0.28" strokeWidth="1" fill="none">
        <line className="bp-line" x1="48" y1="864" x2="672" y2="864" pathLength="1" />
        <line className="bp-line" x1="48" y1="852" x2="48" y2="876" pathLength="1" />
        <line className="bp-line" x1="672" y1="852" x2="672" y2="876" pathLength="1" />
        <circle className="bp-line" cx="624" cy="144" r="72" pathLength="1" />
        <line className="bp-line" x1="528" y1="144" x2="720" y2="144" pathLength="1" />
        <line className="bp-line" x1="624" y1="48" x2="624" y2="240" pathLength="1" />
      </g>
    </svg>
  );
}

// Simple tower-crane silhouette; the hook group swings gently (CSS .crane-hook).
function CraneOverlay() {
  return (
    <svg viewBox="0 0 300 260" className="pointer-events-none absolute right-[6%] top-[14%] w-[44%] max-w-[360px] text-ivory opacity-80" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M200 260V40M216 260V40M200 40h16" />
      {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M200 ${60 + i * 19}l16 19M216 ${60 + i * 19}l-16 19`} strokeWidth="1" />)}
      <path d="M8 40h292M8 52h292" />
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${8 + i * 12} 40l6 12l6-12`} strokeWidth="1" />)}
      <path d="M208 40 208 4M208 4 60 40M208 4 290 40" strokeWidth="1.5" />
      <rect x="252" y="52" width="40" height="18" fill="#C99A6B" fillOpacity=".5" stroke="none" />
      <rect x="196" y="52" width="24" height="18" />
      <g className="crane-hook" style={{ transformBox: 'view-box', transformOrigin: '74px 52px' }}>
        <rect x="66" y="52" width="16" height="6" fill="currentColor" stroke="none" />
        <path d="M74 58v100" strokeWidth="1.2" />
        <path d="M74 158c-8 0-10 14 0 14s8-8 8-8" stroke="#C99A6B" strokeWidth="2.5" />
        <rect x="52" y="176" width="44" height="10" stroke="#C99A6B" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.bp-line', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: { each: 0.012, from: 'start' }, ease: 'power2.inOut' });
      mm.add('(min-width: 1024px)', () => {
        tl.fromTo('.hero-photo',
          { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 82% 100%)' },
          { clipPath: 'polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.3, ease: 'expo.inOut' }, 0.7);
      });
      mm.add('(max-width: 1023px)', () => {
        tl.fromTo('.hero-photo', { xPercent: 100 }, { xPercent: 0, duration: 1.1, ease: 'expo.out' }, 0.3);
      });
      tl.fromTo('.hero-photo img', { scale: 1.18 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0.7)
        .fromTo('.hero-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.1)
        .fromTo('.hero-stats', { yPercent: 100 }, { yPercent: 0, duration: 0.9 }, 1.3);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-navy" aria-label="Introduction">
      <div className="relative lg:min-h-[max(100vh,760px)]">
        {/* Right: construction photo with diagonal cut + navy fade on its left edge */}
        <div className="hero-photo hero-clip relative h-[52vh] min-h-[340px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
          <img src={HERO_IMAGE} alt="Tower cranes over a building frame under construction" className="h-full w-full object-cover" fetchpriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-navy/40 lg:bg-gradient-to-r lg:from-navy lg:via-navy/30 lg:to-transparent" />
          <CraneOverlay />
        </div>

        {/* Left: navy + self-drawing blueprint grid */}
        <div className="absolute inset-0 hidden lg:block lg:w-[60%]"><BlueprintLines /></div>
        <div className="bp-grid absolute inset-x-0 bottom-0 top-[52vh] lg:hidden" aria-hidden="true" />

        <div className="container-site relative z-10 pb-10 pt-6 lg:flex lg:min-h-[max(100vh,760px)] lg:items-center lg:pb-40 lg:pt-32">
          <div className="lg:w-[62%]">
            <p className="hero-fade eyebrow">Contractor · Developer · Real Estate</p>
            <SplitHeading
              as="h1"
              immediate
              delay={0.9}
              text="Building|Pakistan's *Future*|On Solid Ground"
              className="mt-6 text-[40px] leading-[0.98] tracking-tightest sm:text-[52px] xl:text-[64px]"
              fillStart="top 12%"
              fillEnd="bottom -30%"
            />
            <p className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              From grey structure to turnkey delivery and public-sector works — Kharal's Ventures builds with engineering discipline and total transparency.
            </p>
            <div className="hero-fade mt-9 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-bronze">View Projects <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={company.profilePdf} download className="btn-outline"><Icon name="download" className="h-4 w-4" /> Download Company Profile</a>
            </div>
            <ul className="hero-fade mt-8 flex flex-wrap gap-2" aria-label="Registrations">
              <li className="badge-outline">SECP CUIN {company.secpCuin}</li>
              <li className="badge-outline">NTN {company.ntn}</li>
              <li className="badge-outline" title="PEC category to be confirmed">PEC Licensed*</li>
            </ul>
          </div>
        </div>

        {/* Stats bar */}
        <div className="hero-stats relative z-10 border-t-2 border-bronze bg-navy-dark lg:absolute lg:inset-x-0 lg:bottom-0">
          <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
            {company.stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse justify-end py-6 sm:py-8 ${i % 2 ? 'pl-5 sm:pl-8' : 'pr-5'} ${i > 1 ? 'border-t border-ivory/10 lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l lg:border-ivory/10 lg:pl-8' : ''} ${i % 2 ? 'border-l border-ivory/10' : ''}`}>
                <dt className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/70 sm:text-xs">
                  {s.label}{s.placeholder && <span className="text-bronze-light">*</span>}
                </dt>
                <dd className="text-3xl font-extrabold tracking-tight text-bronze-light sm:text-5xl">
                  <CountUpNumber value={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10 bg-navy-dark pb-6 lg:hidden"><div className="container-site">
          <Link to="/contact?type=quote" className="btn-bronze w-full">Request a Quote <Icon name="arrow" className="h-4 w-4" /></Link>
        </div></div>
      </div>
    </section>
  );
}
