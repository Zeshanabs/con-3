// TENDERS page — notices, prequalification pack, enquiry form. Print-friendly (see @media print in index.css).
// Edit notices in src/data/tenders.json; put PDFs in public/docs/.
import { useMemo, useRef, useState } from 'react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import SampleTag from '../components/SampleTag';
import SplitHeading from '../components/SplitHeading';
import EnquiryForm from '../components/EnquiryForm';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import { formatDate, daysLeft, formatMillions, statusClass } from '../lib/format';
import tenders from '../data/tenders.json';
import company from '../data/company.json';

const TABS = ['All', 'Open', 'Bid Submitted', 'Closed'];

export default function Tenders() {
  useSeo({ title: 'Tenders & Prequalification', description: "Current tender notices, closing dates and downloadable prequalification documents for Kharal's Ventures.", path: '/tenders' });
  const [tab, setTab] = useState('All');
  const ref = useRef(null);
  useReveal(ref, [tab]);
  const list = useMemo(() => tenders.notices.filter((t) => tab === 'All' || t.status === tab), [tab]);

  return (
    <div ref={ref}>
      <PageHero eyebrow="Tenders" title="Tender notices &|*Prequalification*" intro="Current notices we are pricing or inviting sub-contractors for, plus every document a procurement committee needs — ready to download." crumbs={[{ label: 'Tenders' }]}>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <a href={company.prequalPdf} download className="btn-bronze"><Icon name="download" className="h-4 w-4" /> Prequalification Pack</a>
          <button type="button" onClick={() => window.print()} className="btn-outline"><Icon name="printer" className="h-4 w-4" /> Print this page</button>
        </div>
      </PageHero>

      {/* Print-only letterhead */}
      <div className="print-only px-2 pb-4">
        <p style={{ fontWeight: 800, fontSize: '16pt' }}>{company.legalName}</p>
        <p style={{ fontSize: '9pt' }}>SECP CUIN {company.secpCuin} · NTN {company.ntn} · PEC {company.pecCategory} · {company.phone} · {company.email}</p>
        <p style={{ fontSize: '9pt' }}>{company.addresses.map((a) => a.line).join(' | ')} · Printed {new Date().toLocaleDateString('en-GB')}</p>
      </div>

      <section className="section bg-navy-dark" aria-labelledby="notices-h">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Current Notices</p>
              <h2 id="notices-h" className="h-section mt-5">Tender notices</h2>
            </div>
            <SampleTag>Sample notices — not live tenders</SampleTag>
          </div>

          <div role="tablist" aria-label="Filter by status" className="no-print mt-10 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] ${tab === t ? 'border-bronze bg-bronze text-ivory' : 'border-ivory/20 text-ivory/80 hover:border-bronze-light'}`}>
                {t} <span className="ml-1 opacity-60">{t === 'All' ? tenders.notices.length : tenders.notices.filter((n) => n.status === t).length}</span>
              </button>
            ))}
          </div>

          {/* Table (desktop + print) */}
          <div className="mt-8 hidden overflow-x-auto md:block print:block">
            <table className="print-table w-full border-collapse text-left text-sm">
              <caption className="sr-only">Tender notices with dates and documents</caption>
              <thead>
                <tr className="border-b-2 border-bronze text-[10px] font-bold uppercase tracking-[0.18em] text-bronze-light">
                  <th scope="col" className="py-4 pr-4">Ref</th>
                  <th scope="col" className="py-4 pr-4">Tender / Department</th>
                  <th scope="col" className="py-4 pr-4">Published</th>
                  <th scope="col" className="py-4 pr-4">Closing</th>
                  <th scope="col" className="py-4 pr-4">Est. cost</th>
                  <th scope="col" className="py-4 pr-4">Status</th>
                  <th scope="col" className="py-4 text-right">Notice</th>
                </tr>
              </thead>
              <tbody>
                {list.map((t) => {
                  const d = daysLeft(t.closing);
                  return (
                    <tr key={t.id} data-reveal className="border-b border-ivory/10 align-top">
                      <td className="py-5 pr-4 font-mono text-xs text-ivory/60">{t.id}</td>
                      <td className="py-5 pr-4"><span className="font-bold">{t.title}</span><span className="mt-1 block text-xs text-ivory/55">{t.department} · {t.category}</span></td>
                      <td className="whitespace-nowrap py-5 pr-4 text-ivory/75">{formatDate(t.published)}</td>
                      <td className="whitespace-nowrap py-5 pr-4">
                        <span className="font-semibold">{formatDate(t.closing)}</span>
                        {t.status === 'Open' && <span className={`mt-1 block text-[10px] font-bold uppercase tracking-widest ${d <= 7 ? 'text-red-300' : 'text-bronze-light'}`}>{d > 0 ? `${d} days left` : 'Closing today'}</span>}
                      </td>
                      <td className="whitespace-nowrap py-5 pr-4 text-ivory/75">{formatMillions(t.estimate)}</td>
                      <td className="py-5 pr-4"><span className={`pill ${statusClass(t.status)}`}>{t.status}</span></td>
                      <td className="py-5 text-right"><a href={t.pdf} download className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-bronze-light hover:underline"><Icon name="download" className="h-4 w-4" />PDF</a></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="mt-8 space-y-3 md:hidden print:hidden">
            {list.map((t) => {
              const d = daysLeft(t.closing);
              return (
                <li key={t.id} data-reveal className="border border-ivory/10 border-l-2 border-l-bronze bg-navy-mid/40 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-ivory/50">{t.id}</span>
                    <span className={`pill ${statusClass(t.status)}`}>{t.status}</span>
                  </div>
                  <p className="mt-2 font-bold leading-snug">{t.title}</p>
                  <p className="mt-1 text-xs text-ivory/55">{t.department}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div><dt className="uppercase tracking-wider text-bronze-light">Published</dt><dd>{formatDate(t.published)}</dd></div>
                    <div><dt className="uppercase tracking-wider text-bronze-light">Closing</dt><dd>{formatDate(t.closing)}{t.status === 'Open' && d > 0 ? ` · ${d}d left` : ''}</dd></div>
                    <div><dt className="uppercase tracking-wider text-bronze-light">Est. cost</dt><dd>{formatMillions(t.estimate)}</dd></div>
                  </dl>
                  <a href={t.pdf} download className="btn-outline mt-4 w-full !py-2.5"><Icon name="download" className="h-4 w-4" /> Download notice (PDF)</a>
                </li>
              );
            })}
          </ul>
          {list.length === 0 && <p className="mt-8 text-ivory/60">No notices in this category.</p>}
        </div>
      </section>

      <section className="section section-light" id="prequalification">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow !text-bronze">Prequalification</p>
            <SplitHeading text="Documents *pack*" className="h-section mt-5" />
            <p className="mt-6 text-navy/75">Everything procurement committees typically request for contractor prequalification, as individual PDFs or one combined pack. Certified copies are available on request.</p>
            <a href={company.prequalPdf} download className="btn-bronze mt-8"><Icon name="download" className="h-4 w-4" /> Download combined pack</a>
          </div>
          <ul className="grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2">
            {tenders.prequalPack.map((d, i) => (
              <li key={d.file} data-reveal className="bg-white">
                <a href={d.file} download className="group flex h-full items-center gap-4 p-5 text-navy hover:bg-ivory">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-bronze text-bronze transition-transform duration-500 group-hover:rotate-90"><Icon name="doc" className="h-5 w-5" /></span>
                  <span className="flex-1 text-sm font-semibold">{String(i + 1).padStart(2, '0')}. {d.name}</span>
                  <Icon name="download" className="h-4 w-4 text-bronze" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="no-print section bp-grid bg-navy" id="tender-enquiry">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Tender Enquiry</p>
            <SplitHeading text="Invite us to *bid*" className="h-section mt-5" />
            <p className="mt-6 text-ivory/70">Departments, consultants and main contractors: send the tender reference and we'll confirm participation, site visit and document requirements.</p>
            <ul className="mt-8 space-y-3 text-sm text-ivory/80">
              <li className="flex gap-3"><Icon name="phone" className="h-5 w-5 text-bronze-light" />{company.phone}</li>
              <li className="flex gap-3"><Icon name="mail" className="h-5 w-5 text-bronze-light" />{company.email}</li>
            </ul>
          </div>
          <EnquiryForm
            idPrefix="tender"
            heading="Tender enquiry from website"
            fields={[
              { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
              { name: 'org', label: 'Organisation / Department', required: true },
              { name: 'ref', label: 'Tender reference' },
              { name: 'closing', label: 'Closing date', type: 'date' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
              { name: 'message', label: 'Message', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
