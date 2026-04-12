import { Mail } from 'lucide-react';

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#0D0C0A] text-[#E5DFD5] py-16 px-6 md:px-12 border-t border-[#2C2A27]">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* brand */}
        <div>
          <h3 className="font-serif text-2xl tracking-[0.3em] uppercase mb-4">Suavya</h3>
          <p className="text-sm font-light leading-relaxed text-[#857F76]">
            A curated collection of exceptional furniture and design objects, crafted for those who appreciate beauty and intention.
          </p>
          <div className="flex gap-4 mt-6">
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
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* explore */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase mb-5 text-[#E5DFD5]">Explore</h4>
          <ul className="space-y-3">
            {['Catalogue', 'Designer Works', 'Featured Collection', 'About'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm font-light text-[#857F76] hover:text-[#E5DFD5] transition-colors duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* contact */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase mb-5 text-[#E5DFD5]">Contact</h4>
          <ul className="space-y-3">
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

      <div className="max-w-screen-xl mx-auto mt-12 pt-8 border-t border-[#2C2A27] space-y-3">
        <p className="text-xs text-[#4A4540] tracking-wide">
          &copy; 2026 SUAVYA. All Rights Reserved.
        </p>
        <p className="text-xs text-[#4A4540] leading-relaxed max-w-2xl">
          All content on this website is the property of SUAVYA and is protected under applicable
          copyright laws. Any unauthorised use, reproduction, or distribution is prohibited without
          prior written permission.
        </p>
      </div>
    </footer>
  );
}
