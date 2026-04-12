export default function DesignersSection() {
  return (
    <section id="designers" className="scroll-mt-28 py-20 px-6 md:px-12 bg-[#0D0C0A]">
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
  );
}
