import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'All' | GalleryPhoto['category'];
const FILTERS: GalleryFilter[] = ['All', 'Food', 'Preparation', 'Shop'];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    selectedIndex !== null ? visiblePhotos[selectedIndex] ?? null : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-24 bg-[#FAF8F4]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 scroll-reveal">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-[#9C4A18] mb-2">
              Photo Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] tracking-tight"
            >
              Fresh From Our Kitchen
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C4A3F] leading-relaxed">
              A closer look at our steaming counter, hand-pleated momos, crisp samosas, and comforting mountain soups.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="inline-flex items-center p-1 rounded-full bg-[#EFE7DA] self-start md:self-auto"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2B1C14] text-[#FAF8F4] shadow-sm'
                      : 'text-[#5A483E] hover:text-[#1E140F]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[220px] sm:auto-rows-[240px]">
          {visiblePhotos.map((photo, idx) => {
            // Keep uniform spans when filtered down
            const spanClass =
              filter === 'All'
                ? idx === 0
                  ? 'md:col-span-2 md:row-span-2'
                  : idx === 5
                  ? 'md:col-span-2'
                  : 'md:col-span-1'
                : 'md:col-span-2';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl bg-[#EFE7DA] text-left focus-visible:outline-[#D9621C] ${spanClass}`}
                aria-label={`View larger photo: ${photo.title}`}
              >
                <ResilientImage
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18120E]/80 via-[#18120E]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#18120E]/45 backdrop-blur-sm flex items-center justify-center text-[#FAF8F4] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-[#FAF8F4]">
                  <p className="text-[11px] text-[#FAF8F4]/80 mb-0.5">
                    {photo.category}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-medium leading-snug">
                    {photo.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18120E]/90 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#241812] text-[#FAF8F4] shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-[#18120E]">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                loading="eager"
                fallbackLabel={activePhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#18120E]/75 text-[#FAF8F4] hover:bg-[#D9621C] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#18120E]/70 text-[#FAF8F4] hover:bg-[#D9621C] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#18120E]/70 text-[#FAF8F4] hover:bg-[#D9621C] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 border-t border-[#FAF8F4]/10">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FAF8F4]">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#D7C8BC]">{activePhoto.caption}</p>
              </div>
              <span className="text-xs text-[#F2A679] tabular-nums whitespace-nowrap shrink-0">
                {selectedIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
