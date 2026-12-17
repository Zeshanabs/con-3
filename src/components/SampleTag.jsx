// Visible marker on any sample / placeholder content so it is never mistaken for verified data.
export default function SampleTag({ children = 'Sample data', className = '' }) {
  return <span className={`sample-tag ${className}`}>{children}</span>;
}
