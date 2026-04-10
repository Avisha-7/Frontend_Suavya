import heroImage from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden">
      <img
        src={heroImage}
        alt="Suavya luxury interior showroom"
        className="w-full h-full object-cover"
        width={1920}
        height={1080}
      />
    </section>
  );
};

export default HeroSection;
