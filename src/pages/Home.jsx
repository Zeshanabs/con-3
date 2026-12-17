import useSeo from '../lib/useSeo';
import Hero from '../sections/Hero';
import { WhoWeAre, ServicesSection, ProcessSection, ProjectsTenders, FeaturedProjects, EquipmentSection, QhseSection, RealEstateTeaser, ClientsTestimonials } from '../sections/HomeSections';

export default function Home() {
  useSeo({
    title: '',
    description: "Kharal's Ventures — Islamabad building contractor for public-sector works, roads, water supply & sewerage, and real estate. SECP CUIN 0369729 · NTN K740698.",
    path: '/',
  });
  return (
    <>
      <Hero />
      <WhoWeAre />
      <ServicesSection />
      <ProjectsTenders />
      <FeaturedProjects />
      <ProcessSection />
      <EquipmentSection />
      <QhseSection />
      <RealEstateTeaser />
      <ClientsTestimonials />
    </>
  );
}
