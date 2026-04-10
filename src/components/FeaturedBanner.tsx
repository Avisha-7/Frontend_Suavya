import productSofa from "@/assets/product-sofa-1.jpg";

const FeaturedBanner = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 pb-16 md:pb-24">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="aspect-square md:aspect-auto overflow-hidden">
          <img
            src={productSofa}
            alt="Featured sofa"
            className="w-full h-full object-cover"
            loading="lazy"
            width={800}
            height={800}
          />
        </div>
        <div className="bg-secondary flex items-center justify-center p-12 md:p-20">
          <div className="text-center max-w-md">
            <p className="font-body text-xs tracking-luxury uppercase text-muted-foreground mb-4">
              New Arrivals
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Curated Living
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              Discover our latest collection of sculptural furniture and objects, handpicked from the world's most compelling designers.
            </p>
            <a
              href="#"
              className="inline-block font-body text-xs tracking-luxury uppercase border border-foreground text-foreground px-8 py-3 hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBanner;
