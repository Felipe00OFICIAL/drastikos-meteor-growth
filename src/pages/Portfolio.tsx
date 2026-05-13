import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Progress } from "@/components/ui/progress";
import { Cross, Scale, Smile, Compass, Leaf, User, Briefcase, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

import { AuroraBackground } from "@/components/ui/aurora-background";

const sectors = [
  { icon: Cross, title: "Especialidades Médicas", subtitle: "Oportunidade de Mercado: Alta", description: "Design focado em agendamento e autoridade técnica, respeitando as normas do CFM.", potential: 85, image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop", href: "/medicos" },
  { icon: Scale, title: "Direito & Advocacia", subtitle: "Foco: Credibilidade Jurídica", description: "Sites institucionais sóbrios e identidades visuais que transmitem segurança e ética.", potential: 80, image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop", href: "/advogados" },
  { icon: Smile, title: "Dentistas", subtitle: "Demanda Crescente: Muito Alta", description: "Estudos mostram um tráfego visual em redes sociais para aumentar sua demanda.", potential: 92, image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop", href: "/dentistas" },
  { icon: Compass, title: "Arquitetos", subtitle: "Portfólio Visual: Essencial", description: "Comunicação visual que eleve seu design e o diferencie no mercado.", potential: 78, image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop", href: "/arquitetos" },
  { icon: Leaf, title: "Nutricionistas", subtitle: "Saúde e Bem-Estar", description: "Plataforma que promove saúde, com agendamentos fáceis e clientes fiéis.", potential: 75, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop", href: "/nutricionistas" },
  { icon: User, title: "Clínicas de Estética", subtitle: "Saúde e Bem-Estar: Em Alta", description: "Aumento do marketing digital para procedimentos e fidelização de clientes.", potential: 90, image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&h=400&fit=crop", href: "/estetica" },
  { icon: Briefcase, title: "MEIs no Geral", subtitle: "Empreendedorismo: Em Expansão", description: "Soluções acessíveis de marketing digital para microempreendedores de todos os setores.", potential: 82, image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop", href: "/mei" },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Portfólio Drastikos | Cases de Marketing Digital" description="Veja cases reais de clientes Drastikos em saúde, jurídico, estética e mais — resultados concretos em tráfego pago e branding." path="/portfolio" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-16">
          <section className="container mx-auto px-4 mb-20">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-display">Portfólio</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed inline-flex items-center gap-2 flex-wrap justify-center">
                Confira nosso portfólio completo no nosso Instagram.
                <a
                  href="https://www.instagram.com/drastikos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Drastikos"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </p>
            </div>
          </section>

          <section className="container mx-auto px-4 mb-24">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4 font-display flex flex-wrap items-baseline justify-center gap-x-3"><span>Setores</span><span className="text-accent">Atendidos</span></h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">Expertise especializada para cada segmento do mercado</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
              {sectors.map((sector, index) => (
                <Link
                  to={sector.href}
                  key={index}
                  className="bg-background/80 backdrop-blur-sm rounded-xl border border-border overflow-hidden block transition-all duration-300 hover:border-accent hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label={`Ver página ${sector.title}`}
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={sector.image} alt={sector.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <sector.icon className="w-4 h-4 text-accent" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-sm font-bold text-foreground font-display leading-tight">{sector.title}</h3>
                    </div>
                    <p className="text-xs text-accent mb-2">{sector.subtitle}</p>
                    <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{sector.description}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-muted-foreground">Potencial</span>
                        <span className="text-accent font-medium">{sector.potential}%</span>
                      </div>
                      <Progress value={sector.potential} className="h-1.5 bg-foreground/10" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
