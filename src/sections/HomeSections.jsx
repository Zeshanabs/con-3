// HOMEPAGE SECTIONS (3–10). Text is inline here; lists come from src/data/*.json.
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import SplitHeading from '../components/SplitHeading';
import Icon from '../components/Icon';
import ProjectsTable from '../components/ProjectsTable';
import SectorCards from '../components/SectorCards';
import ProjectGrid from '../components/ProjectGrid';
import EquipmentCounters from '../components/EquipmentCounters';
import ProcessTimeline from '../components/ProcessTimeline';
import Testimonials from '../components/Testimonials';
import ClientMarquee from '../components/ClientMarquee';
import PropertyCard from '../components/PropertyCard';
import SampleTag from '../components/SampleTag';
import CountUpNumber from '../components/CountUpNumber';
import useReveal from '../lib/useReveal';
import company from '../data/company.json';
import services from '../data/services.json';
import projects from '../data/projects.json';
import properties from '../data/properties.json';
import registrations from '../data/registrations.json';

/* ---------- 3. Who We Are ---------- */
export function WhoWeAre() {
  const ref = useRef(null);
  useReveal(ref);
  const cards = [
    { icon: 'eye', title: 'Vision', text: company.vision },
    { icon: 'target', title: 'Mission', text: company.mission },
    { icon: 'gem', title: 'Values', list: company.values },
  ];
  return (
    <section ref={ref} className="section section-light relative overflow-hidden" id="who-we-are">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="eyebrow !text-bronze">Who We Are</p>
          <SplitHeading text="Engineering *discipline.*|Total transparency." className="h-section mt-5" />
          <p data-reveal className="mt-7 text-base leading-relaxed text-navy/75 sm:text-lg">
            {company.legalName} is an Islamabad-based construction company and government contractor. We deliver buildings, roads, water supply and sewerage works for public-sector departments and private clients — and develop and market residential property through our real estate arm.
          </p>
          <p data-reveal className="mt-4 text-base leading-relaxed text-navy/75">
            Every project is run on measured quantities, tested materials and documented progress, so departments, consultants and private owners can see exactly what is being built and what it costs.
          </p>
          <div data-reveal className="mt-10 flex items-center gap-6">
            <div className="relative flex h-32 w-32 shrink-0 flex-col items-center justify-center border-2 border-bronze bg-navy text-ivory">
              <span className="absolute -right-2 -top-2 h-4 w-4 -skew-x-[24deg] bg-bronze" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-bronze-light">Since</span>
              <span className="text-3xl font-extrabold tracking-tight">{company.since}</span>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-navy">SMC-Private Limited</p>
              <p className="mt-1 text-sm text-navy/65">SECP CUIN {company.secpCuin} · NTN {company.ntn}</p>
              {company.sincePlaceholder && <SampleTag className="mt-3">Founding year to be confirmed</SampleTag>}
              <Link to="/company" className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bronze hover:underline">Company profile <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          {cards.map((c, i) => (
            <article key={c.title} data-reveal className="group relative border border-navy/10 bg-white p-7 transition-colors hover:border-bronze sm:p-8">
              <span className="absolute right-6 top-4 text-6xl font-extrabold text-navy/[0.05]" aria-hidden="true">0{i + 1}</span>
              <div className="flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-bronze text-bronze transition-transform duration-500 group-hover:rotate-90">
                  <Icon name={c.icon} />
                </span>
                <div>
                  <h3 className="text-xl tracking-tight text-navy">{c.title}</h3>
                  {c.text && <p className="mt-2 text-sm leading-relaxed text-navy/70">{c.text}</p>}
                  {c.list && (
                    <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-navy/75 sm:grid-cols-2">
                      {c.list.map((v) => <li key={v} className="flex items-center gap-2"><span className="h-2 w-3 -skew-x-[24deg] bg-bronze" aria-hidden="true" />{v}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Services 01–04 ---------- */
export function ServicesSection() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section ref={ref} className="section bp-grid relative bg-navy">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">What We Build</p>
            <SplitHeading text="Core *services*|Under one contract" className="h-section mt-5" />
          </div>
          <Link to="/services" className="btn-outline self-start lg:self-auto">All services <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-14 grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} data-reveal className="sector-card group relative flex min-h-[340px] flex-col overflow-hidden border border-transparent bg-navy p-8">
              <span className="pointer-events-none absolute -right-3 -top-6 text-[120px] font-extrabold leading-none text-ivory/[0.04]" aria-hidden="true">{s.number}</span>
              <span className="sector-icon flex h-14 w-14 items-center justify-center border border-bronze text-bronze-light">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <span className="mt-8 text-xs font-bold text-bronze-light">{s.number}</span>
              <h3 className="mt-2 text-xl leading-tight tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{s.short}</p>
              <span className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {s.subtypes.map((t) => <span key={t} className="border border-ivory/15 px-2 py-1 text-[10px] uppercase tracking-wider text-ivory/60">{t}</span>)}
              </span>
              <span className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bronze-light">
                Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process timeline ---------- */
export function ProcessSection() {
  return (
    <section className="section relative border-t border-ivory/10 bg-navy-dark">
      <div className="container-site">
        <p className="eyebrow">How We Deliver</p>
        <SplitHeading text="From survey to *handover*" className="h-section mt-5 max-w-3xl" />
        <div className="mt-16"><ProcessTimeline /></div>
      </div>
    </section>
  );
}

/* ---------- 5. Projects & Tenders (key section) ---------- */
export function ProjectsTenders() {
  // The five sample rows requested in the brief (first five entries in projects.json)
  const rows = projects.slice(0, 5);
  return (
    <section className="section bp-grid relative bg-navy" id="projects-tenders">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Projects &amp; Tenders</p>
            <SplitHeading text="Public works.|*Proven* delivery." className="h-section mt-5" />
          </div>
          <SampleTag>Sample data — for illustration</SampleTag>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div>
            <ProjectsTable rows={rows} />
            <Link to="/tenders" className="group mt-6 flex flex-col gap-3 bg-bronze px-6 py-5 text-ivory transition-colors hover:bg-bronze-dark sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-semibold sm:text-base">Live Tender Notices &amp; Prequalification Documents</span>
              <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em]">Open Tenders <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-eyebrow text-ivory/50">Sectors</p>
            <SectorCards />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Featured projects (filterable, FLIP) ---------- */
export function FeaturedProjects() {
  return (
    <section className="section relative bg-navy-dark">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Featured Projects</p>
            <SplitHeading text="Built *portfolio*" className="h-section mt-5" />
          </div>
          <Link to="/projects" className="btn-outline self-start lg:self-auto">Full portfolio <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12"><ProjectGrid onlyFeatured limit={6} /></div>
      </div>
    </section>
  );
}

/* ---------- 7. Equipment & Resources ---------- */
export function EquipmentSection() {
  return (
    <section className="section bp-grid relative bg-navy">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Equipment &amp; Resources</p>
            <SplitHeading text="Our own *fleet*|On every site" className="h-section mt-5" />
          </div>
          <div className="flex items-center gap-3">
            <SampleTag>Sample fleet counts</SampleTag>
            <Link to="/company#equipment" className="text-[11px] font-bold uppercase tracking-[0.16em] text-bronze-light hover:underline">Plant list →</Link>
          </div>
        </div>
        <div className="mt-14"><EquipmentCounters /></div>
      </div>
    </section>
  );
}

/* ---------- 8. QHSE & Registrations ---------- */
export function QhseSection() {
  const ref = useRef(null);
  useReveal(ref);
  const safety = [
    { value: 1200000, suffix: '+', label: 'Safe man-hours*' },
    { value: 0, suffix: '', label: 'Fatalities*' },
    { value: 100, suffix: '%', label: 'Sites with daily toolbox talks*' },
    { value: 48, suffix: '', label: 'HSE inspections / month*' },
  ];
  return (
    <section ref={ref} className="section section-light">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow !text-bronze">QHSE &amp; Registrations</p>
          <SplitHeading text="Registered.|Compliant. *Safe.*" className="h-section mt-5" />
          <p data-reveal className="mt-6 text-navy/75">
            Quality, health, safety and environment are managed site-by-site with inspection test plans, permits-to-work and daily toolbox talks. ISO certifications are on our roadmap and marked as planned until held.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px border border-navy/10 bg-navy/10">
            {safety.map((s) => (
              <div key={s.label} data-reveal className="flex flex-col-reverse bg-ivory p-5">
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-navy/60">{s.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-bronze"><CountUpNumber value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-navy/50">* Placeholder safety statistics — replace with verified figures.</p>
          <Link to="/qhse" className="btn-outline-navy mt-8">QHSE policy <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <ul className="grid gap-3 self-start sm:grid-cols-2">
          {registrations.map((r) => (
            <li key={r.code} data-reveal className="flex items-center gap-4 border border-navy/10 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-bronze-light"><Icon name={r.code.startsWith('ISO') ? 'award' : 'shield'} /></span>
              <span className="min-w-0">
                <span className="block font-extrabold uppercase text-navy">{r.code === 'FBR' ? 'FBR / NTN' : r.code}</span>
                <span className="block truncate text-xs text-navy/60">{r.number !== '—' ? r.number : r.name}</span>
                <span className={`mt-1 inline-block text-[10px] font-bold uppercase tracking-widest ${r.status === 'Held' ? 'text-status-completed' : r.status === 'Planned' ? 'text-status-bid' : 'text-bronze'}`}>
                  {r.status === 'Placeholder' ? 'Category to be confirmed' : r.status}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 9. Real estate teaser ---------- */
export function RealEstateTeaser() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section ref={ref} className="section bg-ivory text-navy">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 border-t-2 border-navy pt-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow !text-bronze">Also from Kharal's Ventures</p>
            <SplitHeading text="Property sales &|*Investment*" className="h-section mt-5" />
          </div>
          <Link to="/real-estate" className="btn-outline-navy self-start lg:self-auto">View all listings <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {properties.slice(0, 3).map((p) => <div key={p.slug} data-reveal><PropertyCard p={p} /></div>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Clients + testimonials ---------- */
export function ClientsTestimonials() {
  return (
    <section className="section section-light border-t border-navy/10 !pt-0">
      <div className="pt-16"><p className="container-site mb-6 text-center text-[10px] font-semibold uppercase tracking-eyebrow text-navy/50">Clients &amp; departments (placeholders)</p><ClientMarquee /></div>
      <div className="container-site mt-20">
        <p className="eyebrow !text-bronze">Testimonials</p>
        <SplitHeading text="What clients *say*" className="h-section mt-5" />
        <div className="mt-12"><Testimonials /></div>
      </div>
    </section>
  );
}
