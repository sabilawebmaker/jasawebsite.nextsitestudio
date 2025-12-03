import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    business: "UMKM Mebel Jaya",
    rating: 5,
    text: "Website sangat profesional dan membuat pelanggan saya makin percaya. Pesanan meningkat 60% sejak punya website dari NextSite Studio!",
    avatar: "AF",
  },
  {
    name: "istiana",
    business: "Usaha UMKM Keripik Singkong",
    rating: 5,
    text: "Pelayanan cepat, harga terjangkau, dan hasil memuaskan. Tim sangat responsif dan membantu dari awal sampai website launching. Highly recommended!",
    avatar: "DP",
  },
  {
    name: "muhammad wawan",
    business: "landing page perusahaan furnitur",
    rating: 5,
    text: "Desain clean dan loading cepat. landing page kami sekarang terlihat sangat profesional dan modern. Klien juga memberikan feedback positif!",
    avatar: "RH",
  },
];

export function TestimonialSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Kata <span className="text-accent">Klien Kami</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kepuasan klien adalah prioritas utama kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-muted-foreground italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
