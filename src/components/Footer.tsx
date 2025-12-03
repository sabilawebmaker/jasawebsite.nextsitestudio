import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuLinks = [
    { label: "Beranda", id: "hero" },
    { label: "Tentang Kami", id: "about" },
    { label: "Layanan", id: "services" },
    { label: "Portofolio", id: "portfolio" },
    { label: "Harga", id: "pricing" },
    { label: "FAQ", id: "faq" },
  ];

  const services = [
    "Company Profile",
    "Landing Page",
    "Toko Online",
    "Portfolio",
    "Custom Web Apps",
    "Maintenance",
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              NextSite <span className="text-accent">Studio</span>
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Agensi digital profesional yang fokus pada pembuatan website modern untuk bisnis,
              UMKM, dan personal branding.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/nextsite.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-accent/20 p-2 rounded-lg transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-accent/20 p-2 rounded-lg transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-accent/20 p-2 rounded-lg transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-accent/20 p-2 rounded-lg transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Menu Cepat */}
          <div>
            <h4 className="text-lg font-bold mb-4">Menu Cepat</h4>
            <ul className="space-y-2">
              {menuLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-lg font-bold mb-4">Layanan Kami</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-lg font-bold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-primary-foreground/80">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-accent" />
                <span className="text-sm">
                  Tahunan, Jepara, Jawa tengah, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone className="h-5 w-5 text-accent" />
                <a href="tel:+6283180499179" className="text-sm hover:text-accent transition-colors">
                  +62 83180499179
                </a>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail className="h-5 w-5 text-accent" />
                <a
                  href="mailto:hello@nextsite.studio"
                  className="text-sm hover:text-accent transition-colors"
                >
                  nextsite.studio@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm text-center md:text-left">
              © 2025 NextSite Studio — All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link 
                to="/privacy-policy" 
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Kebijakan Privasi
              </Link>
              <Link 
                to="/terms-conditions" 
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
