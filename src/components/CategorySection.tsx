import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowLeft } from 'lucide-react';
import type { Category, Product } from '../types';
import ProductModal from './ProductModal';

/* ── single product card ── */
function ProductCard({
  product,
  onOpen,
  imagePosition = 'center',
}: {
  product: Product;
  onOpen: () => void;
  imagePosition?: 'center' | 'top';
}) {
  const [hovered, setHovered] = useState(false);

  const primaryImg   = product.images?.find((img) => img.is_primary) ?? product.images?.[0];
  const secondaryImg = product.images?.find((img) => !img.is_primary) ?? product.images?.[1];

  const imgPos = imagePosition === 'top' ? 'object-top' : 'object-center';

  return (
    <button
      className="group block w-full text-left overflow-hidden bg-[#1C1B18] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      aria-label={`View ${product.name}`}
    >
      <div className="relative aspect-square overflow-hidden">
        {primaryImg && (
          <img
            src={primaryImg.url}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover ${imgPos} transition-all duration-700 ${
              hovered && secondaryImg
                ? 'opacity-0 scale-105'
                : 'opacity-100 scale-100 group-hover:scale-105'
            }`}
          />
        )}
        {secondaryImg && (
          <img
            src={secondaryImg.url}
            alt={`${product.name} alternate`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover ${imgPos} transition-all duration-700 ${
              hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        )}
        <div
          className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute bottom-4 left-0 right-0 flex justify-center transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-[10px] tracking-[0.25em] uppercase bg-[#0D0C0A]/90 text-[#E5DFD5] px-3 py-1">
            View details
          </span>
        </div>
      </div>
      <div className="px-4 py-3">
        <h3 className="text-lg font-light text-[#E5DFD5] tracking-wide">{product.name}</h3>
      </div>
    </button>
  );
}

/* ── full-screen "View All" modal for a category ── */
function CategoryAllModal({
  category,
  onClose,
  onSelectProduct,
  imagePosition,
}: {
  category: Category;
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
  imagePosition?: 'center' | 'top';
}) {
  const [visible, setVisible] = useState(false);
  const products = category.products ?? [];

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
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return createPortal(
    <div
      className={`fixed inset-0 z-[300] bg-[#0D0C0A] overflow-y-auto transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* sticky header */}
      <div className="sticky top-0 z-10 bg-[#0D0C0A]/95 backdrop-blur-sm border-b border-[#2C2A27]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between gap-4">
          <div>
            <button
              onClick={handleClose}
              className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8B7355] hover:text-[#E5DFD5] transition-colors mb-3"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Back
            </button>
            <div className="flex items-baseline gap-4">
              <h2 className="font-serif text-2xl md:text-3xl text-[#E5DFD5]">{category.name}</h2>
              <span className="text-xs text-[#8B7355] font-light self-end pb-0.5">
                {products.length} {products.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="shrink-0 w-9 h-9 flex items-center justify-center text-[#E5DFD5] hover:bg-[#1C1B18] rounded-full transition-colors"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* grid */}
      <div
        className={`max-w-screen-xl mx-auto px-6 md:px-12 py-10 transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-3'
        }`}
      >
        {products.length === 0 ? (
          <p className="py-32 text-center text-xs tracking-[0.2em] uppercase text-[#8B7355]">
            No pieces available
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                imagePosition={imagePosition}
                onOpen={() => { handleClose(); setTimeout(() => onSelectProduct(product), 310); }}
              />
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ── category block ── */
export default function CategorySection({ category }: { category: Category }) {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [showAll, setShowAll]             = useState(false);

  const products  = category.products ?? [];
  const preview   = products.slice(0, 4);
  const hasMore   = products.length > 4;

  // Crop from top for lights so the fixture is visible
  const isLights = category.name.toLowerCase().includes('light') ||
                   category.slug?.toLowerCase().includes('light');
  const imagePosition: 'center' | 'top' = isLights ? 'top' : 'center';

  return (
    <>
      <section className="py-6 px-4 md:px-8 bg-[#0D0C0A]">
        <div className="max-w-screen-xl mx-auto">

          {/* header — matches TileGrid style */}
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355] mb-2 font-light">
                Catalogue
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#E5DFD5]">
                {category.name}
              </h2>
            </div>
            {hasMore && (
              <button
                onClick={() => setShowAll(true)}
                className="text-xs tracking-[0.2em] uppercase text-[#E5DFD5] border-b border-[#E5DFD5] pb-0.5 hover:text-[#8B7355] hover:border-[#8B7355] transition-colors duration-200 shrink-0 ml-4"
              >
                View All
              </button>
            )}
          </div>

          {/* one-row preview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {preview.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                imagePosition={imagePosition}
                onOpen={() => setActiveProduct(product)}
              />
            ))}
          </div>

          {/* mobile View All */}
          {hasMore && (
            <div className="mt-5 text-center md:hidden">
              <button
                onClick={() => setShowAll(true)}
                className="text-xs tracking-[0.2em] uppercase text-[#E5DFD5] border-b border-[#E5DFD5] pb-0.5 hover:text-[#8B7355] hover:border-[#8B7355] transition-colors duration-200"
              >
                View All
              </button>
            </div>
          )}
        </div>
      </section>

      {showAll && (
        <CategoryAllModal
          category={category}
          onClose={() => setShowAll(false)}
          onSelectProduct={(p) => { setShowAll(false); setActiveProduct(p); }}
          imagePosition={imagePosition}
        />
      )}

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}
    </>
  );
}
