// Clients / departments marquee — PLACEHOLDER names (see src/data/clients.json).
import clients from '../data/clients.json';

export default function ClientMarquee() {
  const items = [...clients.items, ...clients.items];
  return (
    <div className="relative overflow-hidden border-y border-navy/10 py-8" aria-label="Clients and departments (placeholders)">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ivory to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ivory to-transparent" />
      <ul className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap">
        {items.map((c, i) => (
          <li key={i} aria-hidden={i >= clients.items.length ? 'true' : undefined} className="flex h-20 min-w-[200px] items-center justify-center gap-3 border border-dashed border-navy/20 bg-white px-6">
            <span className="flex h-9 w-9 items-center justify-center bg-navy text-[10px] font-extrabold text-bronze-light">
              {c.split(/[\s.&]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 3)}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-navy/70">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
