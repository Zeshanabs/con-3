// ROUTES — add or rename pages here.
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';

const Company = lazy(() => import('./pages/Company'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Tenders = lazy(() => import('./pages/Tenders'));
const RealEstate = lazy(() => import('./pages/RealEstate'));
const Qhse = lazy(() => import('./pages/Qhse'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() {
  return <div className="bp-grid min-h-screen bg-navy" aria-busy="true" aria-label="Loading" />;
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company" element={<Company />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/tenders" element={<Tenders />} />
            <Route path="/real-estate" element={<RealEstate />} />
            <Route path="/qhse" element={<Qhse />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
