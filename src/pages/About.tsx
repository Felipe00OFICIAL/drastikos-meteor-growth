import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";

import nossaHistoria from "@/assets/nossa-historia.webp";



const About = () => {
  const authorityStats = [
    { value: "7", label: "Anos de Mercado" },
    { value: "50+", label: "Especialistas" },
    { value: "+ 15", label: "Certificações" },
    { value: "98%", label: "Satisfação" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Sobre a Drastikos | Agência Especializada em Marketing Jurídico" description="Conheça a Drastikos: agência especializada em marketing jurídico para escritórios de advocacia, com estratégia, dados e execução." path="/sobre" />
      <div className="relative z-10">
        <Header />
        <main>

        <section className="section-pad">
          <div className="container-premium max-w-container">
            <h1 className="sr-only">Sobre a Drastikos: Autoridade em Marketing Digital</h1>
            <h2 className="text-h2 font-bold text-center mb-6 sm:mb-10 text-foreground">
              Nossa História
            </h2>
            <div className="max-w-container mx-auto rounded-2xl overflow-hidden border border-border bg-white">
              <img
                src={nossaHistoria}
                alt="Linha do tempo da Drastikos: marcos de 2019 a 2026"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container-premium max-w-container">
            <h2 className="text-h2 font-bold text-center mb-6 sm:mb-16 flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-x-1.5 sm:gap-x-3 sm:whitespace-nowrap">
              <span className="text-foreground">Autoridade de Quem</span>
              <span className="text-gold-stripe">Entende</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {authorityStats.map((stat, index) => (
                <div key={index} className="text-center card-pad bg-background/80 border border-border rounded-lg sm:rounded-2xl">
                  <div className="text-stat font-extrabold text-gold-stripe mb-1 sm:mb-4">{stat.value}</div>
                  <p className="text-aux text-muted-foreground font-medium leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          {/* Desktop: cards */}
          <div className="hidden md:block container-premium max-w-container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-container mx-auto">
              {[
                { title: "Missão", text: "Democratizar o Marketing Digital de Alta Qualidade para Todos." },
                { title: "Visão", text: "Ser a Maior Startup de Marketing Digital da América Latina até 2030." },
                { title: "Compromissos", text: "Resultados Mensuráveis, Transparência Total e Relacionamento Duradouro com Nossos Clientes" },
              ].map((item, index) => (
                <div key={index} className="text-center card-pad rounded-2xl bg-background/80 border border-border">
                  <h3 className="text-card-title font-bold text-gold-stripe mb-3">{item.title}</h3>
                  <p className="text-body text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Mobile: cards lado a lado */}
          <div className="md:hidden container-premium max-w-container">
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: "Missão", text: "Democratizar o marketing digital de alta qualidade" },
                { title: "Visão", text: "Ser a maior startup de marketing da América Latina" },
                { title: "Compromissos", text: "Resultados, transparência e relacionamento duradouro" },
              ].map((item, index) => (
                <div key={index} className="text-center card-pad rounded-lg bg-background/80 border border-border">
                  <h3 className="text-card-title font-bold text-gold-stripe mb-1">{item.title}</h3>
                  <p className="text-body text-foreground">{item.text}</p>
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
