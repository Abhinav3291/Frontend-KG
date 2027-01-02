import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EVENT_GALLERY } from '../lib/assets';
import { contact } from '../lib/content';

export default function GalleryPage() {
  const [activeFolder, setActiveFolder] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const swipeStartX = useRef<number | null>(null);

  useEffect(() => {
    document.title = `Gallery | ${contact.companyName}`;
  }, []);

  const photos = useMemo(() => {
    const folders =
      activeFolder === 'All'
        ? EVENT_GALLERY
        : EVENT_GALLERY.filter((g) => g.folder === activeFolder);
    return folders.flatMap((g) =>
      g.photos.map((p) => ({ ...p, folder: g.folder }))
    );
  }, [activeFolder]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, photos.length]);

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-4 pb-4 pt-4 text-center sm:px-6 md:pb-5 md:pt-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
            Event <span className="text-brand">Gallery</span>
          </h1>
          <p className="mt-1 truncate text-sm text-slate-600 md:text-base">
            Campus sessions, certificate ceremonies, and community events across Punjab.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveFolder('All');
              setLightboxIdx(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              activeFolder === 'All'
                ? 'bg-brand text-white shadow-sm'
                : 'border border-brand/15 bg-white text-ink hover:border-brand hover:text-brand'
            }`}
          >
            All
          </button>
          {EVENT_GALLERY.map((g) => (
            <button
              key={g.folder}
              type="button"
              onClick={() => {
                setActiveFolder(g.folder);
                setLightboxIdx(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeFolder === g.folder
                  ? 'bg-brand text-white shadow-sm'
                  : 'border border-brand/15 bg-white text-ink hover:border-brand hover:text-brand'
              }`}
            >
              {g.folder}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="mt-6 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {photos.map((photo, idx) => (
            <button
              key={`${photo.folder}-${photo.name}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group block w-full break-inside-avoid overflow-hidden rounded-[20px] border border-brand/15 bg-soft shadow-sm transition-shadow hover:shadow-lg"
            >
              <img
                src={photo.optimizedSrc}
                alt={`${photo.folder} — ${photo.name}`}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          onClick={() => setLightboxIdx(null)}
          onTouchStart={(e) => {
            swipeStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (swipeStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - swipeStartX.current;
            swipeStartX.current = null;
            if (dx < -50) {
              setLightboxIdx((lightboxIdx + 1) % photos.length);
            } else if (dx > 50) {
              setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-brand"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-brand sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-4xl overflow-hidden rounded-[20px] bg-white p-2 shadow-2xl"
          >
            <img
              src={activePhoto.optimizedSrc}
              alt={`${activePhoto.folder} — ${activePhoto.name}`}
              className="max-h-[78vh] w-auto rounded-2xl object-contain"
            />
            <div className="px-3 py-2 text-center text-xs font-semibold text-ink">
              {activePhoto.folder} · {activePhoto.name}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-brand sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
