import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import FeaturedCollection from './components/FeaturedCollection';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import AdminPanel from './components/admin/AdminPanel';
import { useProducts } from './hooks/useProducts';
import { useInstallations } from './hooks/useInstallations';

/* ── Admin password gate ── */
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD as string;
const SESSION_KEY = 'suavya_admin';

function isAdminAuthed() {
  return sessionStorage.getItem(SESSION_KEY) === 'true';
}

function AdminGate({ onAuth, onCancel }: { onAuth: () => void; onCancel: () => void }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState(false);

  const submit = () => {
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      onAuth();
    } else {
      setErr(true);
      setPw('');
    }
  };

  return (
    <div className="fixed inset-0 z-[900] bg-black/80 flex items-center justify-center" onClick={onCancel}>
      <div
        className="bg-[#0D0C0A] border border-[#2C2A27] p-8 w-80"
        onClick={e => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355] mb-6">Admin Access</p>
        <input
          autoFocus
          type="password"
          value={pw}
          placeholder="Password"
          onChange={e => { setPw(e.target.value); setErr(false); }}
          onKeyDown={e => { if (e.key === 'Enter') submit(); if (e.key === 'Escape') onCancel(); }}
          className="w-full bg-[#1C1B18] border border-[#2C2A27] text-sm text-[#E5DFD5] px-3 py-2 outline-none placeholder-[#4A4540] mb-2"
        />
        {err && <p className="text-xs text-red-400 mb-2">Incorrect password</p>}
        <button
          onClick={submit}
          className="w-full text-xs tracking-[0.2em] uppercase bg-[#8B7355] hover:bg-[#a08660] text-white py-2 transition-colors"
        >
          Enter
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const { categories, loading: productsLoading } = useProducts();
  const { installations, loading: installationsLoading } = useInstallations();
  const [showAbout, setShowAbout] = useState(false);
  const [adminState, setAdminState] = useState<'closed' | 'gate' | 'open'>('closed');

  const loading = productsLoading || installationsLoading;

  const categoryLinks = categories.map((cat) => ({ label: cat.name, slug: cat.slug }));
  const catalogueSlug = categories[0]?.slug;

  /* ── Keyboard shortcut: Ctrl+Shift+A ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        if (isAdminAuthed()) {
          setAdminState('open');
        } else {
          setAdminState('gate');
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
            <div className="h-10 md:h-16 bg-[#0D0C0A]" />

            {categories.map((cat) => (
              <div key={cat.id} id={cat.slug} className="scroll-mt-20">
                <CategorySection category={cat} />
              </div>
            ))}

            <FeaturedCollection installations={installations} />
          </>
        )}
      </main>

      <Footer />

      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}

      {adminState === 'gate' && (
        <AdminGate
          onAuth={() => setAdminState('open')}
          onCancel={() => setAdminState('closed')}
        />
      )}

      {adminState === 'open' && (
        <AdminPanel onClose={() => setAdminState('closed')} />
      )}
    </div>
  );
}
