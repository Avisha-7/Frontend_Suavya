import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowLeft } from 'lucide-react';
import type { Section, Tile } from '@/types';

/* ─────────────────────────────────────────────
   Tile card (shared by grid and modal)
───────────────────────────────────────────── */
function TileCard({ tile }: { tile: Tile }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={tile.link_url || '#'}
      className="group block overflow-hidden bg-[#F2EDE8]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={tile.image_url}
          alt={tile.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
            hovered && tile.hover_image_url
              ? 'opacity-0 scale-105'
              : 'opacity-100 scale-100 group-hover:scale-105'
          }`}
        />
        {tile.hover_image_url && (
          <img
            src={tile.hover_image_url}
            alt={tile.title}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        )}
        <div
          className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <div className="px-4 py-4">
        <p className="text-xs font-light text-[#8B7355] tracking-[0.1em] uppercase mb-1">
          {tile.subtitle}
        </p>
        <h3 className="text-sm font-light text-[#1A1A1A] tracking-wide">{tile.title}</h3>
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   Full-screen "View All" overlay
───────────────────────────────────────────── */
function AllProductsModal({
  section,
  onClose,
}: {
  section: Section;
  onClose: () => void;
}) {
  const tiles = section.tiles ?? [];
  const [visible, setVisible] = useState(false);

  /* fade-in on mount */
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /* lock body scroll */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  /* Escape key */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* animate out, then unmount */
  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 280);
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[300] bg-[#FAFAF8] overflow-y-auto transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* ── sticky header ── */}
      <div className="sticky top-0 z-10 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between gap-4">
          {/* back + title */}
          <div>
            <button
              onClick={handleClose}
              className="flex items-center gap-2 font-body text-xs tracking-[0.2em] uppercase text-[#8B7355] hover:text-[#1A1A1A] transition-colors duration-200 mb-3"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Back
            </button>

            <div className="flex items-baseline gap-4">
              <div>
                {section.label && (
                  <p className="font-body text-xs tracking-[0.3em] uppercase text-[#8B7355] mb-1 font-light">
                    {section.label}
                  </p>
                )}
                {section.title && (
                  <h2 className="font-serif text-2xl md:text-3xl text-[#1A1A1A]">
                    {section.title}
                  </h2>
                )}
              </div>
              <span className="font-body text-xs text-[#8B7355] font-light self-end pb-0.5">
                {tiles.length} {tiles.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </div>

          {/* close */}
          <button
            onClick={handleClose}
            aria-label="Close"
            className="shrink-0 w-9 h-9 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F2EDE8] rounded-full transition-colors duration-200"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* ── tile grid ── */}
      <div
        className={`max-w-screen-xl mx-auto px-6 md:px-12 py-10 transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-3'
        }`}
      >
        {tiles.length === 0 ? (
          <div className="py-32 text-center">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#8B7355]">
              No pieces available
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {tiles.map((tile) => (
              <TileCard key={tile.id} tile={tile} />
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ─────────────────────────────────────────────
   TileGrid section
───────────────────────────────────────────── */
interface Props {
  section: Section;
}

export default function TileGrid({ section }: Props) {
  const [showAll, setShowAll] = useState(false);
  const tiles        = section.tiles ?? [];
  const displayTiles = tiles.slice(0, 4);

  return (
    <>
      <section className="py-16 px-6 bg-[#FAFAF8]">
        <div className="max-w-screen-xl mx-auto">
          {/* header row */}
          <div className="mb-10 flex items-end justify-between">
            <div>
              {section.label && (
                <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355] mb-2 font-light">
                  {section.label}
                </p>
              )}
              {section.title && (
                <h2 className="font-serif text-3xl md:text-4xl text-[#1A1A1A]">
                  {section.title}
                </h2>
              )}
            </div>

            {/* only show when there are more than 4 tiles */}
            {tiles.length > 0 && (
              <button
                onClick={() => setShowAll(true)}
                className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 hover:text-[#8B7355] hover:border-[#8B7355] transition-colors duration-200"
              >
                View All
              </button>
            )}
          </div>

          {/* preview grid */}
          {displayTiles.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {displayTiles.map((tile) => (
                <TileCard key={tile.id} tile={tile} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-[#F2EDE8] animate-pulse" />
              ))}
            </div>
          )}

          {/* mobile "View All" below the grid */}
          {tiles.length > 0 && (
            <div className="mt-8 text-center md:hidden">
              <button
                onClick={() => setShowAll(true)}
                className="font-body text-xs tracking-[0.2em] uppercase text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 hover:text-[#8B7355] hover:border-[#8B7355] transition-colors duration-200"
              >
                View All
              </button>
            </div>
          )}
        </div>
      </section>

      {showAll && (
        <AllProductsModal section={section} onClose={() => setShowAll(false)} />
      )}
    </>
  );
}
