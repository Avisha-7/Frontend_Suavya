const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="px-6 md:px-12 lg:px-24 py-16 md:py-24">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-xl tracking-luxury uppercase mb-6">Suavya</h3>
            <p className="font-body text-xs leading-relaxed opacity-70">
              A curated gallery of contemporary design, furniture, and objects in New York City.
            </p>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase mb-6">Shop</h4>
            <ul className="space-y-3">
              {["Furniture", "Lighting", "Objects", "Art"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-xs opacity-70 hover:opacity-100 transition-opacity">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase mb-6">Info</h4>
            <ul className="space-y-3">
              {["About", "Designers", "Press", "Interiors"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-xs opacity-70 hover:opacity-100 transition-opacity">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase mb-6">Contact</h4>
            <p className="font-body text-xs opacity-70 leading-relaxed">
              info@suavya.com<br />
              By Appointment Only<br />
              New York, NY
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="font-body text-xs opacity-70 hover:opacity-100 transition-opacity">Instagram</a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-16 pt-8">
          <p className="font-body text-xs opacity-50 text-center">
            © 2026 Suavya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
