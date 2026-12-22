import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {type GalleryItem} from '../data/property';
import {SafeImage} from './SafeImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const currentItem = currentIndex !== null ? items[currentIndex] ?? null : null;

  useEffect(() => {
    if (currentIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') onPrev();
      else if (event.key === 'ArrowRight') onNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  if (!currentItem || currentIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-[70] bg-[#173D30]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#112A21] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/12">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F5B900] truncate">
              {currentItem.category}
              <span className="mx-2 text-white/40" aria-hidden="true">·</span>
              <span className="text-white/75 tabular-nums">
                {currentIndex + 1} / {items.length}
              </span>
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-white truncate">
              {currentItem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B900]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-black/40 aspect-[16/10] flex items-center justify-center overflow-hidden">
          <SafeImage
            src={currentItem.src}
            alt={currentItem.caption}
            className="w-full h-full object-contain"
            fallbackTitle={currentItem.title}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#173D30]/80 hover:bg-[#F5B900] text-white hover:text-[#173D30] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#173D30]/80 hover:bg-[#F5B900] text-white hover:text-[#173D30] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 border-t border-white/12">
          <p className="text-sm text-white/80 leading-relaxed">{currentItem.caption}</p>
        </div>
      </div>
    </div>
  );
}
