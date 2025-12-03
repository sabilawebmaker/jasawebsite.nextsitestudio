import { Award, Palette, Zap, Lock, Smartphone, TrendingUp, CreditCard, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Berpengalaman & Profesional",
    description: "Kami mengerjakan website dengan standar modern dan proses yang jelas.",
  },
  {
    icon: Palette,
    title: "Desain Premium Sesuai Brand",
    description: "Setiap website dibuat custom, clean, elegan, dan mengikuti identitas bisnis.",
  },
  {
    icon: Zap,
    title: "Kecepatan Loading Optimal",
    description: "Website ringan, cepat, dan user-friendly untuk semua perangkat.",
  },
  {
    icon: Lock,
    title: "Keamanan Sistem Terjamin",
    description: "Dilengkapi proteksi data dan pengamanan dasar website.",
  },
  {
    icon: Smartphone,
    title: "Responsif 100% di Semua Device",
    description: "Tampilan rapi di HP, tablet, laptop, maupun monitor besar.",
  },
  {
    icon: TrendingUp,
    title: "SEO Friendly",
    description: "Lebih mudah ditemukan di Google dengan optimasi SEO dasar.",
  },
  {
    icon: CreditCard,
    title: "Pembayaran Aman & Terpercaya",
    description: "Dukung transfer bank, e-wallet, invoice, dan legalitas transaksi.",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Support & Garansi Resmi",
    description: "Tersedia garansi 30 hari dan dukungan teknis setelah website live.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Kenapa Harus Memilih <span className="text-accent">NextSite Studio?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami berkomitmen memberikan solusi website terbaik dengan layanan profesional dan hasil maksimal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 rounded-xl p-4 w-fit mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
