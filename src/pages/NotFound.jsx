import { Link } from 'react-router-dom';
import useSeo from '../lib/useSeo';

export default function NotFound() {
  useSeo({ title: 'Page not found', path: '/404' });
  return (
    <section className="bp-grid flex min-h-[80vh] items-center bg-navy pt-24">
      <div className="container-site">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 text-5xl sm:text-7xl">Off the <span className="outline-word">drawing</span> board</h1>
        <p className="mt-6 max-w-lg text-ivory/70">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-bronze">Back to home</Link>
          <Link to="/projects" className="btn-outline">View projects</Link>
        </div>
      </div>
    </section>
  );
}
