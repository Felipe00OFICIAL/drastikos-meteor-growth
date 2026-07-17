import { CountUp } from "@/components/ui/count-up";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SocialCards, { type FanCard } from "@/components/ui/card-fan-carousel";
import SectionCTA from "@/components/SectionCTA";
import consultorioMedico from "@/assets/medicos/consultorio.webp";



interface StatProps {
  value: number;
  suffix?: string;
  label: string;
}

const StatItem = ({ value, suffix = "+", label }: StatProps) => (
  <div className="text-center">
    <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-2 font-display tracking-tight">
      <CountUp end={value} suffix={suffix} />
    </div>
    <p className="text-muted-foreground font-medium text-sm sm:text-base tracking-wide uppercase">{label}</p>
  </div>
);

const SocialProofSection = ({ className }: { className?: string }) => {
  const stats = [
    { value: 10, label: "Estados Atendidos", prefix: "+", suffix: "" },
    { value: 1500, label: "Projetos Entregues", prefix: "+", suffix: "" },
    { value: 600, label: "CLIENTES\u00a0 SATISFEITOS", prefix: "+", suffix: "" },
  ];

  const sectorCards: FanCard[] = [
    { title: "Arquitetos", subtitle: "Portfólio visual que diferencia", alt: "Arquitetos", href: "/arquitetos", imgUrl: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=800&fit=crop" },
    { title: "Especialidades Médicas", subtitle: "Marketing dentro das normas do CFM", alt: "Especialidades Médicas", href: "/medicos", imgUrl: consultorioMedico },
    { title: "Dentistas", subtitle: "Agenda cheia com tráfego visual", alt: "Dentistas", href: "/dentistas", imgUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=800&fit=crop" },
    { title: "Advocacia", subtitle: "Credibilidade jurídica e captação ética", alt: "Advocacia", href: "/advogados", imgUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=800&fit=crop" },
    { title: "Nutricionistas", subtitle: "Pacientes particulares de alto ticket", alt: "Nutricionistas", href: "/nutricionistas", imgUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=800&fit=crop" },
    { title: "Clínicas de Estética", subtitle: "Pacientes premium para procedimentos", alt: "Clínicas de Estética", href: "/estetica", imgUrl: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&h=800&fit=crop" },
    { title: "Clínicas / Escritórios / Empresas", subtitle: "Marketing sob medida para MEIs", alt: "MEIs no Geral", href: "/mei", imgUrl: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=800&fit=crop" },
  ];

  const heading = useScrollAnimation(0.15);
  const statsAnim = useScrollAnimation(0.15);
  const nichesHeading = useScrollAnimation(0.15);
  const nichesGrid = useScrollAnimation(0.15);

  const slideClass = (visible: boolean) =>
    cn(
      "transition-all duration-700 ease-out will-change-transform",
      visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-24"
    );

  return (
    <section className={`relative py-3 sm:py-7 overflow-hidden ${className || ""}`}>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div ref={heading.ref} className={slideClass(heading.isVisible)}>
          <div className="text-center mb-5 sm:mb-8">
            <h2 className="text-[clamp(0.95rem,4.8vw,1.5rem)] sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 font-display flex flex-nowrap items-baseline justify-center gap-x-1.5 sm:gap-x-3 whitespace-nowrap">
              <span>Números</span>
              <span className="text-gold-stripe">Impactantes</span>
            </h2>
          </div>
        </div>

        <div
          ref={statsAnim.ref}
          className={slideClass(statsAnim.isVisible)}
          style={{ transitionDelay: "150ms" }}
        >
          <div className="grid grid-cols-3 gap-2 sm:gap-8 lg:gap-16 max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-1 sm:mb-2 font-display tracking-tight">
                  <CountUp end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className="text-gold-stripe font-semibold text-[0.6rem] sm:text-base tracking-wide uppercase leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <div ref={nichesHeading.ref} className={slideClass(nichesHeading.isVisible)}>
            <h2 className="text-sm sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 sm:mb-10 font-display">
              Equipe de especialistas segmentada para:
            </h2>
          </div>
          <div
            ref={nichesGrid.ref}
            className={cn(slideClass(nichesGrid.isVisible), "relative left-1/2 right-1/2 -mx-[50vw] w-screen")}
            style={{ transitionDelay: "150ms" }}
          >
            <SocialCards cards={sectorCards} />
          </div>
        </div>

        <SectionCTA
          label="Quero esses resultados no meu negócio"
          message="Olá! Vi os números e segmentos da Drastikos e quero conquistar resultados assim no meu negócio."
          trackLabel="cta_social_proof"
        />
      </div>
    </section>
  );
};


export default SocialProofSection;
