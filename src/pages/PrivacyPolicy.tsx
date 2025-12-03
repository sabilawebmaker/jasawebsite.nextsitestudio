import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const PrivacyPolicy = () => {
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
              <Shield className="h-8 w-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold">Kebijakan Privasi</h1>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Terakhir diperbarui: 2 Desember 2025
            </p>

            <div className="space-y-8 text-foreground/90 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">1. Pendahuluan</h2>
                <p>
                  NextSite Studio ("kami", "milik kami") berkomitmen untuk melindungi privasi Anda. 
                  Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan 
                  melindungi informasi pribadi Anda saat Anda menggunakan layanan kami.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">2. Informasi yang Kami Kumpulkan</h2>
                <p className="mb-3">Kami dapat mengumpulkan informasi berikut:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Nama lengkap dan informasi kontak (email, nomor telepon)</li>
                  <li>Informasi bisnis (nama perusahaan, jenis layanan yang dibutuhkan)</li>
                  <li>Data teknis (alamat IP, jenis browser, sistem operasi)</li>
                  <li>Informasi pembayaran (diproses melalui gateway pembayaran aman)</li>
                  <li>Komunikasi antara Anda dan tim kami</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">3. Penggunaan Informasi</h2>
                <p className="mb-3">Kami menggunakan informasi Anda untuk:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Menyediakan dan mengelola layanan pembuatan website</li>
                  <li>Berkomunikasi dengan Anda tentang proyek dan layanan</li>
                  <li>Memproses pembayaran dan transaksi</li>
                  <li>Meningkatkan layanan dan pengalaman pengguna</li>
                  <li>Mengirimkan informasi marketing (dengan persetujuan Anda)</li>
                  <li>Mematuhi kewajiban hukum</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">4. Keamanan Data</h2>
                <p>
                  Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang tepat untuk 
                  melindungi informasi pribadi Anda dari akses tidak sah, kehilangan, atau penyalahgunaan. 
                  Data Anda disimpan di server yang aman dan dilindungi dengan enkripsi.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">5. Pembagian Informasi</h2>
                <p className="mb-3">
                  Kami tidak akan menjual atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                  Kami hanya akan membagikan informasi Anda dalam situasi berikut:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Dengan persetujuan eksplisit Anda</li>
                  <li>Dengan penyedia layanan tepercaya yang membantu operasional kami</li>
                  <li>Untuk mematuhi kewajiban hukum atau proses hukum</li>
                  <li>Untuk melindungi hak dan keamanan kami atau orang lain</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">6. Cookie dan Teknologi Pelacakan</h2>
                <p>
                  Website kami menggunakan cookie dan teknologi serupa untuk meningkatkan pengalaman Anda, 
                  menganalisis traffic, dan menyesuaikan konten. Anda dapat mengatur preferensi cookie 
                  melalui pengaturan browser Anda.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">7. Hak Anda</h2>
                <p className="mb-3">Anda memiliki hak untuk:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Mengakses data pribadi Anda</li>
                  <li>Memperbarui atau mengoreksi informasi Anda</li>
                  <li>Menghapus data pribadi Anda</li>
                  <li>Menolak pemrosesan data Anda</li>
                  <li>Menarik persetujuan kapan saja</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">8. Retensi Data</h2>
                <p>
                  Kami akan menyimpan informasi pribadi Anda selama diperlukan untuk tujuan yang dijelaskan 
                  dalam kebijakan ini, kecuali periode retensi yang lebih lama diperlukan atau diizinkan oleh hukum.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">9. Perubahan Kebijakan</h2>
                <p>
                  Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
                  dipublikasikan di halaman ini dengan tanggal "Terakhir diperbarui" yang baru.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-foreground">10. Hubungi Kami</h2>
                <p>
                  Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan 
                  hak Anda, silakan hubungi kami:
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

export default PrivacyPolicy;
