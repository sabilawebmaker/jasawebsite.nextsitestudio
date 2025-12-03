import { MessageCircle, Palette, Code, Edit, Rocket, HeadphonesIcon } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Konsultasi Gratis",
    description: "Memahami kebutuhan website dan tujuan bisnis Anda",
  },
  {
    icon: Palette,
    title: "Perancangan Desain UI/UX",
    description: "Membuat mockup desain yang modern dan sesuai brand",
  },
  {
    icon: Code,
    title: "Development Website Modern",
    description: "Pengembangan dengan teknologi terkini dan best practices",
  },
  {
    icon: Edit,
    title: "Revisi & Penyempurnaan",
    description: "Penyesuaian berdasarkan feedback hingga hasil maksimal",
  },
  {
    icon: Rocket,
    title: "Launching Website",
    description: "Website siap online dan dapat diakses publik",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Support",
    description: "Dukungan teknis dan maintenance setelah launching",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Proses <span className="text-accent">Kerja</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Langkah-langkah sistematis untuk menghasilkan website profesional yang sempurna
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent to-transparent -translate-x-1/2" />

            {/* Steps */}
            <div className="space-y-12">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={index}
                    className={`relative flex items-center gap-8 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${isEven ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-lg hover:border-accent/50 transition-all">
                        <div
                          className={`flex items-center gap-4 mb-3 ${
                            isEven ? "md:flex-row-reverse md:justify-start" : "md:flex-row"
                          }`}
                        >
                          <div className="bg-accent/10 rounded-xl p-3">
                            <Icon className="h-6 w-6 text-accent" />
                          </div>
                          <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    {/* Timeline node */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent border-4 border-background items-center justify-center shadow-lg">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>

                    {/* Spacer for alignment */}
                    <div className="hidden md:block flex-1" />

                    {/* Mobile number */}
                    <div className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-accent text-white font-bold shadow-lg flex-shrink-0">
                      {index + 1}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
