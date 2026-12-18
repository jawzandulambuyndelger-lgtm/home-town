import { useMemo, useState } from 'react';
import { NAV_ITEMS } from './data/projectData';
import type { BlockId } from './data/projectData';
import { useActiveSection } from './hooks/useActiveSection';
import type { ViewerStep } from './components/three/types';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectIntroSection } from './components/sections/ProjectIntroSection';
import { LocationSection } from './components/sections/LocationSection';
import { Township3DSection } from './components/sections/Township3DSection';
import { LandscapingSection } from './components/sections/LandscapingSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { LightboxModal, type LightboxImage } from './components/ui/LightboxModal';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';

export default function App() {
  const [selectedBlock, setSelectedBlock] = useState<BlockId>('A');
  const [selectedFloor, setSelectedFloor] = useState<number>(10);
  const [viewerStep, setViewerStep] = useState<ViewerStep>('township');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <ScrollProgressBar />
      <a
        href="#nuur"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:text-ivory"
      >
        Үндсэн агуулга руу шилжих
      </a>

      <Header activeSection={activeSection} />

      <main>
        <HeroSection />
        <ProjectIntroSection onOpenLightbox={setLightboxImage} />
        <Township3DSection
          selectedBlock={selectedBlock}
          onSelectBlock={setSelectedBlock}
          selectedFloor={selectedFloor}
          onSelectFloor={setSelectedFloor}
          activeStep={viewerStep}
          onChangeStep={setViewerStep}
        />
        <LandscapingSection onOpenLightbox={setLightboxImage} />
        <LocationSection />
        <ContactSection />
      </main>

      <Footer />

      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
