import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export default function AboutPage({ onClose }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return createPortal(
    <div
      className={`fixed inset-0 z-[200] bg-[#0D0C0A] overflow-y-auto transition-all duration-300 ease-out ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
    >
      {/* header bar */}
      <div className="sticky top-0 z-10 bg-[#0D0C0A]/95 backdrop-blur-sm border-b border-[#2C2A27] px-6 md:px-12 py-4 flex items-center justify-between">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355]">About</p>
        <button
          onClick={handleClose}
          aria-label="Close"
          className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8B7355] hover:text-[#E5DFD5] transition-colors"
        >
          <X size={15} strokeWidth={1.5} />
          Close
        </button>
      </div>

      {/* content */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* text — left */}
          <div className="order-2 lg:order-1">
            <p className="text-xs tracking-[0.35em] uppercase text-[#8B7355] mb-6 font-light">
              Designer
            </p>

            <h2 className="font-serif text-5xl md:text-6xl text-[#E5DFD5] leading-tight mb-2">
              Bhavya
            </h2>
            <h2 className="font-serif text-5xl md:text-6xl text-[#E5DFD5] leading-tight mb-8">
              &amp; Surochis
            </h2>

            <p className="text-sm tracking-[0.12em] text-[#8B7355] uppercase mb-8 font-light">
              A Vision Rooted in the Future
            </p>

            <div className="space-y-5 text-sm md:text-base font-light text-[#857F76] leading-relaxed max-w-lg">
              <p>
                Together, Bhavya and Surochis share a vision that goes beyond the present.
                Their work embodies a perfect harmony of futuristic aesthetics and functional
                design, ensuring that every project is both innovative and purposeful. From
                avant-garde installations to interactive interiors and one-of-a-kind products,
                their designs resonate with creativity and relevance.
              </p>
              <p>
                Through their combined ingenuity and relentless pursuit of excellence, Surochis
                and Bhavya are redefining what it means to design for the future — one bold,
                explorative, and captivating project at a time.
              </p>
              <p>
                <strong className="font-normal text-[#E5DFD5]">Bhavya</strong> specializes in
                parametric architecture, where computational design meets bold creativity. Her
                work transforms conventional design principles into dynamic, futuristic forms —
                a testament to the power of geometry, computation, and creativity.
              </p>
              <p>
                <strong className="font-normal text-[#E5DFD5]">Surochis</strong>'s approach to
                architecture is one of curiosity and exploration, delving into the nuances of
                form, dialogue and spatial quality. He transforms ordinary spaces into
                extraordinary experiences — environments that are alive, evolving with the
                people who inhabit them.
              </p>
            </div>
          </div>

          {/* image — right */}
          <div className="order-1 lg:order-2">
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src="https://zmbupoomytmktbgqogpk.supabase.co/storage/v1/object/public/logo/Founders%20image.jpeg"
                alt="Studio Suavya — Bhavya & Surochis"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

        </div>
      </section>
    </div>,
    document.body
  );
}
