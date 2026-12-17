// 2×2 sector cards. Hover/focus: bronze border + icon rotates 90° (CSS in index.css).
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import projects from '../data/projects.json';
import useReveal from '../lib/useReveal';

const SECTORS = [
  { label: 'Buildings', icon: 'building', cat: 'Buildings', text: 'Schools, BHUs, hostels, offices' },
  { label: 'Roads & Streets', icon: 'road', cat: 'Roads', text: 'Carpeting, PCC, culverts' },
  { label: 'Water & Sewerage', icon: 'water', cat: 'Water', text: 'Supply schemes, sewers, reservoirs' },
  { label: 'Housing Schemes', icon: 'house', cat: 'Housing', text: 'Infrastructure & development' },
];

export default function SectorCards() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4">
      {SECTORS.map((s) => {
        const count = projects.filter((p) => p.category === s.cat).length;
        return (
          <Link
            key={s.label}
            to={`/projects?cat=${s.cat}`}
            data-reveal
            className="sector-card group relative flex aspect-square flex-col justify-between border border-ivory/15 bg-navy-mid/50 p-4 sm:p-6"
          >
            <span className="sector-icon flex h-12 w-12 items-center justify-center border border-bronze text-bronze-light sm:h-14 sm:w-14">
              <Icon name={s.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
            </span>
            <span>
              <span className="block text-sm font-extrabold uppercase leading-tight tracking-tight sm:text-lg">{s.label}</span>
              <span className="mt-1 hidden text-xs text-ivory/60 sm:block">{s.text}</span>
              <span className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-bronze-light">
                {String(count).padStart(2, '0')} projects
                <Icon name="arrowUpRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
