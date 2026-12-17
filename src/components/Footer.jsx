// Site footer — contact details come from src/data/company.json
import { Link } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import company from '../data/company.json';
import services from '../data/services.json';
import { companyMenu } from './nav';

export default function Footer() {
  return (
    <footer data-site-footer className="bp-grid relative border-t-2 border-bronze bg-navy-dark">
      {/* CTA band */}
      <div className="border-b border-ivory/10">
        <div className="container-site flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">Tenders · Contracts · Turnkey</p>
            <p className="mt-3 max-w-2xl text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
              Have a BOQ, drawings or a tender to price? <span className="text-bronze-light">Talk to our estimating team.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact?type=quote" className="btn-bronze">Request a Quote <Icon name="arrow" className="h-4 w-4" /></Link>
            <a href={company.prequalPdf} download className="btn-outline"><Icon name="download" className="h-4 w-4" /> Prequalification Pack</a>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo className="h-14" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/70">
            {company.legalName}. Building construction, roads, water & sewerage, and real estate — Islamabad, Rawalpindi and across Punjab.
          </p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
            <dt className="font-semibold uppercase tracking-wider text-bronze-light">SECP CUIN</dt><dd className="text-ivory/80">{company.secpCuin}</dd>
            <dt className="font-semibold uppercase tracking-wider text-bronze-light">NTN</dt><dd className="text-ivory/80">{company.ntn}</dd>
            <dt className="font-semibold uppercase tracking-wider text-bronze-light">PEC</dt><dd className="text-ivory/80"><span className="sample-tag">{company.pecCategory}</span></dd>
          </dl>
        </div>

        <div>
          <p className="eyebrow mb-5">Company</p>
          <ul className="space-y-2.5 text-sm text-ivory/75">
            {companyMenu.map((m) => <li key={m.to}><Link className="hover:text-bronze-light" to={m.to}>{m.label}</Link></li>)}
            <li><Link className="hover:text-bronze-light" to="/qhse">QHSE</Link></li>
            <li><Link className="hover:text-bronze-light" to="/careers">Careers</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Services</p>
          <ul className="space-y-2.5 text-sm text-ivory/75">
            {services.map((s) => <li key={s.slug}><Link className="hover:text-bronze-light" to={`/services/${s.slug}`}>{s.title}</Link></li>)}
            <li><Link className="hover:text-bronze-light" to="/projects">Projects</Link></li>
            <li><Link className="hover:text-bronze-light" to="/tenders">Tenders</Link></li>
            <li><Link className="hover:text-bronze-light" to="/real-estate">Real Estate</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-4 text-sm text-ivory/80">
            <li className="flex gap-3"><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" /><a className="hover:text-bronze-light" href={`tel:${company.phoneIntl}`}>{company.phone}</a></li>
            <li className="flex gap-3"><Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" /><a className="hover:text-bronze-light" href={`mailto:${company.email}`}>{company.email}</a></li>
            {company.addresses.map((a) => (
              <li key={a.label} className="flex gap-3"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" /><span><span className="block text-[10px] font-semibold uppercase tracking-widest text-bronze-light">{a.label}</span>{a.line}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-2 py-6 text-[11px] uppercase tracking-wider text-ivory/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <p>Figures marked * and “sample” are placeholders pending client verification.</p>
        </div>
      </div>
    </footer>
  );
}
