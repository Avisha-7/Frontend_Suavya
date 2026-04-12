import type { Section } from '../types';

interface Props {
  section: Section;
}

export default function DesignerSpotlight({ section }: Props) {
  return (
    <section className="py-20 px-6 bg-[#FAFAF8]">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="order-2 lg:order-1">
          {section.label && (
            <p className="text-xs tracking-[0.35em] uppercase text-[#8B7355] mb-4 font-light">
              {section.label}
            </p>
          )}
          {section.title && (
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-3 leading-tight">
              {section.title}
            </h2>
          )}
          {section.subtitle && (
            <p className="text-sm tracking-wide text-[#8B7355] uppercase mb-6 font-light">
              {section.subtitle}
            </p>
          )}
          {section.description && (
            <p className="text-sm md:text-base font-light text-[#4A4540] leading-relaxed mb-10 max-w-lg">
              {section.description}
            </p>
          )}
          {section.link_text && (
            <a
              href={section.link_url}
              className="inline-block text-xs tracking-[0.25em] uppercase text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 hover:text-[#8B7355] hover:border-[#8B7355] transition-colors duration-300"
            >
              {section.link_text}
            </a>
          )}
        </div>

        <div className="order-1 lg:order-2">
          {section.image_url && (
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src={section.image_url}
                alt={section.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
