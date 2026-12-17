// Number / date helpers used across the site.
export function formatPKR(value, per) {
  if (value == null) return '—';
  if (per) return `PKR ${value.toLocaleString('en-PK')} / ${per}`;
  if (value >= 10000000) return `PKR ${(value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 2)} Crore`;
  if (value >= 100000) return `PKR ${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 1)} Lakh`;
  return `PKR ${value.toLocaleString('en-PK')}`;
}
export function formatMillions(value) {
  return `PKR ${(value / 1e6).toLocaleString('en-PK', { maximumFractionDigits: 1 })} M`;
}
export function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
export function daysLeft(iso) {
  const end = new Date(iso + 'T23:59:59');
  return Math.ceil((end - new Date()) / 86400000);
}
export function statusClass(status) {
  const s = status.toLowerCase();
  if (s.startsWith('ongoing')) return 'pill-ongoing';
  if (s.startsWith('completed')) return 'pill-completed';
  if (s.startsWith('bid')) return 'pill-bid';
  if (s.startsWith('open')) return 'pill-open';
  return 'pill-closed';
}
