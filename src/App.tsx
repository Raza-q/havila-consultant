import {useCallback, useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {FeaturedPropertySection} from './components/FeaturedPropertySection';
import {FacilitiesSection} from './components/FacilitiesSection';
import {InvestmentSection} from './components/InvestmentSection';
import {GallerySection} from './components/GallerySection';
import {PropertyMapSection} from './components/PropertyMapSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {GalleryPage} from './pages/GalleryPage';
import {PROPERTY} from './data/property';

const HOME_TITLE = 'Havila Consultant – 5-Bedroom Duplex at Richard City';
const GALLERY_TITLE = 'Property Gallery – Havila Consultant';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '/gallery' ? '/gallery' : '/';
}

export default function App() {
  const [enquirySubject, setEnquirySubject] = useState<string>(PROPERTY.defaultSubject);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = currentPath === '/gallery' ? GALLERY_TITLE : HOME_TITLE;
  }, [currentPath]);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const targetUrl = sectionId ? `/#${sectionId}` : '/';
      if (currentPath !== '/') {
        window.history.pushState({}, '', targetUrl);
        setCurrentPath('/');
        window.setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        if (sectionId) {
          window.history.replaceState({}, '', targetUrl);
        } else {
          window.history.replaceState({}, '', '/');
        }
        scrollToSection(sectionId);
      }
    },
    [currentPath, scrollToSection],
  );

  const handleOpenGalleryPage = useCallback(() => {
    if (currentPath !== '/gallery') {
      window.history.pushState({}, '', '/gallery');
      setCurrentPath('/gallery');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [currentPath]);

  const handleEnquireClick = useCallback(
    (subject?: string) => {
      if (subject) {
        setEnquirySubject(subject);
      }
      handleNavigateHome('contact');
    },
    [handleNavigateHome],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#173D30]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#F5B900] focus:text-[#173D30] focus:font-semibold focus:rounded-lg"
      >
        Skip to main content
      </a>

      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentPath={currentPath}
        onNavigateHome={handleNavigateHome}
        onOpenGalleryPage={handleOpenGalleryPage}
        onEnquireClick={handleEnquireClick}
      />

      <main id="main-content" className="flex-1">
        {currentPath === '/gallery' ? (
          <GalleryPage
            onNavigateHome={handleNavigateHome}
            onEnquireClick={handleEnquireClick}
          />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <FeaturedPropertySection
              onEnquireClick={handleEnquireClick}
              onOpenGalleryPage={handleOpenGalleryPage}
            />
            <FacilitiesSection />
            <InvestmentSection onEnquireClick={handleEnquireClick} />
            <GallerySection onOpenGalleryPage={handleOpenGalleryPage} />
            <PropertyMapSection onEnquireClick={handleEnquireClick} />
            <ContactSection prefilledSubject={enquirySubject} />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenGalleryPage={handleOpenGalleryPage}
      />
    </div>
  );
}
