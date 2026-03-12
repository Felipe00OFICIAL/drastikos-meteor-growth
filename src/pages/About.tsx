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
       <section className="py-16 relative overflow-hidden">
        <OptimizedImage
          src={nossaJornadaBg}
          alt=""
          placeholderColor="hsl(0 0% 0%)"
          className="absolute inset-0 w-full h-full object-contain"
          containerClassName="absolute inset-0 bg-black"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="text-white">Nossa Jornada</span>
          </h2>
          
          <div className="relative">
            {/* Zigzag line */}
            <div className="hidden md:block absolute left-0 right-0 top-1/2 -translate-y-1/2">
              <svg className="w-full h-32" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
                <path d="M0,60 L200,30 L400,90 L600,30 L800,90 L1000,30 L1200,60" stroke="hsl(16 100% 50%)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4 relative z-10">
              {timeline.map((item, index) => (
                <div key={index} className={`flex flex-col items-center text-center ${index % 2 === 0 ? 'md:-translate-y-8' : 'md:translate-y-8'} transition-transform`}>
                  <div className="w-3 h-3 bg-accent rounded-full mb-3 shadow-ignition"></div>
                  <span className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {item.year}
                  </span>
                  <h3 className="text-sm font-bold text-accent mb-1">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-xs max-w-[140px]">
                    {item.description}
                  </p>
                </div>
              ))}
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
