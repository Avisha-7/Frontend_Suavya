import type { Section } from '../types';

interface Props {
  section: Section;
}

export default function BannerSection({ section }: Props) {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: 'clamp(400px, 60vw, 700px)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-[1.02]"
        style={{ backgroundImage: `url(${section.image_url})` }}
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        {section.label && (
          <p className="text-xs tracking-[0.35em] uppercase text-white/70 mb-4 font-light">
            {section.label}
          </p>
        )}
        {section.title && (
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 max-w-2xl leading-tight">
            {section.title}
          </h2>
        )}
        {section.link_text && (
          <a
            href={section.link_url}
            className="inline-block border border-white/80 text-white text-xs tracking-[0.25em] uppercase px-10 py-3.5 hover:bg-white hover:text-[#1A1A1A] transition-all duration-300"
          >
            {section.link_text}
          </a>
        )}
      </div>
    </section>
  );
}
