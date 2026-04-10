import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import ProductGrid from "@/components/ProductGrid";
import FeaturedBanner from "@/components/FeaturedBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <HeroSection />
      <SectionTitle title="Statement Seating" subtitle="Curated by Suavya" />
      <ProductGrid />
      <FeaturedBanner />
      <SectionTitle title="The Gallery" subtitle="Visit us in New York" />
      <Footer />
    </div>
  );
};

export default Index;
