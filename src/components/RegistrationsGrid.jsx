// SECP / FBR / PEC / ISO tiles with certificate downloads. Data: src/data/registrations.json
import { useRef } from 'react';
import Icon from './Icon';
import registrations from '../data/registrations.json';
import useReveal from '../lib/useReveal';

const statusStyle = {
  Held: 'bg-status-completed text-white',
  Placeholder: 'border border-dashed border-bronze text-bronze',
  Planned: 'bg-status-bid text-white',
};

export default function RegistrationsGrid({ light = true }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <ul ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {registrations.map((r) => (
        <li key={r.code} data-reveal className={`flex flex-col justify-between border p-6 ${light ? 'border-navy/10 bg-white text-navy' : 'border-ivory/10 bg-navy-mid/40'}`}>
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center border border-bronze text-bronze">
                <Icon name={r.code.startsWith('ISO') ? 'award' : 'shield'} />
              </span>
              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${statusStyle[r.status]}`}>
                {r.status === 'Placeholder' ? 'To be confirmed' : r.status}
              </span>
            </div>
            <p className="mt-5 text-xl font-extrabold uppercase tracking-tight">{r.code}</p>
            <p className={`mt-1 text-sm ${light ? 'text-navy/70' : 'text-ivory/70'}`}>{r.name}</p>
            <p className={`mt-3 text-xs ${light ? 'text-navy/60' : 'text-ivory/60'}`}>{r.detail}</p>
            <p className="mt-3 font-mono text-sm font-semibold text-bronze">{r.number}</p>
          </div>
          {r.pdf ? (
            <a href={r.pdf} download className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bronze hover:underline">
              <Icon name="download" className="h-4 w-4" /> Download certificate (PDF)
            </a>
          ) : (
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-widest opacity-50">Certification planned</p>
          )}
        </li>
      ))}
    </ul>
  );
}
