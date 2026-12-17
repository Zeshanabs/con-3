// COMPANY page: story, vision/mission, leadership, history timeline, registrations, equipment.
// Anchors (#vision, #leadership, #history, #registrations, #equipment) are used by the mega-menu.
import { useRef } from 'react';
import PageHero from '../components/PageHero';
import SplitHeading from '../components/SplitHeading';
import Icon from '../components/Icon';
import SampleTag from '../components/SampleTag';
import RegistrationsGrid from '../components/RegistrationsGrid';
import EquipmentCounters from '../components/EquipmentCounters';
import ProcessTimeline from '../components/ProcessTimeline';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import company from '../data/company.json';
import leadership from '../data/leadership.json';
import timeline from '../data/timeline.json';

export default function Company() {
  useSeo({ title: 'Company', description: "About Kharal's Ventures (SMC-Private) Limited — vision, leadership, history, registrations and equipment.", path: '/company' });
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Company"
        title="A contractor built on *accountability*"
        intro={`${company.legalName} — an Islamabad construction company and government contractor that also develops and sells real estate.`}
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=70"
        crumbs={[{ label: 'Company' }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={company.profilePdf} download className="btn-bronze"><Icon name="download" className="h-4 w-4" /> Company Profile (PDF)</a>
          <a href={company.prequalPdf} download className="btn-outline">Prequalification Pack</a>
        </div>
      </PageHero>

      {/* Story */}
      <section className="section section-light">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow !text-bronze">Our Story</p>
            <SplitHeading text="From grey structure|to *public* works" className="h-section mt-5" />
          </div>
          <div className="space-y-5 text-navy/75">
            <p data-reveal>Kharal's Ventures began as a building contractor delivering residential grey structures in Islamabad. Clients came back because the work matched the drawings and the bills matched the work.</p>
            <p data-reveal>Today the company executes buildings, roads, water supply and sewerage schemes for public-sector departments across Islamabad, Rawalpindi and Punjab, while its real estate arm develops housing-scheme infrastructure and markets homes and plots near DHA-2 and Gulberg Residencia.</p>
            <p data-reveal>We are incorporated with SECP (CUIN {company.secpCuin}) and registered with FBR (NTN {company.ntn}). PEC category: <span className="sample-tag">{company.pecCategory}</span></p>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section id="vision" className="section bp-grid scroll-mt-24 bg-navy">
        <div className="container-site">
          <p className="eyebrow">Vision &amp; Mission</p>
          <SplitHeading text="What we *stand* for" className="h-section mt-5" />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {[{ t: 'Vision', i: 'eye', x: company.vision }, { t: 'Mission', i: 'target', x: company.mission }].map((c) => (
              <article key={c.t} data-reveal className="sector-card border border-ivory/15 bg-navy-mid/40 p-8">
                <span className="sector-icon flex h-12 w-12 items-center justify-center border border-bronze text-bronze-light"><Icon name={c.i} /></span>
                <h3 className="mt-6 text-2xl">{c.t}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{c.x}</p>
              </article>
            ))}
            <article data-reveal className="sector-card border border-ivory/15 bg-navy-mid/40 p-8">
              <span className="sector-icon flex h-12 w-12 items-center justify-center border border-bronze text-bronze-light"><Icon name="gem" /></span>
              <h3 className="mt-6 text-2xl">Values</h3>
              <ul className="mt-3 space-y-2 text-ivory/75">
                {company.values.map((v) => <li key={v} className="flex items-center gap-3"><span className="h-2 w-3 -skew-x-[24deg] bg-bronze" aria-hidden="true" />{v}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section section-light scroll-mt-24">
        <div className="container-site">
          <p className="eyebrow !text-bronze">Leadership</p>
          <SplitHeading text="The people *accountable*" className="h-section mt-5" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {leadership.map((l) => (
              <article key={l.name} data-reveal className="grid overflow-hidden border border-navy/10 bg-white sm:grid-cols-[220px_1fr]">
                <div className="relative aspect-[4/5] sm:aspect-auto">
                  <img src={l.image} alt={`Portrait placeholder for ${l.name}`} loading="lazy" className="h-full w-full object-cover grayscale" />
                  {l.imagePlaceholder && <span className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-navy">Placeholder photo</span>}
                </div>
                <div className="p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-bronze">{l.role}</p>
                  <h3 className="mt-2 text-2xl leading-tight text-navy">{l.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-navy/70">{l.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section id="history" className="section scroll-mt-24 bg-navy-dark">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">History</p>
              <SplitHeading text="Milestones" className="h-section mt-5" />
            </div>
            <SampleTag>Sample timeline — years to be confirmed</SampleTag>
          </div>
          <ol className="relative mt-14 border-l border-bronze/50 pl-8 sm:ml-4">
            {timeline.history.map((h, i) => (
              <li key={i} data-reveal className="relative pb-12 last:pb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 -skew-x-[24deg] bg-bronze" aria-hidden="true" />
                <p className="text-3xl font-extrabold tracking-tight text-bronze-light">{h.year}</p>
                <h3 className="mt-2 text-lg">{h.title}</h3>
                <p className="mt-1 max-w-xl text-sm text-ivory/65">{h.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-24">
            <p className="eyebrow">Delivery Process</p>
            <div className="mt-12"><ProcessTimeline /></div>
          </div>
        </div>
      </section>

      {/* Registrations */}
      <section id="registrations" className="section section-light scroll-mt-24">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow !text-bronze">Registrations &amp; Certifications</p>
              <SplitHeading text="Verified *credentials*" className="h-section mt-5" />
            </div>
            <a href={company.prequalPdf} download className="btn-outline-navy"><Icon name="download" className="h-4 w-4" /> Full prequalification pack</a>
          </div>
          <div className="mt-12"><RegistrationsGrid /></div>
        </div>
      </section>

      {/* Equipment */}
      <section id="equipment" className="section bp-grid scroll-mt-24 bg-navy">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Equipment &amp; Resources</p>
              <SplitHeading text="Plant, machinery|& *people*" className="h-section mt-5" />
            </div>
            <div className="flex items-center gap-3">
              <SampleTag>Sample counts</SampleTag>
              <a href="/docs/plant-and-machinery-list.pdf" download className="btn-outline"><Icon name="download" className="h-4 w-4" /> Plant list (PDF)</a>
            </div>
          </div>
          <div className="mt-12"><EquipmentCounters showResources /></div>
        </div>
      </section>
    </div>
  );
}
