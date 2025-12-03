import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <FileText className="h-8 w-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold">Syarat & Ketentuan</h1>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Terakhir diperbarui: 2 Desember 2025
            </p>

            <div className="space-y-8 text-foreground/90 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">1. Penerimaan Ketentuan</h2>
                <p>
                  Dengan mengakses dan menggunakan layanan NextSite Studio, Anda setuju untuk terikat 
                  oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan ketentuan ini, mohon 
                  untuk tidak menggunakan layanan kami.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">2. Layanan</h2>
                <p className="mb-3">NextSite Studio menyediakan layanan pembuatan website yang meliputi:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Desain dan pengembangan website custom</li>
                  <li>Company profile, landing page, e-commerce, dan portfolio</li>
                  <li>Hosting dan domain (jika dipilih dalam paket)</li>
                  <li>Maintenance dan support teknis</li>
                  <li>Konsultasi dan revisi sesuai paket yang dipilih</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">3. Proses Pemesanan</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Klien menghubungi kami melalui form pemesanan atau WhatsApp</li>
                  <li>Konsultasi awal untuk memahami kebutuhan</li>
                  <li>Penandatanganan kontrak dan pembayaran down payment (DP)</li>
                  <li>Proses pengerjaan dimulai setelah DP diterima</li>
                  <li>Revisi sesuai kesepakatan dalam kontrak</li>
                  <li>Pelunasan dan serah terima website</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">4. Pembayaran</h2>
                <p className="mb-3">Ketentuan pembayaran:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Down Payment (DP) 50% dari total harga sebelum pengerjaan dimulai</li>
                  <li>Pelunasan 50% sebelum website diluncurkan</li>
                  <li>Pembayaran dapat dilakukan via transfer bank, e-wallet, atau metode lain yang disepakati</li>
                  <li>Invoice akan dikirimkan melalui email</li>
                  <li>Keterlambatan pembayaran dapat mengakibatkan penundaan pengerjaan</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">5. Waktu Pengerjaan</h2>
                <p>
                  Estimasi waktu pengerjaan adalah 1-7 hari kerja tergantung kompleksitas proyek dan 
                  paket yang dipilih. Waktu pengerjaan dapat berubah jika terjadi perubahan scope 
                  atau keterlambatan feedback dari klien.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">6. Revisi</h2>
                <p className="mb-3">Kebijakan revisi:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Paket Basic: 2x revisi minor</li>
                  <li>Paket Standard: 3x revisi minor + 1x revisi major</li>
                  <li>Paket Premium: Unlimited revisi sesuai kesepakatan</li>
                  <li>Revisi major yang melebihi kuota akan dikenakan biaya tambahan</li>
                  <li>Revisi harus disampaikan dalam waktu 7 hari setelah preview</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">7. Garansi</h2>
                <p className="mb-3">Kami menyediakan garansi 30 hari yang mencakup:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Perbaikan bug dan error teknis</li>
                  <li>Penyesuaian minor tanpa perubahan desain signifikan</li>
                  <li>Support teknis dasar</li>
                </ul>
                <p className="mt-3">
                  Garansi tidak mencakup: perubahan konten, penambahan fitur baru, kerusakan akibat 
                  modifikasi oleh pihak ketiga, atau force majeure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">8. Hak Kekayaan Intelektual</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Setelah pelunasan, klien memiliki hak penuh atas website yang dibuat</li>
                  <li>NextSite Studio berhak menggunakan website sebagai portfolio</li>
                  <li>Source code dan desain menjadi milik klien setelah serah terima</li>
                  <li>Klien bertanggung jawab atas konten yang diunggah ke website</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">9. Konten dan Materi</h2>
                <p>
                  Klien bertanggung jawab menyediakan konten (teks, gambar, video) yang legal dan 
                  tidak melanggar hak cipta. NextSite Studio tidak bertanggung jawab atas konten 
                  yang disediakan klien atau konsekuensi hukum dari penggunaannya.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">10. Pembatalan dan Pengembalian Dana</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Pembatalan sebelum pengerjaan: pengembalian dana 80% (dipotong biaya admin)</li>
                  <li>Pembatalan setelah desain selesai: pengembalian dana 50%</li>
                  <li>Pembatalan setelah development dimulai: tidak ada pengembalian dana</li>
                  <li>NextSite Studio berhak membatalkan proyek jika terjadi pelanggaran ketentuan</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">11. Batasan Tanggung Jawab</h2>
                <p>
                  NextSite Studio tidak bertanggung jawab atas kerugian tidak langsung, kehilangan data, 
                  atau gangguan bisnis yang terjadi akibat penggunaan website. Tanggung jawab kami terbatas 
                  pada nilai kontrak yang telah dibayarkan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">12. Force Majeure</h2>
                <p>
                  Kami tidak bertanggung jawab atas keterlambatan atau kegagalan dalam memenuhi kewajiban 
                  akibat keadaan di luar kendali kami seperti bencana alam, perang, pandemi, atau gangguan 
                  layanan pihak ketiga.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">13. Perubahan Ketentuan</h2>
                <p>
                  NextSite Studio berhak mengubah Syarat dan Ketentuan ini kapan saja. Perubahan akan 
                  diberitahukan melalui website dan berlaku untuk proyek baru setelah tanggal perubahan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">14. Hukum yang Berlaku</h2>
                <p>
                  Syarat dan Ketentuan ini diatur oleh hukum Republik Indonesia. Setiap perselisihan 
                  akan diselesaikan melalui musyawarah atau melalui pengadilan yang berwenang di Jakarta.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">15. Kontak</h2>
                <p>
                  Untuk pertanyaan tentang Syarat dan Ketentuan ini, hubungi kami:
                </p>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <p><strong>NextSite Studio</strong></p>
                  <p>Email: hello@nextsite.studio</p>
                  <p>WhatsApp: +62 812-3456-7890</p>
                  <p>Alamat: Jl. Digital No. 123, Jakarta Selatan, DKI Jakarta 12345</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default TermsConditions;
