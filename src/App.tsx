import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { X } from 'lucide-react';
import { EnquiryProvider } from './components/EnquiryForm/EnquiryContext';
import { EnquiryModal } from './components/EnquiryForm/EnquiryModal';
import { GoogleMapsProvider } from './components/ProjectLocationExplorer/GoogleMapsContext';
import { CorporateHomePage } from './pages/corporate/CorporateHomePage';
import { AvrAuraPage } from './pages/projects/aura';
import { AvrLorexPage } from './pages/projects/lorex';
import { AvrLuxePage } from './pages/projects/luxe';
import { AvrVistaPage } from './pages/projects/vista';
import { AvrGrandPage } from './pages/projects/grand';
import { AvrPansyPage } from './pages/projects/pansy';
import { AvrMalarEnclavePage } from './pages/projects/malar-enclave';
import { AvrDuplexVillaPage } from './pages/projects/duplex-villa';
import { AvrParadisePage } from './pages/projects/paradise';
import { AvrEnclavePage } from './pages/projects/enclave';
import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function MapsQuotaNoticeBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setVisible(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-[100] w-full border-b border-[#D8C8B3] bg-[#292B27] text-[#F5F1E9] px-4 py-2.5 text-xs"
    >
      <div className="mx-auto max-w-[1380px] flex items-center justify-between gap-4">
        <p className="leading-relaxed">
          <span className="font-medium text-[#FFFFFF]">
            Google Maps API key quota reached.
          </span>{' '}
          The free Google Maps API key has hit its daily limit.{' '}
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#D8C8B3] hover:text-[#FFFFFF] font-medium"
          >
            Learn how to switch to your own Google Cloud API key
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss Google Maps quota notice"
          className="shrink-0 p-1 text-[#D8C8B3] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GoogleMapsProvider>
        <BrowserRouter>
          <EnquiryProvider>
            <MapsQuotaNoticeBanner />
            <ScrollToTop />
            <Routes>
              {/* Central AVR HOMES Corporate Gateway */}
              <Route path="/" element={<CorporateHomePage />} />

              {/* Legal & Policy Pages */}
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy-policy-2" element={<Navigate to="/privacy-policy" replace />} />

              {/* Ten Independent Project Landing Pages */}
              <Route path="/projects/avr-aura" element={<AvrAuraPage />} />
              <Route path="/projects/avr-lorex" element={<AvrLorexPage />} />
              <Route path="/projects/avr-luxe" element={<AvrLuxePage />} />
              <Route path="/projects/avr-vista" element={<AvrVistaPage />} />
              <Route path="/projects/avr-grand" element={<AvrGrandPage />} />
              <Route path="/projects/avr-pansy" element={<AvrPansyPage />} />
              <Route path="/projects/avr-malar-enclave" element={<AvrMalarEnclavePage />} />
              <Route path="/projects/avr-duplex-villa" element={<AvrDuplexVillaPage />} />
              <Route path="/projects/avr-paradise" element={<AvrParadisePage />} />
              <Route path="/projects/avr-enclave" element={<AvrEnclavePage />} />

              {/* Fallback redirect to Corporate Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Unified Reusable Lead Capture & Brochure Download Modal */}
            <EnquiryModal />
          </EnquiryProvider>
        </BrowserRouter>
      </GoogleMapsProvider>
    </MotionConfig>
  );
}

