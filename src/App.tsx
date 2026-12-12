import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LightboxModal from './components/LightboxModal';
import Navbar from './components/Navbar';
import Task1Section from './components/Task1Section';
import Task2Section from './components/Task2Section';
import Task3Section from './components/Task3Section';
import type { ReportImage } from './data/caseStudyData';

const TRACKED_SECTIONS = ['overview', 'task-1', 'task-2', 'task-3'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [lightboxImage, setLightboxImage] = useState<ReportImage | null>(null);

  useEffect(() => {
    const updateActive = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'overview';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1D1A2B]">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <Task1Section onOpenLightbox={setLightboxImage} />
        <Task2Section onOpenLightbox={setLightboxImage} />
        <Task3Section onOpenLightbox={setLightboxImage} />
      </main>

      <Footer />
      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
