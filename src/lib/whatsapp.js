// All forms open WhatsApp pre-filled (no backend). Change the number in src/data/company.json.
import company from '../data/company.json';

export function waLink(text = '') {
  return `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

// Turns { Label: value } into a tidy multi-line WhatsApp message.
export function waFromFields(heading, fields) {
  const lines = [heading, ''];
  Object.entries(fields).forEach(([k, v]) => {
    if (v != null && String(v).trim() !== '') lines.push(`*${k}:* ${v}`);
  });
  return waLink(lines.join('\n'));
}
