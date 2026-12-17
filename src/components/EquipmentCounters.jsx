import { useRef } from 'react';
import Icon from './Icon';
import CountUpNumber from './CountUpNumber';
import equipment from '../data/equipment.json';
import useReveal from '../lib/useReveal';

export default function EquipmentCounters({ showResources = false }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref}>
      <ul className="grid grid-cols-2 gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-3 lg:grid-cols-5">
        {equipment.items.map((e) => (
          <li key={e.name} data-reveal className="group bg-navy-dark p-6 sm:p-8">
            <span className="flex h-14 w-14 items-center justify-center border border-bronze/70 text-bronze-light transition-transform duration-500 group-hover:rotate-90">
              <Icon name={e.icon} className="h-7 w-7" />
            </span>
            <CountUpNumber value={e.count} className="mt-6 block text-5xl font-extrabold tracking-tight text-bronze-light" />
            <p className="mt-2 text-sm font-bold uppercase tracking-wider">{e.name}</p>
            <p className="mt-1 text-xs text-ivory/55">{e.note}</p>
          </li>
        ))}
      </ul>
      {showResources && (
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {equipment.resources.map((r) => (
            <li key={r.label} data-reveal className="border-l-2 border-bronze pl-4">
              <CountUpNumber value={r.value} className="block text-3xl font-extrabold text-ivory" />
              <span className="text-xs uppercase tracking-wider text-ivory/60">{r.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
