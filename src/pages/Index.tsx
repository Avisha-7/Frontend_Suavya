import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TileGrid from "@/components/TileGrid";
import BannerSection from "@/components/BannerSection";
import DesignerSpotlight from "@/components/DesignerSpotlight";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useContent } from "@/hooks/useContent";
import type { Section } from "@/types";

// Maps each section type (by occurrence order) to a nav anchor id
const TYPE_ID_MAP: Record<string, string[]> = {
  tile_grid:           ["seating", "featured", "lighting"],
  designer_spotlight:  ["designers"],
  banner:              ["press", "interiors"],
  cta:                 ["about"],
};

function getSectionId(type: string, occurrenceIndex: number): string {
  return TYPE_ID_MAP[type]?.[occurrenceIndex] ?? "";
}

function SectionRenderer({ section }: { section: Section }) {
  switch (section.type) {
    case "tile_grid":          return <TileGrid section={section} />;
    case "banner":             return <BannerSection section={section} />;
    case "designer_spotlight": return <DesignerSpotlight section={section} />;
    case "cta":                return <CTASection section={section} />;
    default:                   return null;
  }
}

const Index = () => {
  const { sections, loading } = useContent();

  // Count occurrences per type so we can assign the right ID slot
  const typeCounters: Record<string, number> = {};
  const enriched = sections
    .filter((s) => s.type !== "hero")
    .map((section) => {
      const count = typeCounters[section.type] ?? 0;
      typeCounters[section.type] = count + 1;
      return { section, id: getSectionId(section.type, count) };
    });

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />

      {/* Hero — anchor target for "Home" */}
      <div id="home">
        <HeroSection />
      </div>

      <main>
        {loading && (
          <div className="py-24 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-[#8B7355] rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        )}

        {!loading &&
          enriched.map(({ section, id }) => (
            /* scroll-mt-32 offsets the sticky header so sections land in view */
            <div key={section.id} id={id || undefined} className="scroll-mt-32">
              <SectionRenderer section={section} />
            </div>
          ))}
      </main>

      <Footer />
    </div>
  );
};

export default Index;
