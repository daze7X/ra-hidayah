'use client';

import { useState, useEffect } from 'react';
import { urlFor } from '../sanity/lib/image';

interface GalleryImageItem {
  _key?: string;
  asset?: any;
  caption?: string;
  alt?: string;
}

interface NewsGalleryCarouselProps {
  images: GalleryImageItem[];
  postTitle: string;
}

export default function NewsGalleryCarousel({ images, postTitle }: NewsGalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) return null;

  const currentImg = images[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  return (
    <section className="mt-12 bg-white rounded-[32px] p-6 sm:p-8 md:p-10 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#188B48]/10 text-[#188B48] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">collections</span>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              Dokumentasi Foto Kegiatan
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm">
              Momen keseruan ananda selama kegiatan berlangsung ({images.length} foto)
            </p>
          </div>
        </div>

        {/* Counter Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold self-start sm:self-center">
          <span className="material-symbols-outlined text-[15px]">photo_camera</span>
          <span>{currentIndex + 1} dari {images.length}</span>
        </div>
      </div>

      {/* Main Slide Stage */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-gray-900/5 aspect-[16/10] sm:aspect-[16/9] max-h-[520px] flex items-center justify-center group">
        {/* Soft Ambient Backdrop */}
        {currentImg?.asset && (
          <div
            className="absolute inset-0 bg-cover bg-center blur-2xl opacity-20 scale-110 pointer-events-none transition-all duration-500"
            style={{ backgroundImage: `url(${urlFor(currentImg).width(200).blur(50).url()})` }}
          />
        )}

        {/* Main Image */}
        {currentImg?.asset && (
          <img
            src={urlFor(currentImg).width(1200).quality(92).format('webp').url()}
            alt={currentImg.alt || currentImg.caption || postTitle}
            className="relative z-10 max-h-full max-w-full object-contain rounded-xl cursor-zoom-in transition-transform duration-300 hover:scale-[1.01]"
            onClick={() => setIsLightboxOpen(true)}
          />
        )}

        {/* Floating Zoom Button */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 hover:scale-105"
          title="Perbesar Foto"
        >
          <span className="material-symbols-outlined text-[20px]">fullscreen</span>
        </button>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Foto Sebelumnya"
              className="absolute left-3 sm:left-4 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center backdrop-blur-md transition-all hover:scale-110"
            >
              <span className="material-symbols-outlined text-[24px]">chevron_left</span>
            </button>
            <button
              onClick={handleNext}
              aria-label="Foto Selanjutnya"
              className="absolute right-3 sm:right-4 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center backdrop-blur-md transition-all hover:scale-110"
            >
              <span className="material-symbols-outlined text-[24px]">chevron_right</span>
            </button>
          </>
        )}

        {/* Caption Overlay */}
        {currentImg?.caption && (
          <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-5 text-white">
            <p className="text-xs sm:text-sm font-medium leading-relaxed drop-shadow-sm">
              {currentImg.caption}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
          {images.map((img, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={img._key || idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  isActive
                    ? 'border-[#188B48] scale-105 shadow-md shadow-[#188B48]/20'
                    : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-300'
                }`}
              >
                {img.asset && (
                  <img
                    src={urlFor(img).width(200).height(130).quality(80).format('webp').url()}
                    alt={img.alt || `Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          {/* Close button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-5 right-5 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
            title="Tutup (Esc)"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>

          {/* Lightbox Main Image */}
          <div className="relative max-w-5xl max-h-[82vh] w-full h-full flex items-center justify-center p-2">
            {currentImg?.asset && (
              <img
                src={urlFor(currentImg).width(1600).quality(95).format('webp').url()}
                alt={currentImg.alt || currentImg.caption || postTitle}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />
            )}
          </div>

          {/* Lightbox Nav Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
                title="Sebelumnya"
              >
                <span className="material-symbols-outlined text-[32px]">chevron_left</span>
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
                title="Selanjutnya"
              >
                <span className="material-symbols-outlined text-[32px]">chevron_right</span>
              </button>
            </>
          )}

          {/* Lightbox Caption */}
          <div className="text-center text-white/90 max-w-xl px-4 mt-3">
            {currentImg?.caption && (
              <p className="text-sm sm:text-base font-medium">{currentImg.caption}</p>
            )}
            <p className="text-xs text-white/50 mt-1">
              Foto {currentIndex + 1} dari {images.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
