import Header from "@/components/Header";
import Footer from "@/components/Footer";
import nossaJornadaBg from "@/assets/nossa-jornada-bg.png";
import OptimizedImage from "@/components/OptimizedImage";
import ImpactTimeline from "@/components/ImpactTimeline";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { useIsMobile } from "@/hooks/use-mobile";

const About = () => {
  const isMobile = useIsMobile();
  const authorityStats = [
    { value: "7", label: "Anos de Mercado" },
    { value: "50+", label: "Especialistas" },
    { value: "+ 15", label: "Certificações" },
    { value: "98%", label: "Satisfação" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />

        <section className="pt-16 pb-4">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 flex flex-wrap items-baseline justify-center gap-x-3">
              <span className="text-foreground">Nossa</span>
              <GooeyText texts={["Jornada", "História", "Trajetória", "Missão"]} className="text-accent" />
            </h2>
          </div>
          <div className="relative w-full">
            <OptimizedImage src={nossaJornadaBg} alt="Nossa Jornada Drastikos" placeholderColor="hsl(0 0% 95%)" className="w-full object-contain" containerClassName="w-full" />
            {/* Desktop: cards sobrepostos */}
            <div className="hidden md:flex absolute inset-0 items-center justify-center">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {[
                    { title: "Missão", text: "Democratizar o marketing digital de alta qualidade para empresas de todos os tamanhos" },
                    { title: "Visão", text: "Ser a maior e mais respeitada startup de marketing da América Latina até 2025" },
                    { title: "Compromissos", text: "Resultados mensuráveis, transparência total e relacionamento duradouro com nossos clientes" },
                  ].map((item, index) => (
                    <div key={index} className="text-center p-8 rounded-2xl bg-background/80 border border-border">
                      <h3 className="text-2xl font-bold text-accent mb-3">{item.title}</h3>
                      <p className="text-base leading-relaxed text-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Mobile: cards abaixo da foto, lado a lado */}
          <div className="md:hidden container mx-auto px-3 mt-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                { title: "Missão", text: "Democratizar o marketing digital de alta qualidade" },
                { title: "Visão", text: "Ser a maior startup de marketing da América Latina" },
                { title: "Compromissos", text: "Resultados, transparência e relacionamento duradouro" },
              ].map((item, index) => (
                <div key={index} className="text-center p-2 rounded-lg bg-background/80 border border-border">
                  <h3 className="text-xs font-bold text-accent mb-1">{item.title}</h3>
                  <p className="text-[10px] leading-snug text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ImpactTimeline />

        <section className="py-8 sm:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-[clamp(0.95rem,4.8vw,1.5rem)] sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-16 flex flex-nowrap items-baseline justify-center gap-x-1.5 sm:gap-x-3 whitespace-nowrap">
              <span className="text-foreground">Autoridade de Quem</span>
              {isMobile ? (
                <span className="text-accent">Entende</span>
              ) : (
                <GooeyText texts={["Entende", "Executa", "Entrega", "Domina"]} className="text-accent" />
              )}
            </h2>
            <div className="grid grid-cols-4 md:grid-cols-4 gap-2 sm:gap-8">
              {authorityStats.map((stat, index) => (
                <div key={index} className="text-center p-2 sm:p-8 bg-background/80 border border-border rounded-lg sm:rounded-2xl">
                  <div className="text-xl sm:text-4xl md:text-5xl font-bold text-accent mb-1 sm:mb-4">{stat.value}</div>
                  <p className="text-[0.65rem] sm:text-lg text-muted-foreground font-medium leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default About;
