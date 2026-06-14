import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import nossaHistoria from "@/assets/nossa-historia.jpg";
import nossaHistoriaIlustracao from "@/assets/nossa-historia-ilustracao.jpg";

import { AuroraBackground } from "@/components/ui/aurora-background";

const About = () => {
  const authorityStats = [
    { value: "7", label: "Anos de Mercado" },
    { value: "50+", label: "Especialistas" },
    { value: "+ 15", label: "Certificações" },
    { value: "98%", label: "Satisfação" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Sobre a Drastikos | Agência de Marketing Premium em SP" description="Conheça a Drastikos: a agência de marketing digital que combina criatividade, dados e tecnologia para impactar negócios como um meteoro." path="/sobre" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main>

        <section className="pt-16 pb-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-10 text-foreground">
              Nossa História
            </h2>
            <div className="max-w-4xl mx-auto mb-6 sm:mb-10">
              <img
                src={nossaHistoriaIlustracao}
                alt="Ilustração da trajetória da Drastikos: meteoro central e órbita de marcos"
                className="w-full h-auto"
                loading="lazy"
                width={1920}
                height={1080}
              />
            </div>
            <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-border bg-white">
              <img
                src={nossaHistoria}
                alt="Linha do tempo da Drastikos: marcos de 2019 a 2026"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="pt-8 pb-4">
          <div className="container mx-auto px-4">
            <h2 className="text-[clamp(0.95rem,4.8vw,1.5rem)] sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-16 flex flex-nowrap items-baseline justify-center gap-x-1.5 sm:gap-x-3 whitespace-nowrap">
              <span className="text-foreground">Autoridade de Quem</span>
              <span className="text-accent">Entende</span>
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

        <section className="py-8 sm:py-16">
          {/* Desktop: cards */}
          <div className="hidden md:block container mx-auto px-4">
            <div className="grid grid-cols-3 gap-6 max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto">
              {[
                { title: "Missão", text: "Democratizar o Marketing Digital de Alta Qualidade para Todos." },
                { title: "Visão", text: "Ser a Maior Startup de Marketing Digital da América Latina até 2030." },
                { title: "Compromissos", text: "Resultados Mensuráveis, Transparência Total e Relacionamento Duradouro com Nossos Clientes" },
              ].map((item, index) => (
                <div key={index} className="text-center p-8 rounded-2xl bg-background/80 border border-border">
                  <h3 className="text-2xl font-bold text-accent mb-3">{item.title}</h3>
                  <p className="text-base leading-relaxed text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Mobile: cards lado a lado */}
          <div className="md:hidden container mx-auto px-3">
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
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default About;
