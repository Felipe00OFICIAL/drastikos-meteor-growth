import { CountUp } from "@/components/ui/count-up";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SocialCards, { type FanCard } from "@/components/ui/card-fan-carousel";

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
    { value: 10, label: "Estados Atendidos" },
    { value: 300, label: "Projetos Entregues" },
    { value: 150, label: "CLIENTES\u00a0 SATISFEITOS" },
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
              <span>Resultados que</span>
              <span className="text-accent">Impactam</span>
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
                  <CountUp end={stat.value} suffix="+" />
                </div>
                <p className="text-muted-foreground font-medium text-[0.6rem] sm:text-base tracking-wide uppercase leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <div ref={nichesHeading.ref} className={slideClass(nichesHeading.isVisible)}>
            <h2 className="text-sm sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-8 font-display">
              Equipe de especialistas segmentada para:
            </h2>
          </div>
          <div
            ref={nichesGrid.ref}
            className={slideClass(nichesGrid.isVisible)}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-4 max-w-xs sm:max-w-3xl xl:max-w-5xl mx-auto">
              {[
                { label: "Médicos(as)", to: "/medicos" },
                { label: "Advogados(as)", to: "/advogados" },
                { label: "Dentistas", to: "/dentistas" },
                { label: "Nutricionistas", to: "/nutricionistas" },
                { label: "Clínicas de Estéticas", to: "/estetica" },
                { label: "Clínicas/Escritórios/Empresas", to: "/mei" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="px-2 py-1.5 sm:px-6 sm:py-3 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center hover:bg-accent/10 hover:border-accent/30 transition-colors"
                >
                  <span className="font-semibold text-[0.55rem] sm:text-base text-accent leading-tight text-center">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
