// QHSE page — policy, practices, registrations, safety stats (placeholders).
import { useRef } from 'react';
import PageHero from '../components/PageHero';
import SplitHeading from '../components/SplitHeading';
import RegistrationsGrid from '../components/RegistrationsGrid';
import CountUpNumber from '../components/CountUpNumber';
import Icon from '../components/Icon';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';

const PILLARS = [
  { i: 'award', t: 'Quality', pts: ['Inspection & test plans per project', 'Material testing (cube, FDD, sieve, hydro)', 'Method statements before each activity', 'Snag lists and as-built records'] },
  { i: 'hardhat', t: 'Health & Safety', pts: ['Daily toolbox talks and PPE checks', 'Permit-to-work for excavation, height, hot work', 'First-aid trained staff on every site', 'Incident reporting and root-cause review'] },
  { i: 'leaf', t: 'Environment', pts: ['Dust suppression and water bowsers', 'Waste segregation and approved disposal', 'Noise-controlled working hours', 'Tree protection and site restoration'] },
];

export default function Qhse() {
  useSeo({ title: 'QHSE', description: 'Quality, Health, Safety & Environment management at Kharal\'s Ventures — policies, practices and certification roadmap.', path: '/qhse' });
  const ref = useRef(null);
  useReveal(ref);
  const stats = [
    { v: 1200000, s: '+', l: 'Safe man-hours*' },
    { v: 0, s: '', l: 'Lost-time injuries (12 mo)*' },
    { v: 100, s: '%', l: 'Workers PPE-inducted*' },
    { v: 48, s: '', l: 'HSE inspections / month*' },
  ];
  return (
    <div ref={ref}>
      <PageHero eyebrow="QHSE" title="Safety before *speed*" intro="Quality, Health, Safety and Environment are built into how we plan, price and execute every job." image="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=70" crumbs={[{ label: 'QHSE' }]}>
        <a href="/docs/qhse-policy.pdf" download className="btn-bronze mt-8"><Icon name="download" className="h-4 w-4" /> QHSE Policy (PDF)</a>
      </PageHero>
      <section className="border-y-2 border-bronze bg-navy-dark">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.l} className={`flex flex-col-reverse py-8 ${i ? 'border-l border-ivory/10 pl-6' : ''}`}>
              <dt className="mt-1 text-[11px] uppercase tracking-wider text-ivory/60">{s.l}</dt>
              <dd className="text-3xl font-extrabold text-bronze-light sm:text-4xl"><CountUpNumber value={s.v} suffix={s.s} /></dd>
            </div>
          ))}
        </dl>
        <p className="container-site pb-4 text-xs text-ivory/40">* Placeholder statistics — replace with verified HSE records.</p>
      </section>
      <section className="section bp-grid bg-navy">
        <div className="container-site">
          <p className="eyebrow">Management System</p>
          <SplitHeading text="Three *pillars*" className="h-section mt-5" />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <article key={p.t} data-reveal className="sector-card border border-ivory/15 bg-navy-mid/40 p-8">
                <span className="sector-icon flex h-14 w-14 items-center justify-center border border-bronze text-bronze-light"><Icon name={p.i} className="h-7 w-7" /></span>
                <h3 className="mt-6 text-2xl">{p.t}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                  {p.pts.map((x) => <li key={x} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={2} />{x}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-light">
        <div className="container-site">
          <p className="eyebrow !text-bronze">Registrations &amp; ISO Roadmap</p>
          <SplitHeading text="Compliance *status*" className="h-section mt-5" />
          <p className="mt-5 max-w-2xl text-navy/70">ISO 9001, 14001 and 45001 are shown as <strong>planned</strong> — we do not claim certifications we don't yet hold.</p>
          <div className="mt-10"><RegistrationsGrid /></div>
        </div>
      </section>
    </div>
  );
}
