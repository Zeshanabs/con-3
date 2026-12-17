// Generates small, valid PLACEHOLDER PDFs into public/docs/.
// Run: npm run pdfs   — then replace any file with the real document (keep the filename).
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'docs');
mkdirSync(out, { recursive: true });

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

function pdf(title, lines) {
  // Page content: navy header band, bronze rule, title and body text.
  let y = 700;
  const body = lines
    .map((l) => {
      const t = `BT /F1 11 Tf 56 ${y} Td (${esc(l)}) Tj ET`;
      y -= 18;
      return t;
    })
    .join('\n');
  const content = [
    '0.031 0.169 0.212 rg 0 762 612 80 re f',
    '0.667 0.471 0.306 rg 0 758 612 4 re f',
    `BT /F2 18 Tf 0.965 0.945 0.906 rg 56 800 Td (${esc("KHARAL'S VENTURES (SMC-PRIVATE) LIMITED")}) Tj ET`,
    `BT /F1 10 Tf 0.788 0.604 0.420 rg 56 780 Td (${esc('SECP CUIN 0369729  |  NTN K740698  |  0334-2222661  |  info@kharalsventures.com')}) Tj ET`,
    `BT /F2 16 Tf 0.031 0.169 0.212 rg 56 730 Td (${esc(title)}) Tj ET`,
    '0 0 0 rg',
    body,
    `BT /F1 9 Tf 0.4 0.4 0.4 rg 56 60 Td (${esc('PLACEHOLDER DOCUMENT - replace this file with the official version, keeping the same filename.')}) Tj ET`,
  ].join('\n');

  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
    `<< /Title (${esc(title)}) /Author (Kharal's Ventures) /Producer (make-pdfs.mjs) >>`,
  ];
  let s = '%PDF-1.4\n';
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(Buffer.byteLength(s, 'latin1'));
    s += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = Buffer.byteLength(s, 'latin1');
  s += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  s += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  s += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(s, 'latin1');
}

const docs = {
  'kharals-ventures-company-profile.pdf': ['Company Profile', [
    'Contractor - Developer - Real Estate', '',
    'Head Office: J Block, Gulberg Residencia, Islamabad',
    'Site Office: Main GT Road near Fresco Sweet, DHA-2, Islamabad',
    'CEO: Rai Mehtab Hussain Kharal   |   Director: Bilal Pervaiz Chatta', '',
    'Services:',
    '01  Building Construction (residential, commercial, institutional)',
    '02  Roads & Infrastructure (carpeting, PCC, culverts)',
    '03  Water Supply & Sewerage',
    '04  Real Estate & Housing Schemes', '',
    'PEC Category: [TO BE CONFIRMED]',
  ]],
  'prequalification-pack.pdf': ['Prequalification Documents Pack', [
    'Contents:', '1. Company profile', '2. SECP certificate of incorporation (CUIN 0369729)',
    '3. FBR NTN certificate (K740698)', '4. PEC licence [CATEGORY TO BE CONFIRMED]',
    '5. List of plant & machinery', '6. Key personnel', '7. Statement of completed and ongoing works',
    '8. Bank / financial standing (on request)',
  ]],
  'certificate-secp-incorporation.pdf': ['SECP Certificate of Incorporation', ['Corporate Unique Identification No. (CUIN): 0369729', 'Company type: Single Member Company (Private) Limited']],
  'certificate-fbr-ntn.pdf': ['FBR National Tax Number Certificate', ['NTN: K740698', 'Status: Active Taxpayer (to be verified)']],
  'certificate-pec-placeholder.pdf': ['PEC Licence [PLACEHOLDER]', ['Pakistan Engineering Council - Constructor licence', 'Category: [TO BE CONFIRMED BY CLIENT]', 'Specialisation codes: [TO BE CONFIRMED]']],
  'plant-and-machinery-list.pdf': ['List of Plant & Machinery (sample)', ['Excavators ........................ 8', 'Mixers & Batching ................. 12', 'Rollers ............................ 6', 'Dumpers ........................... 15', 'Support Vehicles .................. 20', '', 'Sample figures - replace with verified fleet register.']],
  'key-personnel.pdf': ['Key Personnel (summary)', ['Rai Mehtab Hussain Kharal - Chief Executive Officer', 'Bilal Pervaiz Chatta - Director', 'Project Manager - [name]', 'Site Engineers - [names, PEC numbers]', 'Quantity Surveyor - [name]', 'HSE Officer - [name]']],
  'completed-works-statement.pdf': ['Statement of Completed & Ongoing Works (sample)', ['Road Carpeting 4.2 km, Gujar Khan - LG&CD - Completed', 'BHU Renovation & Boundary Wall, Attock - Health Dept. - Completed', 'Boys School Block, Rawalpindi - C&W Punjab - Ongoing', 'Residential Block, Gulberg Residencia - Private - Ongoing', '', 'Sample data - replace with verified work statement.']],
  'qhse-policy.pdf': ['QHSE Policy Statement', ['Quality, Health, Safety & Environment policy (placeholder).', 'Signed: Chief Executive Officer']],
};

const tenders = [
  ['T-2026-014', 'Construction of Additional Classrooms, GHS Dhok Kala Khan', 'C&W Punjab', '2027-01-08'],
  ['T-2026-015', 'Rehabilitation of Metalled Road Mandra-Sukho (3.6 km)', 'LG&CD Rawalpindi', '2027-01-12'],
  ['T-2026-016', 'Water Supply Scheme Phase-II, Tarlai Kalan', 'CDA', '2026-12-30'],
  ['T-2026-011', 'Sub-Contract Invitation: Finishing Works, Residential Block B', "Kharal's Ventures", '2026-12-20'],
  ['T-2026-009', 'Sewerage & Drainage, Sector Extension Taxila', 'TMA Taxila', '2026-11-14'],
  ['T-2026-006', 'Boundary Wall & Guard Room, BHU Hazro', 'Health Dept. Punjab', '2026-10-02'],
];
for (const [id, t, d, c] of tenders) {
  docs[`tender-notice-${id}.pdf`] = [`Tender Notice ${id} (SAMPLE)`, [t, `Department: ${d}`, `Closing date: ${c}`, '', 'This is a sample notice for website demonstration only.', 'Refer to the official PPRA / department notice for binding terms.']];
}

for (const [file, [title, lines]] of Object.entries(docs)) {
  writeFileSync(join(out, file), pdf(title, lines));
}
console.log(`Wrote ${Object.keys(docs).length} PDFs to public/docs/`);
