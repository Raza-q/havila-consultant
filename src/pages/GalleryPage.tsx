import {useCallback, useState} from 'react';
import {ArrowLeft, ArrowRight, Expand, MapPin} from 'lucide-react';
import {GALLERY_ITEMS, PROPERTY, type GalleryItem} from '../data/property';
import {SafeImage} from '../components/SafeImage';
import {GalleryLightbox} from '../components/GalleryLightbox';

type FilterCategory = 'All Views' | GalleryItem['category'];

const FILTER_OPTIONS: FilterCategory[] = ['All Views', 'Exterior', 'Interiors', 'Estate'];

interface GalleryPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onEnquireClick: (subject?: string) => void;
}

export function GalleryPage({onNavigateHome, onEnquireClick}: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All Views');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'All Views'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const countFor = (category: FilterCategory) =>
    category === 'All Views'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((item) => item.category === category).length;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const handleFilterChange = (category: FilterCategory) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* Dedicated gallery page header banner */}
      <section className="bg-[#173D30] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,185,0,0.16),transparent_58%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-[#F5B900] transition-colors mb-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B900] rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F5B900] tracking-wide mb-3">
              Property Gallery
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1]">
              Architectural &amp; Living Concepts
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              Explore exterior, interior, and estate concept visuals representing the{' '}
              <span className="font-semibold text-white">{PROPERTY.title}</span>.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/75">
              <MapPin className="w-4 h-4 text-[#F5B900] shrink-0" aria-hidden="true" />
              <span>{PROPERTY.location}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main full-page gallery workspace */}
      <section aria-label="Gallery views" className="bg-[#F6F7F4] py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 mb-10 border-b border-[#173D30]/10">
            <p className="text-sm text-[#173D30]/75 max-w-xl leading-relaxed">
              Note: These images are illustrative architectural visualisations of a modern
              five-bedroom duplex and gated estate concept rather than photographs of the completed unit.
            </p>

            {/* Filter tabs with item counts */}
            <div
              role="group"
              aria-label="Filter gallery views"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] border border-[#173D30]/10 rounded-lg self-start md:self-auto shrink-0"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleFilterChange(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#075B43] ${
                      isActive
                        ? 'bg-[#075B43] text-white'
                        : 'text-[#173D30]/80 hover:text-[#173D30] hover:bg-[#F6F7F4]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-1.5 text-xs tabular-nums ${
                        isActive ? 'text-[#F5B900]' : 'text-[#173D30]/45'
                      }`}
                    >
                      {countFor(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed editorial gallery cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredItems.map((item, idx) => {
              const isFeaturedWide = activeFilter === 'All Views' && item.aspect === 'wide';
              return (
                <article
                  key={item.id}
                  className={`bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#173D30]/10 shadow-[0_8px_30px_-20px_rgba(23,61,48,0.22)] flex flex-col ${
                    isFeaturedWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open full view: ${item.title}`}
                    className={`group relative overflow-hidden bg-[#173D30] w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5B900] ${
                      isFeaturedWide ? 'aspect-[16/9] max-h-[540px]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                    />
                    <div
                      className="absolute inset-0 bg-[#173D30]/0 group-hover:bg-[#173D30]/20 transition-colors"
                      aria-hidden="true"
                    />
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#173D30]/75 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Expand</span>
                    </span>
                  </button>

                  <div className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <p className="text-xs font-semibold text-[#075B43]">
                        <span>{item.category}</span>
                        <span className="mx-2 text-[#173D30]/30" aria-hidden="true">·</span>
                        <span className="text-[#173D30]/55 tabular-nums">
                          View {idx + 1} of {filteredItems.length}
                        </span>
                      </p>
                      <h2 className="text-lg sm:text-xl font-semibold text-[#173D30] leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#173D30]/75 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-sm font-semibold text-[#075B43] hover:text-[#173D30] underline underline-offset-4 decoration-[#F5B900] whitespace-nowrap shrink-0 self-start cursor-pointer"
                    >
                      View Full Size
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion strip at the bottom of the gallery page */}
      <section className="bg-[#075B43] text-white py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug">
              Interested in {PROPERTY.title}?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/80">
              {PROPERTY.price} outright · {PROPERTY.initialDeposit} initial deposit ·{' '}
              {PROPERTY.paymentDuration} payment structure.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onEnquireClick(PROPERTY.defaultSubject)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Enquire About This Property</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('location')}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-white/50 hover:bg-white hover:text-[#173D30] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Property Map
            </button>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </div>
  );
}
