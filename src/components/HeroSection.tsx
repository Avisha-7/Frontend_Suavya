const COVER_URL =
  'https://zmbupoomytmktbgqogpk.supabase.co/storage/v1/object/public/logo/COVER.png';

const HeroSection = () => (
  <section className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden">
    <img
      src={COVER_URL}
      alt="Suavya — curated design objects"
      className="w-full h-full object-cover"
      width={1920}
      height={1080}
    />
  </section>
);

export default HeroSection;
