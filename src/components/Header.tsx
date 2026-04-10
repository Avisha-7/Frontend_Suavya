import { useState } from "react";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";

const navLinks = ["Home", "Shop", "Designers", "About", "Press", "Interiors"];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-background">
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <div className="md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <h1 className="font-display text-2xl md:text-3xl tracking-luxury uppercase text-center flex-1 md:flex-none">
          SUAVYA
        </h1>

        <div className="flex items-center gap-5 text-foreground">
          <button aria-label="Account" className="hidden md:block">
            <span className="font-body text-xs tracking-luxury uppercase hover:opacity-60 transition-opacity">Account</span>
          </button>
          <button aria-label="Search" className="hidden md:block">
            <span className="font-body text-xs tracking-luxury uppercase hover:opacity-60 transition-opacity">Search</span>
          </button>
          <button aria-label="Cart" className="flex items-center gap-1">
            <span className="font-body text-xs tracking-luxury uppercase hover:opacity-60 transition-opacity">Cart (0)</span>
          </button>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex justify-center gap-10 pb-5">
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="font-body text-xs tracking-luxury uppercase text-foreground hover:opacity-60 transition-opacity"
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden flex flex-col items-center gap-5 py-6 border-t border-border">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="font-body text-xs tracking-luxury uppercase text-foreground hover:opacity-60 transition-opacity"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
