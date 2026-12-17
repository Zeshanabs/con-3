// CAREERS — openings in src/data/careers.json
import { useRef, useState } from 'react';
import PageHero from '../components/PageHero';
import SplitHeading from '../components/SplitHeading';
import SampleTag from '../components/SampleTag';
import EnquiryForm from '../components/EnquiryForm';
import Icon from '../components/Icon';
import useReveal from '../lib/useReveal';
import useSeo from '../lib/useSeo';
import careers from '../data/careers.json';
import company from '../data/company.json';

export default function Careers() {
  useSeo({ title: 'Careers', description: "Engineering, site and office careers at Kharal's Ventures, Islamabad.", path: '/careers' });
  const [role, setRole] = useState('');
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref}>
      <PageHero eyebrow="Careers" title="Build your *career*|With us" intro="We hire engineers, surveyors, supervisors, operators and skilled trades who take pride in work done properly." image="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=70" crumbs={[{ label: 'Careers' }]} />
      <section className="section section-light">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SplitHeading text="Open *positions*" className="h-section" />
            <SampleTag>Sample openings</SampleTag>
          </div>
          <ul className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
            {careers.map((c) => (
              <li key={c.title} data-reveal className="grid gap-4 py-7 md:grid-cols-[1.4fr_1fr_auto] md:items-center">
                <div>
                  <h3 className="text-xl text-navy">{c.title}</h3>
                  <p className="mt-1 text-sm text-navy/65">{c.summary}</p>
                </div>
                <ul className="space-y-1 text-xs text-navy/70">
                  <li className="flex gap-2"><Icon name="briefcase" className="h-4 w-4 text-bronze" />{c.type}</li>
                  <li className="flex gap-2"><Icon name="pin" className="h-4 w-4 text-bronze" />{c.location}</li>
                  <li className="flex gap-2"><Icon name="award" className="h-4 w-4 text-bronze" />{c.experience}</li>
                </ul>
                <a href="#apply" onClick={() => setRole(c.title)} className="btn-outline-navy">Apply</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="apply" className="section bp-grid scroll-mt-24 bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Apply</p>
            <SplitHeading text="Send your *details*" className="h-section mt-5" />
            <p className="mt-6 text-ivory/70">Submit the form to open WhatsApp with your details, then email your CV to <a className="text-bronze-light underline" href={`mailto:${company.email}?subject=CV`}>{company.email}</a>.</p>
          </div>
          <EnquiryForm
            key={role}
            idPrefix="job"
            heading="Job application from website"
            defaults={{ position: role }}
            fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'position', label: 'Position', type: 'select', options: [...careers.map((c) => c.title), 'General application'], required: true },
              { name: 'experience', label: 'Years of experience' },
              { name: 'message', label: 'Short introduction', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
