import {useEffect, useState, type MouseEvent} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import {NAV_LINKS} from '../data/property';

interface NavbarProps {
  currentPath: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenGalleryPage: () => void;
  onEnquireClick: (subject?: string) => void;
}

export function Navbar({
  currentPath,
  onNavigateHome,
  onOpenGalleryPage,
  onEnquireClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isGalleryPage = currentPath === '/gallery';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    if (href === '#gallery') {
      onOpenGalleryPage();
    } else {
      const sectionId = href.replace('#', '');
      onNavigateHome(sectionId);
    }
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateHome();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#173D30]/10 shadow-sm'
          : 'bg-[#173D30]/35 backdrop-blur-sm border-b border-white/15'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={handleBrandClick}
          aria-label="Havila Consultant home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B900] rounded shrink-0"
        >
          <BrandLogo tone={scrolled || mobileOpen ? 'dark' : 'light'} compact />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isGalleryLink = link.href === '#gallery';
            const isActive = isGalleryLink && isGalleryPage;
            return (
              <a
                key={link.href}
                href={isGalleryLink ? '/gallery' : `/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#F5B900] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B900] rounded ${
                  isActive ? 'after:w-full' : 'after:w-0'
                } ${
                  scrolled
                    ? 'text-[#173D30]/85 hover:text-[#075B43]'
                    : 'text-white/95 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43]"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B900] ${
              scrolled || mobileOpen
                ? 'text-[#173D30] hover:bg-[#F6F7F4]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#FFFFFF] border-t border-[#173D30]/10 px-5 py-5"
        >
          <div className="flex flex-col divide-y divide-[#173D30]/8">
            {NAV_LINKS.map((link) => {
              const isGalleryLink = link.href === '#gallery';
              const isActive = isGalleryLink && isGalleryPage;
              return (
                <a
                  key={link.href}
                  href={isGalleryLink ? '/gallery' : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium transition-colors ${
                    isActive ? 'text-[#075B43] font-semibold' : 'text-[#173D30] hover:text-[#075B43]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="mt-4 w-full py-3 px-5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors cursor-pointer"
          >
            Enquire Now
          </button>
        </nav>
      )}
    </header>
  );
}
