import { ArrowRight } from 'lucide-react';
import type { Section } from '../types';

interface Props {
  section: Section;
}

export default function CTASection({ section }: Props) {
  return (
    <section className="py-24 px-6 bg-[#F2EDE8]">
      <div className="max-w-screen-xl mx-auto text-center">
        {section.label && (
          <p className="text-xs tracking-[0.35em] uppercase text-[#8B7355] mb-4 font-light">
            {section.label}
          </p>
        )}
        {section.title && (
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6 leading-tight">
            {section.title}
          </h2>
        )}
        {section.description && (
          <p className="text-sm md:text-base font-light text-[#4A4540] leading-relaxed max-w-xl mx-auto mb-10">
            {section.description}
          </p>
        )}
        {section.link_text && (
          <a
            href={section.link_url}
            className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#8B7355] transition-all duration-300 group"
          >
            {section.link_text}
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        )}
      </div>
    </section>
  );
}
