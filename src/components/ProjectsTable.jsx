// PROJECT | CLIENT/DEPARTMENT | STATUS table. Becomes stacked cards below the md breakpoint.
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import StatusPill from './StatusPill';
import useReveal from '../lib/useReveal';

export default function ProjectsTable({ rows, light = false }) {
  const ref = useRef(null);
  useReveal(ref, [rows.length]);
  const border = light ? 'border-navy/15' : 'border-ivory/10';
  return (
    <div ref={ref}>
      {/* Desktop / tablet table */}
      <table className={`hidden w-full border-collapse text-left md:table`}>
        <caption className="sr-only">Projects and their client departments and status</caption>
        <thead>
          <tr className={`border-b-2 border-bronze text-[10px] font-bold uppercase tracking-[0.2em] ${light ? 'text-navy/60' : 'text-bronze-light'}`}>
            <th scope="col" className="py-4 pr-4">Project</th>
            <th scope="col" className="py-4 pr-4">Client / Department</th>
            <th scope="col" className="py-4 text-right">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug} data-reveal className={`group border-b ${border} transition-colors ${light ? 'hover:bg-navy/5' : 'hover:bg-ivory/[0.03]'}`}>
              <td className="py-5 pr-4">
                <Link to={`/projects/${p.slug}`} className="font-bold leading-snug group-hover:text-bronze-light">
                  {p.title}
                </Link>
                <span className={`mt-1 block text-xs ${light ? 'text-navy/55' : 'text-ivory/50'}`}>{p.location} · {p.year}</span>
              </td>
              <td className={`py-5 pr-4 text-sm ${light ? 'text-navy/80' : 'text-ivory/80'}`}>{p.client}</td>
              <td className="py-5 text-right"><StatusPill status={p.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile stacked cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map((p) => (
          <li key={p.slug} data-reveal>
            <Link to={`/projects/${p.slug}`} className={`block border ${border} border-l-2 border-l-bronze p-4 ${light ? 'bg-white' : 'bg-navy-mid/40'}`}>
              <div className="flex items-start justify-between gap-3">
                <p className="font-bold leading-snug">{p.title}</p>
                <StatusPill status={p.status} />
              </div>
              <dl className={`mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs ${light ? 'text-navy/70' : 'text-ivory/70'}`}>
                <dt className="font-semibold uppercase tracking-wider text-bronze-light">Client</dt><dd>{p.client}</dd>
                <dt className="font-semibold uppercase tracking-wider text-bronze-light">Location</dt><dd>{p.location}</dd>
              </dl>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
