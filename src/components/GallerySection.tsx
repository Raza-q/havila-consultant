import {useCallback, useState} from 'react';
import {ArrowRight, Expand} from 'lucide-react';
import {GALLERY_ITEMS, type GalleryItem} from '../data/property';
import {SafeImage} from './SafeImage';
import {GalleryLightbox} from './GalleryLightbox';

type FilterCategory = 'All Views' | GalleryItem['category'];

const FILTER_OPTIONS: FilterCategory[] = ['All Views', 'Exterior', 'Interiors', 'Estate'];

interface GallerySectionProps {
  onOpenGalleryPage: () => void;
}

export function GallerySection({onOpenGalleryPage}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All Views');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'All Views'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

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
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F6F7F4] py-20 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-2">
              Property Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.15]"
            >
              Architectural &amp; Living Concepts
            </h2>
            <p className="mt-3 text-sm text-[#173D30]/75 leading-relaxed">
              The gallery below presents illustrative architectural visualisations of a modern
              five-bedroom duplex and gated estate environment rather than actual photographs of the completed unit.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="group"
            aria-label="Filter gallery views"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] border border-[#173D30]/10 rounded-lg self-start lg:self-auto"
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
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial image grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => {
            const isSpanTwo = activeFilter === 'All Views' && item.aspect === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open full view: ${item.title}`}
                className={`group relative overflow-hidden rounded-xl bg-[#173D30] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43] ${
                  isSpanTwo ? 'lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={item.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#173D30]/85 via-[#173D30]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#173D30]/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5B900]">
                    {item.category}
                  </p>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-white leading-snug">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenGalleryPage}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#075B43] hover:bg-[#173D30] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B900]"
          >
            <span>Open Full Gallery Page</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
