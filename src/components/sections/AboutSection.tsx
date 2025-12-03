import { Target, Lightbulb } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* About */}
          <div className="text-center space-y-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Tentang <span className="text-accent">NextSite Studio</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              NextSite Studio adalah agensi digital yang berfokus pada pembuatan website
              profesional untuk bisnis, UMKM, personal branding, hingga toko online. Kami
              mengutamakan desain modern, performa cepat, keamanan terjamin, serta pengalaman
              pengguna yang optimal di semua perangkat.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Dengan tim kreatif dan developer berpengalaman, NextSite Studio hadir sebagai
              solusi lengkap untuk kebutuhan digital Anda, mulai dari perancangan desain hingga
              launching website yang siap pakai.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-accent/10 rounded-2xl p-4">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Visi</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi penyedia layanan website terpercaya di Indonesia dengan menghadirkan
                solusi digital inovatif, modern, dan berkualitas tinggi bagi setiap bisnis.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-accent/10 rounded-2xl p-4">
                  <Lightbulb className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Misi</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Memberikan layanan pembuatan website yang cepat, aman, dan profesional.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Menghadirkan desain yang modern, responsif, dan user-friendly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Memberikan edukasi kepada klien tentang pentingnya kehadiran digital.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Menyediakan layanan after-support yang cepat dan ramah.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Membantu UMKM berkembang melalui digitalisasi.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
