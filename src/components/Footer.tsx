import { Mail } from 'lucide-react';

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

interface FooterProps {
  catalogueSlug?: string;
  onAboutClick?: () => void;
}

export default function Footer({ catalogueSlug, onAboutClick }: FooterProps) {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <footer className="bg-[#0D0C0A] text-[#E5DFD5] pt-16 pb-10 px-4 md:px-8 border-t border-[#2C2A27]">
      <div className="max-w-screen-xl mx-auto">

        {/* top grid */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 md:gap-20">

          {/* brand */}
          <div>
            <h3 className="font-serif text-3xl tracking-[0.3em] uppercase mb-5">Suavya</h3>
            <p className="text-sm font-light leading-relaxed text-[#857F76] max-w-sm">
              A curated universe of spaces, objects, and installations, crafted where form, emotion, and intention converge.
              <br /><br />
              Rooted in architecture and interiors, we shape spatial experiences that are as immersive as they are timeless.
            </p>
            <div className="flex gap-5 mt-6">
              <a
                href="https://www.instagram.com/suavyaa?igsh=eXp1NGdlaGNuaHRz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suavya on Instagram"
                className="text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
              >
                <InstaIcon />
              </a>
              <a
                href="mailto:thinksuavya@gmail.com"
                aria-label="Email Suavya"
                className="text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* explore */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-[#E5DFD5]">Explore</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`#${catalogueSlug ?? 'catalogue'}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(catalogueSlug ?? 'catalogue'); }}
                  className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
                >
                  Catalogue
                </a>
              </li>
              <li>
                <a
                  href="#featured"
                  onClick={(e) => { e.preventDefault(); scrollTo('featured'); }}
                  className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
                >
                  Featured Collection
                </a>
              </li>
              <li>
                <button
                  onClick={onAboutClick}
                  className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-[#E5DFD5]">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:thinksuavya@gmail.com" className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200">
                  thinksuavya@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/suavyaa?igsh=eXp1NGdlaGNuaHRz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200"
                >
                  @suavyaa
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* copyright */}
        <div className="mt-12 pt-8 border-t border-[#2C2A27]">
          <p className="text-xs text-[#4A4540] mb-2">
            &copy; 2026 SUAVYA. All Rights Reserved.
          </p>
          <p className="text-xs text-[#4A4540] leading-relaxed">
            All content on this website is the property of SUAVYA and is protected under applicable copyright laws. Any unauthorised use, reproduction, or distribution is prohibited without prior written permission.
          </p>
        </div>

      </div>
    </footer>
  );
}
