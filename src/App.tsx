import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import FeaturedCollection from './components/FeaturedCollection';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import { useProducts } from './hooks/useProducts';
import { useInstallations } from './hooks/useInstallations';

export default function App() {
  const { categories, loading: productsLoading } = useProducts();
  const { installations, loading: installationsLoading } = useInstallations();
  const [showAbout, setShowAbout] = useState(false);

  const loading = productsLoading || installationsLoading;

  const categoryLinks = categories.map((cat) => ({ label: cat.name, slug: cat.slug }));
  const catalogueSlug = categories[0]?.slug;

  return (
    <div className="bg-[#0D0C0A]">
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
            {/* ── spacer between hero and catalogue ── */}
            <div className="h-10 md:h-16 bg-[#0D0C0A]" />

            {/* ── Product catalogue ── */}
            {categories.map((cat) => (
              <div key={cat.id} id={cat.slug} className="scroll-mt-20">
                <CategorySection category={cat} />
              </div>
            ))}

            {/* ── Featured Collection (from installations table) ── */}
            <FeaturedCollection installations={installations} />
          </>
        )}
      </main>

      <Footer />

      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}
    </div>
  );
}
