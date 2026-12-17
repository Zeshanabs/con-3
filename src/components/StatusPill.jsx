import { statusClass } from '../lib/format';
// Status colours: ONGOING bronze · COMPLETED green #3FA37A · BID SUBMITTED slate #6F8F9A (see index.css)
export default function StatusPill({ status }) {
  return <span className={`pill ${statusClass(status)}`}>{status}</span>;
}
