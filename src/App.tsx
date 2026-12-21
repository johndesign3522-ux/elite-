import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { type ActiveDialogType, LegalDialog } from './components/LegalDialog';
import { LocationAndInquirySection } from './components/LocationAndInquirySection';
import { ManifestoSection } from './components/ManifestoSection';
import { Navbar } from './components/Navbar';
import { ProcessAndAboutSection } from './components/ProcessAndAboutSection';
import { ScrollVideoHero } from './components/ScrollVideoHero';
import { ServicesSection } from './components/ServicesSection';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const [dialogType, setDialogType] = useState<ActiveDialogType>(null);
  const reducedMotion = useReducedMotion();

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="min-h-screen bg-[#05261a] text-[#fbf3e3]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#e6cd8a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#021d12]"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenQuote={() => setDialogType('quote')}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <ScrollVideoHero
          onOpenQuote={() => setDialogType('quote')}
          onJumpToSection={handleNavigate}
        />

        <ManifestoSection />

        <ServicesSection onOpenQuote={() => setDialogType('quote')} />

        <ProcessAndAboutSection onOpenQuote={() => setDialogType('quote')} />

        <LocationAndInquirySection />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenDialog={(type) => setDialogType(type)}
      />

      <LegalDialog
        dialogType={dialogType}
        onClose={() => setDialogType(null)}
        onJumpToInquiry={() => handleNavigate('location')}
      />
    </div>
  );
}
