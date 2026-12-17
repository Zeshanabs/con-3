// Filterable portfolio. Filter changes animate with GSAP Flip.
import { useLayoutEffect, useRef, useState } from 'react';
import { Flip, gsap, prefersReducedMotion } from '../lib/motion';
import projects from '../data/projects.json';
import ProjectCard from './ProjectCard';

export const FILTERS = ['All', 'Buildings', 'Roads', 'Water', 'Housing', 'Private'];

export default function ProjectGrid({ initial = 'All', limit, onlyFeatured = false, onFilterChange }) {
  const [filter, setFilter] = useState(FILTERS.includes(initial) ? initial : 'All');
  const gridRef = useRef(null);
  const flipState = useRef(null);
  const pool = onlyFeatured ? projects.filter((p) => p.featured) : projects;

  const change = (f) => {
    if (f === filter) return;
    if (gridRef.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll('[data-flip]'));
    }
    setFilter(f);
    onFilterChange?.(f);
  };

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.3 }),
    });
    flipState.current = null;
  }, [filter]);

  // Render all cards; hide the filtered-out ones so Flip can animate enter/leave.
  let shown = 0;
  return (
    <div>
      <div role="group" aria-label="Filter projects by sector" className="no-print mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => change(f)}
            className={`border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
              filter === f ? 'border-bronze bg-bronze text-ivory' : 'border-ivory/20 text-ivory/80 hover:border-bronze-light hover:text-bronze-light'
            }`}
          >
            {f}
            <span className="ml-2 opacity-60">{f === 'All' ? pool.length : pool.filter((p) => p.category === f).length}</span>
          </button>
        ))}
      </div>
      <ul ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {pool.map((p) => {
          const match = filter === 'All' || p.category === filter;
          const visible = match && (!limit || shown < limit);
          if (visible) shown += 1;
          return (
            <li key={p.slug} data-flip data-flip-id={p.slug} style={{ display: visible ? undefined : 'none' }}>
              <ProjectCard p={p} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
