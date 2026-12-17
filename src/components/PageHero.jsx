// Banner used at the top of every inner page. Pass `image` for a photo on the right.
import { Link } from 'react-router-dom';
import SplitHeading from './SplitHeading';

export default function PageHero({ eyebrow, title, intro, image, crumbs = [], children }) {
  return (
    <section className="bp-grid relative overflow-hidden bg-navy pb-16 pt-36 sm:pb-20 sm:pt-44">
      {image && (
        <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block" aria-hidden="true">
          <img src={image} alt="" className="hero-clip h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/40 to-transparent" />
        </div>
      )}
      <div className="container-site relative">
        <nav aria-label="Breadcrumb" className="mb-6 text-[11px] uppercase tracking-widest text-ivory/50">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-bronze-light">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.to ? <Link to={c.to} className="hover:text-bronze-light">{c.label}</Link> : <span aria-current="page" className="text-ivory/80">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <SplitHeading as="h1" immediate text={title} className="mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl" />
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
