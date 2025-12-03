import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "NextLite",
    originalPrice: "Rp 550.000",
    promoPrice: "Rp 250.0000",
    popular: false,
    features: [
      "1-3 halaman",
      "Desain modern & responsive",
      "Integrasi WhatsApp",
      "Hosting 1 tahun",
      "Domain gratis (.com/.id)",
      "Garansi 30 hari",
      "Revisi 2x",
    ],
  },
  {
    name: "NextPro",
    originalPrice: "Rp 750.000",
    promoPrice: "Rp 550.000",
    popular: true,
    features: [
      "5-7 halaman",
      "SEO dasar terintegrasi",
      "Warna brand custom",
      "Form order & portofolio",
      "Google Analytics",
      "Garansi 30 hari",
      "Revisi unlimited",
      "Pelatihan dashboard",
    ],
  },
  {
    name: "NextUltimate",
    originalPrice: "Harga Custom",
    promoPrice: "Konsultasi",
    popular: false,
    features: [
      "Full custom sesuai kebutuhan",
      "Dashboard edit konten",
      "API integration",
      "Banyak halaman (unlimited)",
      "Animasi premium",
      "E-commerce fitur lengkap",
      "Maintenance 3 bulan",
      "Priority support 24/7",
    ],
  },
];

export function PricingSection() {
  const whatsappNumber = "6283180499179";
  const whatsappMessage = (planName: string) =>
    encodeURIComponent(
      `Halo NextSite Studio! Saya tertarik dengan paket ${planName}. Mohon informasi lebih lanjut.`
    );

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Harga & <span className="text-accent">Paket Website</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan dan budget bisnis Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-3xl p-8 shadow-lg border-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                plan.popular
                  ? "border-accent scale-105 md:scale-110"
                  : "border-border hover:border-accent/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    🔥 Paling Populer
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">{plan.name}</h3>
                {plan.name !== "Premium" && (
                  <div className="mb-2">
                    <span className="text-muted-foreground line-through text-sm">
                      {plan.originalPrice}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-center gap-2">
                  <span
                    className={`text-4xl font-bold ${
                      plan.popular ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {plan.promoPrice}
                  </span>
                </div>
                {plan.name !== "Premium" && (
                  <p className="text-sm text-muted-foreground mt-2">Promo spesial!</p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-accent hover:bg-accent/90 text-white shadow-glow"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
                size="lg"
                onClick={() =>
                  window.open(
                    `https://wa.me/${whatsappNumber}?text=${whatsappMessage(plan.name)}`,
                    "_blank"
                  )
                }
              >
                {plan.name === "Premium" ? "Konsultasi Gratis" : "Pesan Sekarang"}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto">
          💡 Semua paket sudah termasuk konsultasi gratis, training, dan support after-sales. 
          Harga dapat disesuaikan dengan kebutuhan spesifik Anda.
        </p>
      </div>
    </section>
  );
}
