// LOGO: files live in public/logo/. Swap them for the official artwork keeping the same filenames.
// Height is fixed and width is auto so the logo is never stretched.
import { Link } from 'react-router-dom';

export default function Logo({ variant = 'light', className = 'h-11 sm:h-12' }) {
  const src = variant === 'light' ? '/logo/logo-light.svg' : '/logo/logo-navy.svg';
  return (
    <Link to="/" className="inline-flex shrink-0 items-center" aria-label="Kharal's Ventures — home">
      <img src={src} alt="Kharal's Ventures logo" className={`${className} w-auto object-contain`} width="360" height="120" />
    </Link>
  );
}
