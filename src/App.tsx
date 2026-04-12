import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TileGrid from './components/TileGrid';
import CategorySection from './components/CategorySection';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import { useContent } from './hooks/useContent';
import { useProducts } from './hooks/useProducts';
import type { Section } from './types';

// Desired display order for product categories
const CATEGORY_ORDER = ['sofa', 'dining', 'centre', 'side', 'console', 'mirror', 'light', 'experimental'];

function categoryRank(name: string) {
  const lower = name.toLowerCase();
  const idx = CATEGORY_ORDER.findIndex((k) => lower.includes(k));
  return idx === -1 ? 999 : idx;
}

export default function App() {
  const { sections, loading: sectionsLoading } = useContent();
  const { categories, loading: productsLoading } = useProducts();
  const [showAbout, setShowAbout] = useState(false);

  const loading = sectionsLoading || productsLoading;

  // Sort categories by predefined order
  const sortedCategories = [...categories].sort(
    (a, b) => categoryRank(a.name) - categoryRank(b.name)
  );

  const categoryLinks = sortedCategories.map((cat) => ({ label: cat.name, slug: cat.slug }));
  const catalogueSlug = sortedCategories[0]?.slug;

  // tile_grid sections: exclude Lighting, rename Chair & Lounge → Featured Collection,
  // then sort so Designer Works comes before Featured Collection
  const tileGridSections: Section[] = sections
    .filter((s) => s.type === 'tile_grid' && !s.title?.toLowerCase().includes('lighting'))
    .map((s) =>
      s.title === 'Chair & Lounge'
        ? { ...s, title: 'Featured Collection', label: 'IDAC · ACETech' }
        : s
    )
    .sort((a, b) => {
      // Designer Works first, Featured Collection second
      const aIsDesigner = a.title?.toLowerCase().includes('designer');
      const bIsDesigner = b.title?.toLowerCase().includes('designer');
      if (aIsDesigner && !bIsDesigner) return -1;
      if (!aIsDesigner && bIsDesigner) return 1;
      return 0;
    });

  return (
    <div className="bg-background">
      <Header
        categories={categoryLinks}
        catalogueSlug={catalogueSlug}
        onAboutClick={() => setShowAbout(true)}
      />

      <div id="home">
        <HeroSection />
      </div>

      <main>
        {loading && (
          <div className="py-24 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-[#8B7355] rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        )}

        {!loading && (
          <>
            {/* ── Product catalogue ── */}
            {sortedCategories.map((cat) => (
              <div key={cat.id} id={cat.slug} className="scroll-mt-20">
                <CategorySection category={cat} />
              </div>
            ))}

            {/* ── Designer Works, then Featured Collection ── */}
            {tileGridSections.map((section) => (
              <TileGrid key={section.id} section={section} />
            ))}
          </>
        )}
      </main>

      <Footer />

      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}
    </div>
  );
}
