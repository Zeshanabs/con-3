// REAL ESTATE listings — edit src/data/properties.json
import { useMemo, useRef, useState } from 'react';
import PageHero from '../components/PageHero';
import PropertyCard from '../components/PropertyCard';
import SampleTag from '../components/SampleTag';
import SplitHeading from '../components/SplitHeading';
import EnquiryForm from '../components/EnquiryForm';
import Icon from '../components/Icon';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import properties from '../data/properties.json';

const PURPOSES = ['All', 'For Sale', 'For Rent', 'Investment'];

export default function RealEstate() {
  useSeo({ title: 'Real Estate', description: "Houses, plots and commercial property for sale, rent and investment in Islamabad from Kharal's Ventures.", path: '/real-estate' });
  const [purpose, setPurpose] = useState('All');
  const list = useMemo(() => properties.filter((p) => purpose === 'All' || p.purpose === purpose), [purpose]);
  const ref = useRef(null);
  useReveal(ref, [purpose]);
  const perks = [
    { i: 'shield', t: 'Verified titles', x: 'Every listing checked for clear title before it goes live.' },
    { i: 'building', t: 'Built by us', x: 'Homes built by our own construction teams, with structural warranty.' },
    { i: 'doc', t: 'Transparent paperwork', x: 'Written payment schedules and transfer support.' },
  ];
  return (
    <div ref={ref}>
      <PageHero eyebrow="Real Estate" title="Property sales &|*Investment*" intro="Homes, plots and commercial units in Islamabad — developed, built or verified by Kharal's Ventures." image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=70" crumbs={[{ label: 'Real Estate' }]} />
      <section className="section section-light">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label="Filter listings" className="flex flex-wrap gap-2">
              {PURPOSES.map((p) => (
                <button key={p} type="button" aria-pressed={purpose === p} onClick={() => setPurpose(p)} className={`border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] ${purpose === p ? 'border-navy bg-navy text-ivory' : 'border-navy/20 text-navy hover:border-bronze hover:text-bronze'}`}>{p}</button>
              ))}
            </div>
            <SampleTag>Sample listings</SampleTag>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <div key={p.slug} data-reveal><PropertyCard p={p} /></div>)}
          </div>
          <div className="mt-20 grid gap-4 md:grid-cols-3">
            {perks.map((k) => (
              <div key={k.t} data-reveal className="sector-card border border-navy/10 bg-white p-7">
                <span className="sector-icon flex h-12 w-12 items-center justify-center border border-bronze text-bronze"><Icon name={k.i} /></span>
                <h3 className="mt-5 text-lg text-navy">{k.t}</h3>
                <p className="mt-2 text-sm text-navy/70">{k.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bp-grid bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Property Enquiry</p>
            <SplitHeading text="Buy, sell or *invest*" className="h-section mt-5" />
            <p className="mt-6 text-ivory/70">Tell us what you're looking for and our property desk will share matching options on WhatsApp.</p>
          </div>
          <EnquiryForm
            idPrefix="re"
            heading="Real estate enquiry from website"
            fields={[
              { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'interest', label: 'I want to', type: 'select', options: ['Buy', 'Sell', 'Rent', 'Invest', 'Build on my plot'], required: true },
              { name: 'type', label: 'Property type', type: 'select', options: ['House', 'Plot', 'Apartment', 'Commercial'] },
              { name: 'budget', label: 'Budget (PKR)', full: true },
              { name: 'message', label: 'Details', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
