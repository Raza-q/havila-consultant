import {type MouseEvent} from 'react';
import {MapPin, Phone} from 'lucide-react';
import {BRAND, NAV_LINKS, PROPERTY} from '../data/property';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenGalleryPage: () => void;
}

export function Footer({onNavigateHome, onOpenGalleryPage}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href === '#gallery') {
      onOpenGalleryPage();
    } else {
      onNavigateHome(href.replace('#', ''));
    }
  };

  return (
    <footer className="bg-[#173D30] text-white border-t-4 border-[#F5B900]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="md:col-span-5 space-y-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            aria-label="Havila Consultant home"
            className="inline-block"
          >
            <BrandLogo tone="light" />
          </a>
          <p className="text-sm font-medium text-[#F5B900] tracking-wide">
            {BRAND.tagline}
          </p>
          <p className="text-sm text-white/75 leading-relaxed max-w-sm">
            Real estate consultancy presenting the {PROPERTY.title} at {PROPERTY.location}.
          </p>
        </div>

        {/* Quick navigation */}
        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B900] mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href === '#gallery' ? '/gallery' : `/${link.href}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-white/80 hover:text-[#F5B900] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Property location & contact */}
        <div className="md:col-span-4 space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B900] mb-4">
            Property &amp; Contact
          </h3>
          <p className="flex items-start gap-2.5 text-white/80">
            <MapPin className="w-4 h-4 text-[#F5B900] mt-0.5 shrink-0" aria-hidden="true" />
            <span>{PROPERTY.location}</span>
          </p>
          <p className="flex items-center gap-2.5 text-white/80">
            <Phone className="w-4 h-4 text-[#F5B900] shrink-0" aria-hidden="true" />
            <a
              href={BRAND.telHref}
              className="hover:text-[#F5B900] transition-colors tabular-nums"
            >
              {BRAND.phoneDisplay}
            </a>
          </p>
          <p className="pt-1 text-white/75">
            Social media: <span className="font-medium text-white">{BRAND.socialName}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {currentYear} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
