import { Building2, Rocket, ShoppingCart, User, Code2, Wrench } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Website Company Profile",
    description: "Menampilkan identitas bisnis secara profesional dengan desain modern dan informasi lengkap.",
  },
  {
    icon: Rocket,
    title: "Landing Page",
    description: "Optimasi penjualan & konversi dengan desain yang fokus pada call-to-action.",
  },
  {
    icon: ShoppingCart,
    title: "Toko Online / E-Commerce",
    description: "Lengkap dengan keranjang, pembayaran otomatis, ongkir, dan dashboard admin.",
  },
  {
    icon: User,
    title: "Portfolio / Personal Branding",
    description: "Tampilan modern untuk profesional, kreator, dan freelancer yang ingin menonjol.",
  },
  {
    icon: Code2,
    title: "Custom Web Apps",
    description: "Sistem sesuai kebutuhan: booking, kasir, inventori, sekolah, dll.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Update konten, backup data, & keamanan untuk menjaga website tetap optimal.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Layanan <span className="text-accent">Kami</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Solusi website profesional yang disesuaikan dengan kebutuhan bisnis Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-3xl p-8 shadow-md border border-border hover:shadow-xl hover:border-accent/50 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-gradient-accent rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
