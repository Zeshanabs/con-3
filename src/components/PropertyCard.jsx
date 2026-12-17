import Icon from './Icon';
import SampleTag from './SampleTag';
import { formatPKR } from '../lib/format';
import { waLink } from '../lib/whatsapp';

export default function PropertyCard({ p }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-navy/10 bg-white text-navy">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.image} alt={`${p.title}, ${p.location}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="pill absolute left-4 top-4 bg-navy">{p.purpose}</span>
        {p.sample && <SampleTag className="absolute right-4 top-4 bg-white/90">Sample listing</SampleTag>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-bronze">{p.type}</p>
        <h3 className="mt-2 text-lg leading-snug tracking-tight">{p.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-navy/60"><Icon name="pin" className="h-3.5 w-3.5" />{p.location}</p>
        <ul className="mt-4 flex flex-wrap gap-4 text-xs text-navy/70">
          {p.beds && <li className="flex items-center gap-1.5"><Icon name="bed" className="h-4 w-4 text-bronze" />{p.beds} Beds</li>}
          {p.baths && <li className="flex items-center gap-1.5"><Icon name="bath" className="h-4 w-4 text-bronze" />{p.baths} Baths</li>}
          <li className="flex items-center gap-1.5"><Icon name="area" className="h-4 w-4 text-bronze" />{p.area}</li>
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-navy/10 pt-5">
          <p className="text-lg font-extrabold text-navy">{formatPKR(p.price, p.pricePer)}</p>
          <a href={waLink(`Hello, I'm interested in: ${p.title} (${p.location}).`)} target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold uppercase tracking-widest text-bronze hover:underline">
            Enquire →
          </a>
        </div>
      </div>
    </article>
  );
}
