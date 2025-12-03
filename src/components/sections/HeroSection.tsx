import { Button } from "@/components/ui/button";
import { Star, Zap, Shield } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroSection() {
  const whatsappNumber = "6283180499179"; // Ganti dengan nomor WhatsApp aktual
  const whatsappMessage = encodeURIComponent(
    "Halo NextSite Studio! Saya tertarik untuk membuat website profesional. Mohon informasi lebih lanjut."
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 text-white">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Agensi Website Profesional #1</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Solusi Pembuatan Website{" "}
            <span className="text-accent">Profesional</span> untuk Bisnis Anda
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Desain modern, performa cepat, dan fokus meningkatkan kredibilitas & penjualan.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6 rounded-full shadow-glow hover:shadow-lg transition-all"
              onClick={() =>
                window.open(
                  `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
                  "_blank"
                )
              }
            >
              <Zap className="mr-2 h-5 w-5" />
              Pesan Sekarang
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 rounded-full"
              onClick={() => {
                document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Lihat Portofolio
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <Star className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="text-white font-bold">Agensi Profesional</p>
                <p className="text-white/80 text-sm">Tim berpengalaman</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <Zap className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="text-white font-bold">Proses Cepat</p>
                <p className="text-white/80 text-sm">1-7 hari kerja</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <Shield className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="text-white font-bold">Bergaransi</p>
                <p className="text-white/80 text-sm">30 hari perbaikan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
