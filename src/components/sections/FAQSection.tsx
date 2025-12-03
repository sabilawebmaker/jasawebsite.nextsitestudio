import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Apa bedanya landing page dengan website biasa?",
    answer:
      "Landing page fokus pada konversi & penjualan dengan satu tujuan spesifik (CTA), didukung teknologi AI dan desain yang optimal. Sedangkan website biasa memiliki banyak halaman dengan berbagai informasi dan tujuan yang lebih luas.",
  },
  {
    question: "Apakah bisa punya website tanpa coding?",
    answer:
      "Bisa. Sistem kami memudahkan pembuatan website tanpa perlu coding. Anda akan mendapatkan dashboard yang user-friendly untuk mengelola konten website Anda dengan mudah.",
  },
  {
    question: "Apakah ada biaya bulanan?",
    answer:
      "Tidak ada biaya bulanan. Harga yang tercantum sudah all-in termasuk hosting 1 tahun pertama, domain, dan maintenance dasar. Biaya perpanjangan hosting dan domain untuk tahun berikutnya akan diinformasikan terpisah.",
  },
  {
    question: "Apakah website bisa saya edit sendiri?",
    answer:
      "Ya, tergantung paket yang dipilih. Untuk paket Standard dan Premium, Anda akan mendapat dashboard editing yang mudah digunakan untuk mengubah konten, gambar, dan informasi dasar tanpa perlu bantuan teknis.",
  },
  {
    question: "Berapa lama pengerjaan website?",
    answer:
      "Waktu pengerjaan website bervariasi tergantung paket: Paket Basic 1-3 hari kerja, Paket Standard 3-7 hari kerja, dan Paket Premium disesuaikan dengan kompleksitas (biasanya 7-14 hari kerja). Timeline bisa lebih cepat jika semua materi sudah disiapkan.",
  },
  {
    question: "Apakah ada garansi?",
    answer:
      "Ya, semua paket kami dilengkapi garansi 30 hari untuk perbaikan bug atau error teknis. Kami juga menyediakan after-support untuk membantu Anda dalam mengelola website setelah launching.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Pertanyaan <span className="text-accent">Sering Diajukan</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Temukan jawaban atas pertanyaan umum seputar layanan kami
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-2xl px-6 border border-border hover:border-accent/50 transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline hover:text-accent py-6">
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Masih punya pertanyaan lain?</p>
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white"
              onClick={() =>
                window.open(
                  `https://wa.me/6283180499179?text=${encodeURIComponent(
                    "Halo NextSite Studio! Saya punya pertanyaan terkait layanan website."
                  )}`,
                  "_blank"
                )
              }
            >
              Hubungi Kami
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
