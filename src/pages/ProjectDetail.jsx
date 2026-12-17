// Project detail page: /projects/:slug — specs table, gallery (Swiper), progress bar for ongoing work.
import { useLayoutEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import PageHero from '../components/PageHero';
import StatusPill from '../components/StatusPill';
import SampleTag from '../components/SampleTag';
import Icon from '../components/Icon';
import ProjectCard from '../components/ProjectCard';
import useSeo from '../lib/useSeo';
import { formatPKR, formatMillions } from '../lib/format';
import { gsap, prefersReducedMotion } from '../lib/motion';
import projects from '../data/projects.json';

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  const barRef = useRef(null);
  useSeo({ title: p ? p.title : 'Project', description: p ? `${p.title} — ${p.client}, ${p.location}. ${p.summary}` : '', path: `/projects/${slug}` });

  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el || !p) return;
    if (prefersReducedMotion()) return;
    const tw = gsap.fromTo(el, { width: '0%' }, { width: `${p.progress}%`, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); };
  }, [p]);

  if (!p) return <Navigate to="/projects" replace />;
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);

  const specs = [
    ['Client / Department', p.client],
    ['Location', p.location],
    ['Contract value', `${formatPKR(p.value)} (${formatMillions(p.value)})`],
    ['Year', p.year],
    ['Duration', p.duration],
    ['Category', p.category],
    ['Status', <StatusPill key="s" status={p.status} />],
  ];

  return (
    <div key={slug}>
      <PageHero eyebrow={`${p.category} · ${p.year}`} title={p.title} intro={p.summary} image={p.images[0]} crumbs={[{ label: 'Projects', to: '/projects' }, { label: p.title }]}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StatusPill status={p.status} />
          {p.sample && <SampleTag>Sample project data</SampleTag>}
        </div>
      </PageHero>

      <section className="section section-light">
        <div className="container-site grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="min-w-0">
            {/* Gallery */}
            <div className="overflow-hidden bg-navy">
              <Swiper modules={[Navigation, Pagination, A11y, Keyboard]} navigation pagination={{ clickable: true }} keyboard={{ enabled: true }} a11y={{ enabled: true }} className="project-gallery">
                {p.images.map((src, i) => (
                  <SwiperSlide key={src}>
                    <img src={src} alt={`${p.title} — photo ${i + 1} of ${p.images.length}`} loading={i ? 'lazy' : 'eager'} className="aspect-[16/10] w-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <h2 className="mt-12 text-2xl text-navy">Scope of work</h2>
            <ul className="mt-5 space-y-3">
              {p.scope.map((s) => <li key={s} className="flex gap-3 border-b border-navy/10 pb-3 text-navy/80"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-bronze" strokeWidth={2} />{s}</li>)}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="border border-navy/10 bg-white">
              <p className="border-b-2 border-bronze bg-navy px-6 py-4 text-xs font-bold uppercase tracking-eyebrow text-bronze-light">Project specifications</p>
              <table className="w-full text-sm">
                <tbody>
                  {specs.map(([k, v]) => (
                    <tr key={k} className="border-b border-navy/10 last:border-0">
                      <th scope="row" className="w-[42%] px-6 py-3.5 text-left align-top text-[11px] font-semibold uppercase tracking-wider text-navy/55">{k}</th>
                      <td className="px-6 py-3.5 font-semibold text-navy">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {p.status === 'Ongoing' && (
              <div className="border border-navy/10 bg-white p-6">
                <div className="flex items-baseline justify-between">
                  <p className="text-xs font-bold uppercase tracking-eyebrow text-navy/60">Physical progress</p>
                  <p className="text-3xl font-extrabold text-bronze">{p.progress}%</p>
                </div>
                <div className="mt-4 h-3 w-full bg-navy/10" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Project progress">
                  <div ref={barRef} className="relative h-full bg-bronze" style={{ width: `${p.progress}%` }}>
                    <span className="absolute -right-px -top-1.5 h-6 w-[3px] bg-navy" aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-3 text-xs text-navy/50">Progress shown is sample data — update in src/data/projects.json.</p>
              </div>
            )}

            <div className="bg-navy p-6 text-ivory">
              <p className="text-sm text-ivory/75">Need a similar project delivered?</p>
              <Link to={`/contact?type=quote&project=${encodeURIComponent(p.category)}`} className="btn-bronze mt-4 w-full">Request a Quote <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </aside>
        </div>

        <nav aria-label="More projects" className="container-site mt-16 grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}`} className="group bg-white p-6 hover:bg-ivory">
            <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-bronze">← Previous</span>
            <span className="mt-1 block font-bold text-navy group-hover:text-bronze">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="group bg-white p-6 text-right hover:bg-ivory">
            <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-bronze">Next →</span>
            <span className="mt-1 block font-bold text-navy group-hover:text-bronze">{next.title}</span>
          </Link>
        </nav>
      </section>

      {related.length > 0 && (
        <section className="section bg-navy-dark">
          <div className="container-site">
            <p className="eyebrow">Related {p.category} projects</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ProjectCard key={r.slug} p={r} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
