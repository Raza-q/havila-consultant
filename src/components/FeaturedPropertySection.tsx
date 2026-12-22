import {ArrowRight, MapPin} from 'lucide-react';
import {IMAGES, PROPERTY} from '../data/property';
import {SafeImage} from './SafeImage';

interface FeaturedPropertySectionProps {
  onEnquireClick: (subject: string) => void;
  onOpenGalleryPage: () => void;
}

export function FeaturedPropertySection({
  onEnquireClick,
  onOpenGalleryPage,
}: FeaturedPropertySectionProps) {
  return (
    <section
      id="property"
      aria-labelledby="property-heading"
      className="bg-[#F6F7F4] py-20 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-2">
            Featured Property
          </p>
          <h2
            id="property-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.15]"
          >
            {PROPERTY.title}
          </h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-[#173D30]/80">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#075B43] shrink-0" aria-hidden="true" />
              <span>{PROPERTY.location}</span>
            </span>
            <a
              href="#location"
              className="text-sm font-semibold text-[#075B43] underline underline-offset-4 decoration-[#F5B900] hover:text-[#173D30] transition-colors"
            >
              View on Map
            </a>
          </p>
        </div>

        {/* Balanced 2-column showcase with items-stretch */}
        <div className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#173D30]/10 shadow-[0_12px_40px_-24px_rgba(23,61,48,0.28)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left media column */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-[#173D30]">
            <SafeImage
              src={IMAGES.featuredExterior}
              alt="Illustrative architectural view of the 5-bedroom fully furnished duplex with attached BQ"
              className="w-full h-full lg:h-full object-cover object-center"
              fallbackTitle={PROPERTY.title}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#173D30]/75 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <p className="absolute left-5 bottom-4 right-5 text-xs text-white/90">
              Architectural visualisation representing the duplex concept
            </p>
          </div>

          {/* Right property overview column */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#075B43]">
                Outright Price
              </p>
              <p className="mt-2 font-display text-4xl sm:text-[2.65rem] font-semibold text-[#173D30] tabular-nums leading-none">
                {PROPERTY.price}
              </p>

              <div className="mt-8 divide-y divide-[#173D30]/10 border-y border-[#173D30]/10">
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#173D30]/70">Property Type</span>
                  <span className="text-sm font-semibold text-[#173D30] text-right">
                    5-Bedroom Duplex + BQ
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#173D30]/70">Finishing</span>
                  <span className="text-sm font-semibold text-[#173D30] text-right">
                    Fully Furnished
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#173D30]/70">Location</span>
                  <span className="text-sm font-semibold text-[#173D30] text-right">
                    {PROPERTY.location}
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#173D30]/70">Initial Deposit</span>
                  <span className="text-sm font-semibold text-[#075B43] tabular-nums text-right">
                    {PROPERTY.initialDeposit}
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#173D30]/70">Payment Structure</span>
                  <span className="text-sm font-semibold text-[#173D30] tabular-nums text-right">
                    {PROPERTY.paymentDuration}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm text-[#173D30]/75 leading-relaxed">
                Positioned within a gated residential setting with military-backed security,
                steady electricity, paved roads, recreational park, and shopping mall access.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onEnquireClick(PROPERTY.defaultSubject)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43]"
              >
                <span>Enquire About This Property</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenGalleryPage();
                }}
                className="w-full inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#075B43] hover:text-[#173D30] hover:bg-[#F6F7F4] rounded-lg transition-colors"
              >
                View Concept Gallery
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
