import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TileGrid from './components/TileGrid';
import CategorySection from './components/CategorySection';
import DesignersSection from './components/DesignersSection';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import { useContent } from './hooks/useContent';
import { useProducts } from './hooks/useProducts';
import type { Section } from './types';

export default function App() {
  const { sections, loading: sectionsLoading } = useContent();
  const { categories, loading: productsLoading } = useProducts();
  const [showAbout, setShowAbout] = useState(false);

  const loading = sectionsLoading || productsLoading;

  const categoryLinks = categories.map((cat) => ({ label: cat.name, slug: cat.slug }));
  const catalogueSlug = categories[0]?.slug;

  const tileGridSections: Section[] = sections.filter(
    (s) => s.type === 'tile_grid' && !s.title?.toLowerCase().includes('lighting')
  );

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
            {/* ── Product catalogue (new DB) ── */}
            {categories.map((cat) => (
              <div key={cat.id} id={cat.slug} className="scroll-mt-20">
                <CategorySection category={cat} />
              </div>
            ))}

            {/* ── Featured / curated tile_grid sections (old DB) ── */}
            {tileGridSections.map((section) => (
              <TileGrid key={section.id} section={section} />
            ))}

            {/* ── Designers story ── */}
            <DesignersSection />
          </>
        )}
      </main>

      <Footer />

      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}
    </div>
  );
}
