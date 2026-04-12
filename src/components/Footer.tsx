import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#FAFAF8] py-16 px-6">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl tracking-[0.3em] uppercase mb-4">Gallery</h3>
          <p className="text-sm font-light leading-relaxed text-[#A89F93]">
            A curated gallery of exceptional design objects, furniture, and fine art.
          </p>
          <p className="text-sm font-light text-[#A89F93] mt-2">Open by appointment only.</p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-[#A89F93] hover:text-[#FAFAF8] transition-colors duration-200">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" className="text-[#A89F93] hover:text-[#FAFAF8] transition-colors duration-200">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase mb-5 text-[#FAFAF8]">Explore</h4>
          <ul className="space-y-3">
            {['Shop All', 'New Arrivals', 'Designers', 'Collections', 'Trade Program'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm font-light text-[#A89F93] hover:text-[#FAFAF8] transition-colors duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase mb-5 text-[#FAFAF8]">Information</h4>
          <ul className="space-y-3">
            {['About Us', 'Contact', 'Shipping & Returns', 'Privacy Policy', 'Terms of Service'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm font-light text-[#A89F93] hover:text-[#FAFAF8] transition-colors duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto mt-12 pt-8 border-t border-[#2E2E2E] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-[#6B6560] tracking-wide">
          &copy; {new Date().getFullYear()} Gallery. All rights reserved.
        </p>
        <p className="text-xs text-[#6B6560]">New York, NY</p>
      </div>
    </footer>
  );
}
