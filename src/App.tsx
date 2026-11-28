import { useCallback, useState } from 'react';
import { DownloadAndContact } from './components/DownloadAndContact';
import { FeaturesBento } from './components/FeaturesBento';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { Navbar } from './components/Navbar';
import { ScreenGallery } from './components/ScreenGallery';

export default function App() {
  const [inspectScreenSrc, setInspectScreenSrc] = useState<string | null>(null);

  const handleInspectScreen = useCallback((src: string) => {
    setInspectScreenSrc(src);
  }, []);

  const handleClearExternalSelection = useCallback(() => {
    setInspectScreenSrc(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0F2922]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesBento onInspectScreen={handleInspectScreen} />
        <InteractiveDemo />
        <ScreenGallery
          externalSelectedSrc={inspectScreenSrc}
          onClearExternalSelection={handleClearExternalSelection}
        />
        <DownloadAndContact />
      </main>
      <Footer />
    </div>
  );
}
