// Generic enquiry form. No backend: on submit it opens WhatsApp pre-filled and shows a success state.
// Pass `fields` to configure. Field: { name, label, type: text|email|tel|select|textarea, options, required, full }
import { useState } from 'react';
import Icon from './Icon';
import { waFromFields } from '../lib/whatsapp';
import company from '../data/company.json';

export default function EnquiryForm({ fields, heading = 'New enquiry from website', submitLabel = 'Send via WhatsApp', fileUpload = false, defaults = {}, idPrefix = 'f' }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, defaults[f.name] ?? ''])));
  const [files, setFiles] = useState([]);
  const [sentUrl, setSentUrl] = useState(null);

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const payload = {};
    fields.forEach((f) => (payload[f.label] = values[f.name]));
    if (files.length) payload['Attachments (will email)'] = files.map((f) => f.name).join(', ');
    const url = waFromFields(heading, payload);
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <div role="status" className="border border-bronze/60 bg-navy-dark/60 p-8 text-ivory">
        <span className="flex h-14 w-14 items-center justify-center bg-status-completed text-white"><Icon name="check" className="h-7 w-7" strokeWidth={2.5} /></span>
        <p className="mt-6 text-2xl font-extrabold uppercase tracking-tight">Thank you — enquiry ready</p>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75">
          WhatsApp has opened with your details pre-filled. Press send in WhatsApp to deliver it to our team. If it didn't open,{' '}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-bronze-light underline">tap here</a>.
        </p>
        {files.length > 0 && (
          <p className="mt-3 text-sm text-ivory/75">
            Please email your files to <a className="font-semibold text-bronze-light underline" href={`mailto:${company.email}?subject=${encodeURIComponent('Documents for enquiry')}`}>{company.email}</a>.
          </p>
        )}
        <button type="button" onClick={() => { setSentUrl(null); setFiles([]); }} className="btn-outline mt-6">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      {fields.map((f) => {
        const id = `${idPrefix}-${f.name}`;
        const common = { id, name: f.name, required: f.required, value: values[f.name], onChange: set(f.name), className: 'field' };
        return (
          <div key={f.name} className={f.full || f.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <label htmlFor={id} className="label">{f.label}{f.required && <span className="text-bronze" aria-hidden="true"> *</span>}</label>
            {f.type === 'select' ? (
              <select {...common}>
                <option value="">Select…</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea {...common} rows={5} placeholder={f.placeholder} />
            ) : (
              <input {...common} type={f.type || 'text'} placeholder={f.placeholder} autoComplete={f.autoComplete} />
            )}
          </div>
        );
      })}

      {fileUpload && (
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-files`} className="label">BOQ / drawings (optional)</label>
          <label htmlFor={`${idPrefix}-files`} className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-ivory/30 bg-navy-dark/40 px-4 py-8 text-center text-sm text-ivory/70 hover:border-bronze-light focus-within:border-bronze-light">
            <Icon name="doc" className="h-7 w-7 text-bronze-light" />
            <span><span className="font-semibold text-bronze-light">Choose files</span> — PDF, DWG, XLSX, images</span>
            <input id={`${idPrefix}-files`} type="file" multiple className="sr-only" onChange={(e) => setFiles(Array.from(e.target.files || []))} />
          </label>
          {files.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-sm">
              {files.map((f) => (
                <li key={f.name} className="flex items-center justify-between gap-3 border border-ivory/10 px-3 py-2">
                  <span className="flex items-center gap-2 truncate"><Icon name="doc" className="h-4 w-4 shrink-0 text-bronze-light" />{f.name}</span>
                  <span className="shrink-0 text-xs text-ivory/50">{(f.size / 1024).toFixed(0)} KB</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2 text-xs text-ivory/55">
            Files can't be sent through WhatsApp from this form — after submitting, please email them to{' '}
            <a href={`mailto:${company.email}`} className="text-bronze-light underline">{company.email}</a>.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ivory/50">Opens WhatsApp ({company.phone}) with your message pre-filled.</p>
        <button type="submit" className="btn-bronze"><Icon name="whatsapp" className="h-4 w-4" /> {submitLabel}</button>
      </div>
    </form>
  );
}
