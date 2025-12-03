import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+62 8318-0499-179",
    link: "https://wa.me/6283180499179",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nextsitestudio.id@gmail.com",
    link: "mailto:nextsitestudio.id@gmail.com",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@nextsitestudio",
    link: "https://instagram.com/nextsitestudio",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "NextSite Studio",
    link: "#",
  },
];

export function ContactSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Hubungi <span className="text-accent">Kami</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tim kami siap membantu Anda mewujudkan website impian
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-6">Kontak Kami</h3>
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <a
                    key={index}
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-border hover:border-accent/50 hover:shadow-md transition-all group"
                  >
                    <div className="bg-accent/10 rounded-xl p-3 group-hover:bg-accent/20 transition-colors">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{method.label}</p>
                      <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Office Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-6">Informasi Kantor</h3>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                <div className="bg-accent/10 rounded-xl p-3">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Alamat</p>
                  <p className="font-semibold text-foreground">
                    Jl. Digital No. 123, Jakarta Selatan, DKI Jakarta 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                <div className="bg-accent/10 rounded-xl p-3">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Jam Operasional</p>
                  <p className="font-semibold text-foreground">
                    Senin - Jumat: 09.00 - 18.00 WIB
                  </p>
                  <p className="font-semibold text-foreground">
                    Sabtu: 09.00 - 15.00 WIB
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    (Minggu & tanggal merah: Libur)
                  </p>
                </div>
              </div>

              <div className="bg-gradient-accent rounded-2xl p-6 text-white">
                <p className="font-semibold mb-2">🚀 Siap Memulai Proyek?</p>
                <p className="text-white/90 text-sm mb-4">
                  Konsultasikan kebutuhan website Anda dengan tim kami sekarang juga!
                </p>
                <Button
                  className="w-full bg-white text-accent hover:bg-white/90"
                  onClick={() =>
                    window.open(
                      `https://wa.me/6283180499179?text=${encodeURIComponent(
                        "Halo NextSite Studio! Saya ingin konsultasi tentang pembuatan website."
                      )}`,
                      "_blank"
                    )
                  }
                >
                  Chat via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
