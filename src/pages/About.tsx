import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import nossaJornadaBg from "@/assets/nossa-jornada-bg.png";
import OptimizedImage from "@/components/OptimizedImage";

const About = () => {
  const timeline = [{
    year: "2019",
    title: "Fundação",
    description: "Drastikos nasce com a missão de democratizar o marketing digital"
  }, {
    year: "2020",
    title: "Primeiro Marco",
    description: "100 Projetos realizados e mais de R$ 85 Mil de orçamentos economizados"
  }, {
    year: "2021",
    title: "Expansão",
    description: "Chegamos a 250 Projetos realizados e crescimento acelerado"
  }, {
    year: "2022",
    title: "Reconhecimento",
    description: "91% de Feedback Positivos"
  }, {
    year: "2023",
    title: "Investimento",
    description: "Ampliação e contratações para solidificação de resultados"
  }, {
    year: "2024",
    title: "Futuro",
    description: "Aquisição de novas tecnologias e + 300 Projetos realizados"
  }];
  const authorityStats = [{
    value: "50+",
    label: "Especialistas"
  }, {
    value: "15+",
    label: "Certificações"
  }, {
    value: "5",
    label: "Anos de Mercado"
  }, {
    value: "98%",
    label: "Satisfação"
  }];
  return <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-36 md:pb-24 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="gradient-hero text-primary-foreground border-0 shadow-elegant px-4 py-2 text-sm font-semibold mb-8">
            🏆 Maior STARTUP de Marketing do Brasil
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-hero bg-clip-text text-transparent">Sobre a Drastikos</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A história por trás da maior startup de marketing do Brasil e como chegamos até aqui
          </p>
        </div>
      </section>

      {/* Nossa Jornada */}
       <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="text-foreground">Nossa Jornada</span>
          </h2>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Grid layout: image center, years around */}
            <div className="grid grid-cols-3 grid-rows-3 gap-4 md:gap-6 items-center">
              {/* Left column: 2019 (top-left), 2020 (bottom-left) */}
              <div className="flex flex-col gap-8">
                <div className="text-center md:text-right">
                  <span className="text-2xl md:text-3xl font-bold text-foreground">{timeline[0].year}</span>
                  <h3 className="text-sm font-bold text-accent mt-1">{timeline[0].title}</h3>
                  <p className="text-muted-foreground text-xs mt-1">{timeline[0].description}</p>
                </div>
                <div className="text-center md:text-right">
                  <span className="text-2xl md:text-3xl font-bold text-foreground">{timeline[1].year}</span>
                  <h3 className="text-sm font-bold text-accent mt-1">{timeline[1].title}</h3>
                  <p className="text-muted-foreground text-xs mt-1">{timeline[1].description}</p>
                </div>
              </div>

              {/* Center: top items (2021, 2022, 2023) + image */}
              <div className="flex flex-col items-center gap-4 row-span-3">
                <div className="flex gap-4 md:gap-6 justify-center flex-wrap">
                  {[2, 3, 4].map((i) => (
                    <div key={i} className="text-center">
                      <span className="text-lg md:text-2xl font-bold text-foreground">{timeline[i].year}</span>
                      <h3 className="text-xs font-bold text-accent mt-1">{timeline[i].title}</h3>
                      <p className="text-muted-foreground text-[10px] mt-1 max-w-[120px]">{timeline[i].description}</p>
                    </div>
                  ))}
                </div>
                
                <OptimizedImage
                  src={nossaJornadaBg}
                  alt="Nossa Jornada Drastikos"
                  placeholderColor="hsl(0 0% 95%)"
                  className="w-full max-w-sm rounded-2xl shadow-elegant object-contain"
                  containerClassName="w-full flex justify-center"
                />
              </div>

              {/* Right column: 2024 */}
              <div className="flex flex-col justify-center">
                <div className="text-center md:text-left">
                  <span className="text-2xl md:text-3xl font-bold text-foreground">{timeline[5].year}</span>
                  <h3 className="text-sm font-bold text-accent mt-1">{timeline[5].title}</h3>
                  <p className="text-muted-foreground text-xs mt-1">{timeline[5].description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão, Compromissos */}
      <section className="py-16 text-primary-foreground bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-accent text-outline">Missão</h3>
              <p className="text-lg leading-relaxed text-zinc-950">
                Democratizar o marketing digital de alta qualidade para empresas de todos os tamanhos
              </p>
            </div>
            
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-accent text-outline">Visão</h3>
              <p className="text-lg leading-relaxed text-zinc-950">
                Ser a maior e mais respeitada startup de marketing da América Latina até 2025
              </p>
            </div>
            
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-accent text-outline">Compromissos</h3>
              <p className="text-lg leading-relaxed text-zinc-950">
                Resultados mensuráveis, transparência total e relacionamento duradouro com nossos clientes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Autoridade */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="gradient-hero bg-clip-text text-transparent">Autoridade de Quem Entende</span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {authorityStats.map((stat, index) => <div key={index} className="text-center p-8 gradient-card rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300 animate-float" style={{
            animationDelay: `${index * 0.2}s`
          }}>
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
