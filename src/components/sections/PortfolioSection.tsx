import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const categories = ["Semua", "UMKM", "Company Profile", "Toko Online", "Landing Page", "Portfolio"];

const portfolioItems = [
  {
    title: "Toko Mebel Jaya",
    category: "UMKM",
    description: "Website katalog produk furniture modern dengan galeri foto interaktif",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
  },
  {
    title: "PT Maju Bersama",
    category: "Company Profile",
    description: "Company profile dengan profil lengkap, layanan, dan kontak",
    image: "https://i.ibb.co.com/WNRw5C7B/Untitled-design-2-1.png",
  },
  {
    title: "Fashion Store Online",
    category: "Toko Online",
    description: "E-commerce fashion dengan sistem pembayaran dan tracking order",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
  },
  {
    title: "Digital Marketing Agency",
    category: "Landing Page",
    description: "Landing page konversi tinggi untuk jasa digital marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    title: "Portfolio Fotografer",
    category: "Portfolio",
    description: "Portfolio modern untuk fotografer profesional",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=600&fit=crop",
  },
  {
    title: "Kedai Kopi Nusantara",
    category: "UMKM",
    description: "Website menu dan pemesanan online untuk kedai kopi",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop",
  },
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredItems =
    activeCategory === "Semua"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            <span className="text-accent">Portofolio</span> Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Berbagai proyek website yang telah kami kerjakan dengan hasil memuaskan
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "bg-accent hover:bg-accent/90 text-white"
                  : "hover:bg-accent/10 hover:text-accent hover:border-accent"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-md border border-border hover:shadow-xl hover:border-accent/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <Button
                    size="sm"
                    className="bg-accent hover:bg-accent/90 text-white"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Lihat Detail
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
