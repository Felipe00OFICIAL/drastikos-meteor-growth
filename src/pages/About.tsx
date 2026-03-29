import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import nossaJornadaBg from "@/assets/nossa-jornada-bg.png";
import OptimizedImage from "@/components/OptimizedImage";
import ImpactTimeline from "@/components/ImpactTimeline";

const About = () => {
  const authorityStats = [{
    value: "50+",
    label: "Especialistas"
  }, {
    value: "15+",
    label: "Certificações"
  }, {
    value: "7",
    label: "Anos de Mercado"
  }, {
    value: "98%",
    label: "Satisfação"
  }];
  return <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      













    

      {/* Nossa Jornada */}
       <section className="pt-16 pb-4 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-foreground">Nossa Jornada</span>
          </h2>
        </div>
          
        <div className="relative w-full">
          <OptimizedImage
            src={nossaJornadaBg}
            alt="Nossa Jornada Drastikos"
            placeholderColor="hsl(0 0% 95%)"
            className="w-full object-contain"
            containerClassName="w-full" />
          
          {/* Cards translúcidos sobre a imagem */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                {[
                  { title: "Missão", text: "Democratizar o marketing digital de alta qualidade para empresas de todos os tamanhos" },
                  { title: "Visão", text: "Ser a maior e mais respeitada startup de marketing da América Latina até 2025" },
                  { title: "Compromissos", text: "Resultados mensuráveis, transparência total e relacionamento duradouro com nossos clientes" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group text-center p-6 md:p-8 rounded-2xl backdrop-blur-md bg-background/10 border border-white/10 opacity-30 hover:opacity-100 hover:bg-background/80 hover:backdrop-blur-xl hover:shadow-glow transition-all duration-500 cursor-pointer"
                  >
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent transition-colors duration-500 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-white/70 group-hover:text-foreground transition-colors duration-500">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marcos de Impacto Timeline */}
      <ImpactTimeline />

      {/* Autoridade */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="gradient-hero bg-clip-text text-transparent">Autoridade de Quem Entende</span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {authorityStats.map((stat, index) => <div key={index} className="text-center p-8 gradient-card rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300">
                <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-4">
                  {stat.value}
                </div>
                <p className="text-lg text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default About;