import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const images    = product.images ?? [];
  const [idx, setIdx]         = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 280);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     handleClose();
      if (e.key === 'ArrowLeft')  setIdx((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose, images.length]);

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return createPortal(
    <div
      className={`fixed inset-0 z-[500] flex items-center justify-center p-4 md:p-8 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div
        className={`relative w-full max-w-2xl bg-[#0D0C0A] shadow-2xl flex flex-col transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-6'
        }`}
        style={{ maxHeight: '92vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* close */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center bg-[#0D0C0A]/80 hover:bg-[#1C1B18] text-[#E5DFD5] transition-colors rounded-full"
        >
          <X size={15} strokeWidth={1.5} />
        </button>

        {/* TOP — image gallery */}
        <div className="relative flex-shrink-0 bg-[#1C1B18] overflow-hidden flex items-center justify-center" style={{ minHeight: '220px', maxHeight: '58vh' }}>
          {images.length > 0 ? (
            <>
              {images.map((img, i) => (
                <img
                  key={img.id}
                  src={img.url}
                  alt={`${product.name} view ${i + 1}`}
                  className={`w-full object-contain transition-opacity duration-500 ${
                    i === idx ? 'opacity-100' : 'opacity-0 absolute inset-0 h-full'
                  }`}
                  style={{ maxHeight: '58vh' }}
                />
              ))}

              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-[#0D0C0A]/75 hover:bg-[#0D0C0A] text-[#E5DFD5] transition-colors"
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-[#0D0C0A]/75 hover:bg-[#0D0C0A] text-[#E5DFD5] transition-colors"
                  >
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>

                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        aria-label={`Image ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          i === idx ? 'w-5 bg-[#E5DFD5]' : 'w-1.5 bg-[#E5DFD5]/35 hover:bg-[#E5DFD5]/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#8B7355]">No image available</p>
            </div>
          )}
        </div>

        {/* BOTTOM — product info (scrollable) */}
        <div className="flex-1 overflow-y-auto min-h-0 px-6 py-6 md:px-8 md:py-7">
          {images.length > 1 && (
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] mb-4">
              {idx + 1} / {images.length}
            </p>
          )}

          <h2 className="font-serif text-2xl md:text-3xl text-[#E5DFD5] leading-tight mb-4">
            {product.name}
          </h2>

          {product.description && (
            <p className="text-sm font-light text-[#857F76] leading-relaxed mb-6">
              {product.description}
            </p>
          )}

          {product.dimensions && (
            <div className="border-t border-[#2C2A27] pt-5 mb-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] mb-2">Dimensions</p>
              <p className="text-sm font-light text-[#E5DFD5] tracking-wide">{product.dimensions}</p>
            </div>
          )}

          <a
            href="mailto:thinksuavya@gmail.com"
            className="inline-block text-xs tracking-[0.2em] uppercase px-6 py-3 bg-[#E5DFD5] text-[#0D0C0A] hover:bg-[#8B7355] hover:text-[#E5DFD5] transition-colors duration-300"
          >
            Enquire
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
