import { useRef } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import ProcessTimeline from '../components/ProcessTimeline';
import SplitHeading from '../components/SplitHeading';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import services from '../data/services.json';

export default function Services() {
  useSeo({ title: 'Services', description: 'Building construction, roads & infrastructure, water supply & sewerage, and real estate & housing schemes.', path: '/services' });
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref}>
      <PageHero eyebrow="Services" title="Four disciplines.|One *accountable* contractor." intro="Public-sector and private works delivered by our own engineers, supervisors and plant." crumbs={[{ label: 'Services' }]} image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=70" />
      <section className="section section-light">
        <div className="container-site space-y-6">
          {services.map((s, i) => (
            <Link key={s.slug} to={`/services/${s.slug}`} data-reveal className={`sector-card group grid overflow-hidden border border-navy/10 bg-white lg:grid-cols-2`}>
              <div className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto ${i % 2 ? 'lg:order-2' : ''}`}>
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="relative p-8 sm:p-12">
                <span className="pointer-events-none absolute right-6 top-2 text-[110px] font-extrabold leading-none text-navy/[0.05]" aria-hidden="true">{s.number}</span>
                <span className="sector-icon flex h-14 w-14 items-center justify-center border border-bronze text-bronze"><Icon name={s.icon} className="h-7 w-7" /></span>
                <p className="mt-8 text-xs font-bold text-bronze">{s.number}</p>
                <h2 className="mt-2 text-3xl tracking-tight text-navy">{s.title}</h2>
                <p className="mt-4 text-navy/70">{s.intro}</p>
                <ul className="mt-6 grid gap-2 text-sm text-navy/80 sm:grid-cols-2">
                  {s.scope.slice(0, 4).map((x) => <li key={x} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={2} />{x}</li>)}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bronze">View service <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section bg-navy-dark">
        <div className="container-site">
          <p className="eyebrow">How We Deliver</p>
          <SplitHeading text="One *process*|Every project" className="h-section mt-5" />
          <div className="mt-14"><ProcessTimeline /></div>
        </div>
      </section>
    </div>
  );
}
