import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Installation, InstallationImage } from '../hooks/useInstallations';

/* ── full image lightbox inside the gallery ── */
function Lightbox({
  images,
  startIdx,
  onClose,
}: {
  images: InstallationImage[];
  startIdx: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIdx);

  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     onClose();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  return createPortal(
    <div
      className="fixed inset-0 z-[600] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-[#E5DFD5] hover:opacity-60 transition-opacity"
      >
        <X size={22} strokeWidth={1.5} />
      </button>

      <img
        src={images[idx].url}
        alt={`Image ${idx + 1}`}
        className="max-w-[90vw] max-h-[90vh] object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#E5DFD5] hover:opacity-60 transition-opacity"
          >
            <ChevronLeft size={28} strokeWidth={1.5} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-14 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#E5DFD5] hover:opacity-60 transition-opacity"
          >
            <ChevronRight size={28} strokeWidth={1.5} />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-[#8B7355]">
            {idx + 1} / {images.length}
          </p>
        </>
      )}
    </div>,
    document.body
  );
}

/* ── gallery overlay for one installation ── */
function InstallationGallery({
  installation,
  onClose,
}: {
  installation: Installation;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 280);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && lightboxIdx === null) handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const galleryImages = installation.images;

  return createPortal(
    <>
      <div
        className={`fixed inset-0 z-[400] bg-[#0D0C0A] overflow-y-auto transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* sticky header */}
        <div className="sticky top-0 z-10 bg-[#0D0C0A]/95 backdrop-blur-sm border-b border-[#2C2A27] px-4 md:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] mb-1">
              {installation.name_1} · {installation.location}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#E5DFD5]">{installation.name}</h2>
            {installation.description && (
              <p className="text-sm font-light text-[#857F76] mt-2 max-w-xl leading-relaxed">
                {installation.description}
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="shrink-0 w-9 h-9 flex items-center justify-center text-[#E5DFD5] hover:opacity-60 transition-opacity mt-1"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* image grid */}
        <div
          className={`px-4 md:px-8 py-8 transition-transform duration-300 ${
            visible ? 'translate-y-0' : 'translate-y-3'
          }`}
        >
          {galleryImages.length === 0 ? (
            <p className="py-32 text-center text-xs tracking-[0.2em] uppercase text-[#8B7355]">
              No images available
            </p>
          ) : (
            <div className="columns-2 md:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
              {galleryImages.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setLightboxIdx(i)}
                  className="block w-full overflow-hidden group break-inside-avoid"
                >
                  <img
                    src={img.url}
                    alt={`${installation.name} — ${i + 1}`}
                    className="w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-90"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={galleryImages}
          startIdx={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </>,
    document.body
  );
}

/* ── installation card ── */
function InstallationCard({
  installation,
  onClick,
}: {
  installation: Installation;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const thumb = installation.thumbnail;

  return (
    <button
      className="group block w-full text-left overflow-hidden bg-[#1C1B18] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      aria-label={`View ${installation.name}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {thumb ? (
          <img
            src={thumb.url}
            alt={installation.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? 'scale-105 opacity-90' : 'scale-100 opacity-100'
            }`}
          />
        ) : (
          <div className="absolute inset-0 bg-[#2C2A27]" />
        )}
        <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute bottom-4 left-0 right-0 flex justify-center transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-[10px] tracking-[0.25em] uppercase bg-[#0D0C0A]/90 text-[#E5DFD5] px-4 py-1.5">
            View Gallery
          </span>
        </div>
      </div>
      <div className="px-4 py-4">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355] mb-1">
          {installation.name_1} · {installation.location}
        </p>
        <h3 className="text-lg font-light text-[#E5DFD5] tracking-wide">{installation.name}</h3>
      </div>
    </button>
  );
}

/* ── main section ── */
export default function FeaturedCollection({
  installations,
}: {
  installations: Installation[];
}) {
  const [active, setActive] = useState<Installation | null>(null);

  if (installations.length === 0) return null;

  return (
    <>
      <section className="py-10 px-4 md:px-8 bg-[#0D0C0A]">
        <div className="max-w-screen-xl mx-auto">

          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355] mb-2 font-light">
                {installations.map((i) => i.name_1).join(' · ')}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#E5DFD5]">
                Featured Collection
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {installations.map((inst) => (
              <InstallationCard
                key={inst.id}
                installation={inst}
                onClick={() => setActive(inst)}
              />
            ))}
          </div>

        </div>
      </section>

      {active && (
        <InstallationGallery
          installation={active}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}
