import { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import logo from '@/assets/LOGO.png';

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

interface CategoryLink { label: string; slug: string; }
interface HeaderProps {
  categories?: CategoryLink[];
  catalogueSlug?: string;
  onAboutClick?: () => void;
}

const Header = ({ categories = [], catalogueSlug, onAboutClick }: HeaderProps) => {
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [scrolled,     setScrolled]     = useState(false);
  const [active,       setActive]       = useState('home');
  const categoryRef                     = useRef<HTMLDivElement>(null);

  const catalogueHref = catalogueSlug ? `#${catalogueSlug}` : '#catalogue';

  const navLinks = [
    { label: 'Home',      href: '#home',       action: 'scroll' },
    { label: 'Catalogue', href: catalogueHref, action: 'scroll' },
    { label: 'About',     href: '#',           action: 'about'  },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const scrollIds = ['home', catalogueSlug ?? ''].filter(Boolean);
    const map = new Map<Element, string>();
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { const id = map.get(e.target); if (id) setActive(id); } }),
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    scrollIds.forEach((id) => { const el = document.getElementById(id); if (el) { map.set(el, id); observer.observe(el); } });
    return () => observer.disconnect();
  }, [catalogueSlug]);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) setCategoryOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') { setCategoryOpen(false); setMobileOpen(false); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, action: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setCategoryOpen(false);

    if (action === 'about') {
      onAboutClick?.();
      return;
    }

    const id = href.slice(1);
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isNavActive = (href: string, action: string) => {
    if (action === 'about') return false;
    const id = href.slice(1);
    return active === id || (action === 'scroll' && catalogueSlug && id === catalogueSlug && active === catalogueSlug);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-sm shadow-[0_1px_0_0_hsl(var(--border))]'
          : 'bg-background'
      }`}
    >
      {/* ── single unified bar ── */}
      <div className="flex items-center px-6 md:px-12 py-4 md:py-5 gap-5">

        {/* LEFT — mobile hamburger */}
        <button
          className="md:hidden text-foreground hover:opacity-60 transition-opacity shrink-0"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>

        {/* CENTER-LEFT — logo + wordmark */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, '#home', 'scroll')}
          className="flex items-center gap-3 hover:opacity-75 transition-opacity flex-1 md:flex-none justify-center md:justify-start"
        >
          <img src={logo} alt="Suavya" className="h-12 md:h-14 w-auto" />
          <span className="font-display text-lg md:text-2xl tracking-[0.35em] uppercase">Suavya</span>
        </a>

        {/* CENTER — desktop nav */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-12" aria-label="Main navigation">
          {navLinks.map(({ label, href, action }) => {
            const isActive = isNavActive(href, action);
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href, action)}
                className={`relative text-xs tracking-[0.2em] uppercase pb-1 group transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-45 hover:opacity-100'
                }`}
              >
                {label}
                <span className={`absolute bottom-0 left-0 h-px bg-foreground transition-all duration-300 ease-out ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </a>
            );
          })}
        </nav>

        {/* RIGHT — social icons + category burger */}
        <div className="flex items-center gap-5 shrink-0">
          <a
            href="https://www.instagram.com/suavyaa?igsh=eXp1NGdlaGNuaHRz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Suavya on Instagram"
            className="text-foreground hover:opacity-50 transition-opacity flex items-center"
          >
            <InstaIcon />
          </a>
          <a
            href="mailto:thinksuavya@gmail.com"
            aria-label="Email Suavya"
            className="text-foreground hover:opacity-50 transition-opacity flex items-center"
          >
            <Mail className="w-6 h-6" />
          </a>

          {/* category burger */}
          <div className="relative flex items-center" ref={categoryRef}>
            <button
              onClick={() => setCategoryOpen((v) => !v)}
              aria-label="Browse categories"
              aria-expanded={categoryOpen}
              className="text-foreground hover:opacity-60 transition-opacity flex items-center"
            >
              {categoryOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>

            {/* dropdown */}
            <div
              className={`absolute right-0 top-[calc(100%+0.75rem)] w-64 bg-background border border-border shadow-md transition-all duration-200 origin-top-right ${
                categoryOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <p className="px-5 pt-4 pb-2 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Browse</p>
              {categories.length > 0 ? (
                categories.map(({ label, slug }, i) => {
                  const href = `#${slug}`;
                  return (
                    <a
                      key={slug}
                      href={href}
                      onClick={(e) => handleClick(e, href, 'scroll')}
                      className={`block px-5 py-3.5 text-xs tracking-[0.15em] uppercase text-foreground hover:bg-secondary transition-colors duration-150 ${
                        i < categories.length - 1 ? 'border-b border-border/40' : 'pb-4'
                      }`}
                    >
                      {label}
                    </a>
                  );
                })
              ) : (
                [1, 2, 3].map((i) => (
                  <div key={i} className="px-5 py-3.5 border-b border-border/40 last:border-0">
                    <div className="h-2 w-32 bg-[#2C2A27] animate-pulse rounded" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── mobile nav drawer ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-60 border-t border-border' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col items-center py-2" aria-label="Mobile navigation">
          {navLinks.map(({ label, href, action }) => {
            const isActive = isNavActive(href, action);
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href, action)}
                className={`w-full text-center text-xs tracking-[0.15em] uppercase py-4 border-b border-border/50 last:border-0 transition-all duration-200 ${
                  isActive ? 'text-foreground' : 'text-foreground opacity-50 hover:opacity-100'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
