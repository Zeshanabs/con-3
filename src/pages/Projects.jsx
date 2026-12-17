import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProjectGrid from '../components/ProjectGrid';
import ProjectsTable from '../components/ProjectsTable';
import SampleTag from '../components/SampleTag';
import SplitHeading from '../components/SplitHeading';
import useSeo from '../lib/useSeo';
import projects from '../data/projects.json';
import { formatMillions } from '../lib/format';

export default function Projects() {
  useSeo({ title: 'Projects', description: 'Portfolio of buildings, roads, water & sewerage, housing and private projects by Kharal\'s Ventures.', path: '/projects' });
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'All';
  const total = projects.reduce((a, p) => a + p.value, 0);
  const counts = ['Ongoing', 'Completed', 'Bid Submitted'].map((s) => [s, projects.filter((p) => p.status === s).length]);

  return (
    <>
      <PageHero eyebrow="Projects" title="Work on the *ground*" intro="Filter by sector to see buildings, roads, water and housing works. Every card opens a full project sheet." crumbs={[{ label: 'Projects' }]} image="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1600&q=70">
        <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-4">
          <div className="flex flex-col-reverse bg-navy-dark p-4"><dt className="text-[10px] uppercase tracking-widest text-ivory/60">Portfolio value*</dt><dd className="text-lg font-extrabold text-bronze-light">{formatMillions(total)}</dd></div>
          {counts.map(([s, n]) => <div key={s} className="flex flex-col-reverse bg-navy-dark p-4"><dt className="text-[10px] uppercase tracking-widest text-ivory/60">{s}</dt><dd className="text-lg font-extrabold text-bronze-light">{n}</dd></div>)}
        </dl>
      </PageHero>
      <section className="section bg-navy-dark">
        <div className="container-site">
          <div className="mb-6 flex justify-end"><SampleTag>Sample projects — replace with verified portfolio</SampleTag></div>
          <ProjectGrid initial={cat} onFilterChange={(f) => setParams(f === 'All' ? {} : { cat: f }, { replace: true, preventScrollReset: true })} />
        </div>
      </section>
      <section className="section bp-grid bg-navy">
        <div className="container-site">
          <p className="eyebrow">Project Register</p>
          <SplitHeading text="All works at a *glance*" className="h-section mt-5" />
          <div className="mt-12"><ProjectsTable rows={projects} /></div>
        </div>
      </section>
    </>
  );
}
