import { Link } from 'react-router-dom';
import StatusPill from './StatusPill';
import Icon from './Icon';
import { formatMillions } from '../lib/format';

export default function ProjectCard({ p }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group relative block h-full overflow-hidden border border-ivory/10 bg-navy-dark">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.images[0]} alt={`${p.title} — ${p.location}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/20 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <StatusPill status={p.status} />
          <span className="pill bg-navy/80">{p.category}</span>
        </div>
      </div>
      <div className="relative p-5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-bronze-light">{p.client} · {p.year}</p>
        <h3 className="mt-2 text-base font-extrabold leading-snug tracking-tight group-hover:text-bronze-light">{p.title}</h3>
        <div className="mt-4 flex items-center justify-between border-t border-ivory/10 pt-4 text-xs text-ivory/70">
          <span>{formatMillions(p.value)}</span>
          <span className="flex items-center gap-1 font-semibold uppercase tracking-wider text-bronze-light">Details <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
        </div>
        {p.status === 'Ongoing' && (
          <div className="mt-3 h-1 w-full bg-ivory/10" aria-label={`${p.progress}% complete`}>
            <div className="h-full bg-bronze" style={{ width: `${p.progress}%` }} />
          </div>
        )}
      </div>
    </Link>
  );
}
