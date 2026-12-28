// Site header: transparent over the hero, solid navy after scrolling.
// Company = keyboard-accessible mega-menu (Enter/Space/ArrowDown open, Esc closes, Tab moves through).
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import { mainNav, companyMenu } from './nav';
import company from '../data/company.json';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mobileCompany, setMobileCompany] = useState(false);
  const megaBtn = useRef(null);
  const megaPanel = useRef(null);
  const closeTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setDrawer(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
  }, [drawer]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (megaOpen) {
          setMegaOpen(false);
          megaBtn.current?.focus();
        }
        setDrawer(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [megaOpen]);

  // close the mega-menu when clicking anywhere outside it
  useEffect(() => {
    if (!megaOpen) return;
    const onDown = (e) => {
      if (!megaPanel.current?.contains(e.target) && !megaBtn.current?.contains(e.target)) setMegaOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [megaOpen]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };
  const onMegaKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMegaOpen(true);
      setTimeout(() => megaPanel.current?.querySelector('a')?.focus(), 30);
    }
  };
  const onPanelBlur = (e) => {
    const wrap = e.currentTarget;
    if (!wrap.contains(e.relatedTarget)) setMegaOpen(false);
  };

  const linkCls = ({ isActive }) =>
    `relative py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-bronze-light after:transition-transform after:duration-300 hover:text-bronze-light ${isActive ? 'text-bronze-light after:scale-x-100' : 'text-ivory/90 after:scale-x-0 hover:after:scale-x-100'}`;

  return (
    <header
      data-site-header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || drawer ? 'border-b border-bronze/20 bg-navy/[0.97] shadow-2xl shadow-black/20' : 'bg-transparent'}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bronze focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div className={`container-site flex items-center justify-between gap-6 transition-all duration-500 ${solid || drawer ? 'h-[72px]' : 'h-[88px]'}`}>
        <Logo className={solid ? 'h-10 sm:h-11' : 'h-11 sm:h-12'} />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) =>
              item.mega ? (
                <li key={item.label} className="relative" onMouseEnter={openMega} onMouseLeave={closeMegaSoon} onBlur={onPanelBlur}>
                  <button
                    ref={megaBtn}
                    type="button"
                    className={`flex items-center gap-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-bronze-light ${location.pathname.startsWith('/company') ? 'text-bronze-light' : 'text-ivory/90'}`}
                    aria-expanded={megaOpen}
                    aria-controls="mega-company"
                    aria-haspopup="true"
                    onClick={(e) => (e.detail === 0 ? setMegaOpen((o) => !o) : openMega())}
                    onKeyDown={onMegaKey}
                  >
                    {item.label}
                    <Icon name="chevron" className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} strokeWidth={2} />
                  </button>
                  <div
                    id="mega-company"
                    ref={megaPanel}
                    className={`absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-5 transition-all duration-300 ${megaOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
                  >
                    <div className="bp-grid grid grid-cols-[1fr_250px] border border-bronze/30 border-t-2 border-t-bronze bg-navy-dark shadow-2xl shadow-black/40">
                      <ul className="grid grid-cols-2 gap-px p-4">
                        <li className="col-span-2 px-3 pb-2 pt-1">
                          <Link to="/company" className="eyebrow hover:text-ivory" tabIndex={megaOpen ? 0 : -1}>Company overview</Link>
                        </li>
                        {companyMenu.map((m) => (
                          <li key={m.label}>
                            <Link
                              to={m.to}
                              tabIndex={megaOpen ? 0 : -1}
                              className="group flex gap-3 p-3 transition-colors hover:bg-navy-mid focus-visible:bg-navy-mid"
                            >
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/60 text-bronze-light transition-transform duration-500 group-hover:rotate-90">
                                <Icon name={m.icon} className="h-5 w-5" />
                              </span>
                              <span>
                                <span className="block text-[12px] font-bold uppercase tracking-wider text-ivory">{m.label}</span>
                                <span className="mt-0.5 block text-xs text-ivory/60">{m.desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col justify-between border-l border-bronze/20 bg-navy p-6">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-bronze-light">Prequalification</p>
                          <p className="mt-2 text-sm font-bold uppercase leading-snug text-ivory">Company profile &amp; registrations in one pack</p>
                        </div>
                        <a href={company.profilePdf} download tabIndex={megaOpen ? 0 : -1} className="btn-bronze mt-6 !px-4 !py-3 text-[10px]">
                          <Icon name="download" className="h-4 w-4" /> Company Profile
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink to={item.to} end={item.to === '/'} className={linkCls}>
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact?type=quote" className="btn-bronze hidden !px-5 !py-3 sm:inline-flex">
            Request a Quote
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory xl:hidden"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer((d) => !d)}
          >
            <Icon name={drawer ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`bp-grid fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-navy-dark transition-all duration-500 xl:hidden ${drawer ? 'visible opacity-100' : 'invisible opacity-0'}`}
        data-lenis-prevent
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-ivory/10">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.mega ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-lg font-extrabold uppercase tracking-tight"
                      aria-expanded={mobileCompany}
                      onClick={() => setMobileCompany((v) => !v)}
                      tabIndex={drawer ? 0 : -1}
                    >
                      {item.label}
                      <Icon name="chevron" className={`h-5 w-5 text-bronze-light transition-transform ${mobileCompany ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileCompany && (
                      <ul className="mb-4 space-y-1 border-l-2 border-bronze pl-4">
                        <li><Link to="/company" className="block py-2 text-sm text-ivory/80">Overview</Link></li>
                        {companyMenu.map((m) => (
                          <li key={m.label}>
                            <Link to={m.to} className="block py-2 text-sm text-ivory/80">{m.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink to={item.to} end={item.to === '/'} tabIndex={drawer ? 0 : -1} className={({ isActive }) => `block py-4 text-lg font-extrabold uppercase tracking-tight ${isActive ? 'text-bronze-light' : ''}`}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li><NavLink to="/careers" tabIndex={drawer ? 0 : -1} className="block py-4 text-lg font-extrabold uppercase tracking-tight">Careers</NavLink></li>
          </ul>
          <Link to="/contact?type=quote" tabIndex={drawer ? 0 : -1} className="btn-bronze mt-6 w-full">Request a Quote</Link>
          <a href={`tel:${company.phoneIntl}`} tabIndex={drawer ? 0 : -1} className="btn-outline mt-3 w-full"><Icon name="phone" className="h-4 w-4" /> {company.phone}</a>
        </nav>
      </div>
    </header>
  );
}
