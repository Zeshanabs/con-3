// One page per service: /services/:slug. Content: src/data/services.json
import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import ProjectCard from '../components/ProjectCard';
import ProcessTimeline from '../components/ProcessTimeline';
import EnquiryForm from '../components/EnquiryForm';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import services from '../data/services.json';
import projects from '../data/projects.json';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  const ref = useRef(null);
  useReveal(ref, [slug]);
  useSeo({ title: s ? s.title : 'Service', description: s?.short, path: `/services/${slug}` });
  if (!s) return <Navigate to="/services" replace />;
  const related = projects.filter((p) => p.category === s.category || (s.category === 'Housing' && p.category === 'Private')).slice(0, 3);
  const others = services.filter((x) => x.slug !== slug);
  const [first, ...rest] = s.title.split(' ');

  return (
    <div ref={ref} key={slug}>
      <PageHero eyebrow={`Service ${s.number}`} title={`*${first}*|${rest.join(' ')}`} intro={s.short} image={s.image} crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}>
        <div className="mt-8 flex flex-wrap gap-2">
          {s.subtypes.map((t) => <span key={t} className="badge-outline">{t}</span>)}
        </div>
      </PageHero>

      <section className="section section-light">
        <div className="container-site grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow !text-bronze">Overview</p>
            <p data-reveal className="mt-5 text-lg leading-relaxed text-navy/80">{s.intro}</p>
            <h2 className="mt-12 text-2xl text-navy">Scope of work</h2>
            <ul className="mt-6 grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2">
              {s.scope.map((x, i) => (
                <li key={x} data-reveal className="flex gap-4 bg-white p-5 text-sm text-navy/85">
                  <span className="font-extrabold text-bronze">{String(i + 1).padStart(2, '0')}</span>{x}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-6">
            <div data-reveal className="overflow-hidden">
              <img src={s.image2} alt={`${s.title} — site work`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div data-reveal className="border-l-4 border-bronze bg-navy p-7 text-ivory">
              <p className="eyebrow">Documentation we hand over</p>
              <ul className="mt-4 space-y-2 text-sm text-ivory/80">
                {s.deliverables.map((d) => <li key={d} className="flex gap-2"><Icon name="doc" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />{d}</li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-navy-dark">
        <div className="container-site">
          <p className="eyebrow">Process</p>
          <SplitHeading text="How we *deliver*" className="h-section mt-5" />
          <div className="mt-14"><ProcessTimeline /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bp-grid bg-navy">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Related Projects</p>
                <SplitHeading text="Recent *work*" className="h-section mt-5" />
              </div>
              <Link to={`/projects?cat=${s.category}`} className="btn-outline">All {s.category.toLowerCase()} projects <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <div key={p.slug} data-reveal><ProjectCard p={p} /></div>)}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-navy-dark">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Enquire</p>
            <SplitHeading text={`Price your|*${first}* project`} className="h-section mt-5" />
            <p className="mt-6 text-ivory/70">Send us the basics and our estimating team will respond with next steps. For tenders, attach the BOQ by email.</p>
            <ul className="mt-8 space-y-3">
              {others.map((o) => (
                <li key={o.slug}><Link to={`/services/${o.slug}`} className="flex items-center justify-between border-b border-ivory/10 py-3 text-sm font-bold uppercase tracking-wider hover:text-bronze-light"><span><span className="mr-3 text-bronze-light">{o.number}</span>{o.title}</span><Icon name="arrow" className="h-4 w-4" /></Link></li>
              ))}
            </ul>
          </div>
          <EnquiryForm
            idPrefix={`svc-${s.slug}`}
            heading={`Service enquiry: ${s.title}`}
            fields={[
              { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
              { name: 'org', label: 'Organisation / Department' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'location', label: 'Project location' },
              { name: 'message', label: 'Project details', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
