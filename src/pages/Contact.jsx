// CONTACT — form: name, organisation/department, project type, budget, message, file upload (BOQ/drawings).
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import Icon from '../components/Icon';
import useSeo from '../lib/useSeo';
import company from '../data/company.json';
import { waLink } from '../lib/whatsapp';

const PROJECT_TYPES = ['Building Construction', 'Roads & Infrastructure', 'Water Supply & Sewerage', 'Real Estate & Housing', 'Tender / Prequalification', 'Other'];
const MAP_CAT = { Buildings: 'Building Construction', Roads: 'Roads & Infrastructure', Water: 'Water Supply & Sewerage', Housing: 'Real Estate & Housing', Private: 'Building Construction' };

export default function Contact() {
  const [params] = useSearchParams();
  const isQuote = params.get('type') === 'quote';
  useSeo({ title: isQuote ? 'Request a Quote' : 'Contact', description: "Contact Kharal's Ventures — 0334-2222661, info@kharalsventures.com, Gulberg Residencia & DHA-2, Islamabad.", path: '/contact' });

  return (
    <>
      <PageHero eyebrow={isQuote ? 'Request a Quote' : 'Contact'} title={isQuote ? 'Request a *quote*' : "Let's *build*|Together"} intro="Share your project, BOQ or tender and our team will respond within one working day." crumbs={[{ label: isQuote ? 'Request a Quote' : 'Contact' }]} />
      <section className="section bg-navy-dark" id="form">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <aside className="space-y-4">
            <a href={`tel:${company.phoneIntl}`} className="sector-card group flex gap-5 border border-ivory/10 bg-navy p-6">
              <span className="sector-icon flex h-12 w-12 shrink-0 items-center justify-center border border-bronze text-bronze-light"><Icon name="phone" /></span>
              <span><span className="label">Phone</span><span className="text-lg font-bold">{company.phone}</span></span>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="sector-card group flex gap-5 border border-ivory/10 bg-navy p-6">
              <span className="sector-icon flex h-12 w-12 shrink-0 items-center justify-center border border-bronze text-bronze-light"><Icon name="whatsapp" /></span>
              <span><span className="label">WhatsApp</span><span className="text-lg font-bold">Chat now</span></span>
            </a>
            <a href={`mailto:${company.email}`} className="sector-card group flex gap-5 border border-ivory/10 bg-navy p-6">
              <span className="sector-icon flex h-12 w-12 shrink-0 items-center justify-center border border-bronze text-bronze-light"><Icon name="mail" /></span>
              <span className="min-w-0"><span className="label">Email</span><span className="break-all text-lg font-bold">{company.email}</span></span>
            </a>
            {company.addresses.map((a) => (
              <div key={a.label} className="flex gap-5 border border-ivory/10 bg-navy p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-bronze text-bronze-light"><Icon name="pin" /></span>
                <span><span className="label">{a.label}</span><span className="font-semibold">{a.line}</span></span>
              </div>
            ))}
            <p className="text-xs uppercase tracking-wider text-ivory/50">{company.hours}</p>
          </aside>
          <div className="border border-ivory/10 bg-navy p-6 sm:p-10">
            <p className="eyebrow">{isQuote ? 'Quotation request' : 'Project enquiry'}</p>
            <h2 className="mt-4 text-2xl sm:text-3xl">Tell us about your project</h2>
            <div className="mt-8">
              <EnquiryForm
                idPrefix="contact"
                heading={isQuote ? 'Quote request from website' : 'Enquiry from website'}
                fileUpload
                defaults={{ type: MAP_CAT[params.get('project')] || '' }}
                fields={[
                  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
                  { name: 'org', label: 'Organisation / Department', autoComplete: 'organization' },
                  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
                  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                  { name: 'type', label: 'Project type', type: 'select', options: PROJECT_TYPES, required: true },
                  { name: 'budget', label: 'Budget (PKR)', type: 'select', options: ['Under 1 Crore', '1 – 5 Crore', '5 – 20 Crore', '20 Crore +', 'Not sure yet'] },
                  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Location, scope, timeline, tender reference…' },
                ]}
                submitLabel={isQuote ? 'Request quote via WhatsApp' : 'Send via WhatsApp'}
              />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Map" className="h-[380px] w-full border-t-2 border-bronze bg-navy">
        <iframe
          title="Map: Gulberg Residencia, Islamabad"
          src="https://www.google.com/maps?q=Gulberg+Residencia+Islamabad&output=embed"
          className="h-full w-full grayscale-[60%] contrast-[1.1]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
