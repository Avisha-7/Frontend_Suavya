import { useState, useEffect, useRef } from "react";
import { Menu, X, LayoutGrid } from "lucide-react";
import logo from "@/assets/LOGO.png";

const navLinks = [
  { label: "Home",      href: "#home"      },
  { label: "Shop",      href: "#seating"   },
  { label: "Designers", href: "#designers" },
  { label: "About",     href: "#about"     },
  { label: "Press",     href: "#press"     },
  { label: "Interiors", href: "#interiors" },
];

const categoryLinks = [
  { label: "Statement Seating", href: "#seating"  },
  { label: "Designer Works",    href: "#featured" },
  { label: "Luxury Lighting",   href: "#lighting" },
];

const Header = () => {
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [scrolled,     setScrolled]     = useState(false);
  const [active,       setActive]       = useState("home");
  const categoryRef                     = useRef<HTMLDivElement>(null);

  /* ── scroll shadow ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── active section ── */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const map = new Map<Element, string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = map.get(entry.target);
            if (id) setActive(id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) { map.set(el, id); observer.observe(el); }
    });

    return () => observer.disconnect();
  }, []);

  /* ── close category dropdown on outside click ── */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ── close on Escape ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCategoryOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ── smooth scroll ── */
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setCategoryOpen(false);
    const id = href.slice(1);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm shadow-[0_1px_0_0_hsl(var(--border))]"
          : "bg-background"
      }`}
    >
      {/* ── top bar ── */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4">

        {/* left: mobile nav toggle */}
        <button
          className="md:hidden text-foreground hover:opacity-60 transition-opacity w-8"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* centre: logo + wordmark — both centred under each other */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="flex flex-col items-center hover:opacity-75 transition-opacity flex-1 md:flex-none"
        >
          <img src={logo} alt="Suavya" className="h-12 md:h-14 w-auto" />
          <span className="font-display text-xs tracking-luxury uppercase mt-1">Suavya</span>
        </a>

        {/* right: category burger */}
        <div className="relative w-8 flex justify-end" ref={categoryRef}>
          <button
            onClick={() => setCategoryOpen((v) => !v)}
            aria-label="Browse categories"
            aria-expanded={categoryOpen}
            className="text-foreground hover:opacity-60 transition-opacity"
          >
            {categoryOpen
              ? <X className="w-5 h-5" />
              : <LayoutGrid className="w-5 h-5" />
            }
          </button>

          {/* dropdown */}
          <div
            className={`absolute right-0 top-[calc(100%+0.75rem)] w-56 bg-background border border-border shadow-md transition-all duration-200 origin-top-right ${
              categoryOpen
                ? "opacity-100 scale-100 pointer-events-auto"
                : "opacity-0 scale-95 pointer-events-none"
            }`}
          >
            <p className="px-5 pt-4 pb-2 font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              Browse
            </p>
            {categoryLinks.map(({ label, href }, i) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className={`block px-5 py-3.5 font-body text-xs tracking-luxury uppercase text-foreground hover:bg-secondary transition-colors duration-150 ${
                  i < categoryLinks.length - 1 ? "border-b border-border/40" : "pb-4"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── desktop nav ── */}
      <nav className="hidden md:flex justify-center gap-10 pb-4" aria-label="Main navigation">
        {navLinks.map(({ label, href }) => {
          const id = href.slice(1);
          const isActive = active === id;
          return (
            <a
              key={label}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className={`relative font-body text-xs tracking-luxury uppercase pb-1 group transition-opacity duration-200 ${
                isActive ? "opacity-100" : "opacity-45 hover:opacity-100"
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-px bg-foreground transition-all duration-300 ease-out ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* ── mobile nav drawer ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-96 border-t border-border" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-0 py-2" aria-label="Mobile navigation">
          {navLinks.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className={`w-full text-center font-body text-xs tracking-luxury uppercase py-4 border-b border-border/50 last:border-0 transition-all duration-200 ${
                  isActive ? "text-foreground" : "text-foreground opacity-50 hover:opacity-100"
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
