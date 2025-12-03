import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send } from "lucide-react";
import { toast } from "sonner";

export function OrderSection() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    websiteType: "",
    features: "",
    budget: "",
  });

  const whatsappNumber = "6283180499179";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.contact || !formData.websiteType) {
      toast.error("Mohon isi semua field yang wajib!");
      return;
    }

    const message = `
*PEMESANAN WEBSITE BARU*

Nama: ${formData.name}
Kontak: ${formData.contact}
Jenis Website: ${formData.websiteType}
Fitur Tambahan: ${formData.features || "-"}
Budget: ${formData.budget || "Belum ditentukan"}

Mohon informasi lebih lanjut tentang pembuatan website. Terima kasih!
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    toast.success("Mengarahkan ke WhatsApp...");
    
    // Reset form
    setFormData({
      name: "",
      contact: "",
      websiteType: "",
      features: "",
      budget: "",
    });
  };

  return (
    <section id="order" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Pesan <span className="text-accent">Website</span> Sekarang
            </h2>
            <p className="text-lg text-muted-foreground">
              Isi form di bawah ini dan kami akan menghubungi Anda via WhatsApp
            </p>
          </div>

          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Email / WhatsApp *</Label>
                <Input
                  id="contact"
                  type="text"
                  placeholder="contoh@email.com atau 083180499179"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="bg-background"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="websiteType">Jenis Website *</Label>
                <Select
                  value={formData.websiteType}
                  onValueChange={(value) => setFormData({ ...formData, websiteType: value })}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Pilih jenis website" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="company-profile">Company Profile</SelectItem>
                    <SelectItem value="landing-page">Landing Page</SelectItem>
                    <SelectItem value="e-commerce">Toko Online / E-Commerce</SelectItem>
                    <SelectItem value="portfolio">Portfolio / Personal Branding</SelectItem>
                    <SelectItem value="custom">Custom Web Apps</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="features">Fitur Tambahan (Opsional)</Label>
                <Textarea
                  id="features"
                  placeholder="Ceritakan fitur atau kebutuhan khusus yang Anda inginkan..."
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  className="bg-background min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Budget (Opsional)</Label>
                <Input
                  id="budget"
                  type="text"
                  placeholder="Contoh: Rp 500.000 - Rp 1.000.000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="bg-background"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-glow transition-all"
              >
                <Send className="mr-2 h-5 w-5" />
                Kirim ke WhatsApp
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                Dengan mengklik tombol di atas, Anda akan diarahkan ke WhatsApp kami untuk konsultasi gratis
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
