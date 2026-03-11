import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import geracaoLeadsBg from "@/assets/geracao-leads-bg.jpg";
import aumentoReceitaBg from "@/assets/aumento-receita-bg.jpg";
import estrategiaMarcaBg from "@/assets/estrategia-marca-bg.jpg";
import tecnologiaWebBg from "@/assets/tecnologia-web-bg.jpg";
import OptimizedImage from "@/components/OptimizedImage";

interface SolutionCardProps {
  title: string;
  description: string;
  features: string[];
  image?: string;
}

const SolutionCard = ({ title, description, features, image }: SolutionCardProps) => (
  <div className="group relative h-full">
    <div className="relative rounded-2xl bg-white border border-border/50 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 shadow-card hover:shadow-elegant h-full overflow-hidden">
      {image && (
        <div className="w-full h-40 overflow-hidden">
          <OptimizedImage
            src={image}
            alt={title}
            aspectRatio="16/7"
            placeholderColor="hsl(var(--muted))"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            containerClassName="w-full h-full"
          />
        </div>
      )}
      <div className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-3 font-display">{title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed text-sm">{description}</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-foreground/70">
              <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const SolutionsGrid = () => {
  const solutions = [
    {
      title: "Geração de Leads",
      image: geracaoLeadsBg,
      description: "Capture leads qualificados com estratégias comprovadas de inbound marketing.",
      features: [
        "Landing pages otimizadas",
        "Campanhas de captação",
        "Automação de marketing",
        "Lead scoring inteligente"
      ]
    },
    {
      title: "Aumento de Receita",
      image: aumentoReceitaBg,
      description: "Maximize seu ROI com campanhas de performance e otimização contínua.",
      features: [
        "Google Ads & Meta Ads",
        "Remarketing estratégico",
        "Análise de conversão",
        "Relatórios detalhados"
      ]
    },
    {
      title: "Estratégia de Marca",
      image: estrategiaMarcaBg,
      description: "Construa uma identidade visual que transmite autoridade e confiança.",
      features: [
        "Identidade visual completa",
        "Design para redes sociais",
        "Material institucional",
        "Guidelines da marca"
      ]
    },
    {
      title: "Tecnologia & Web",
      image: tecnologiaWebBg,
      description: "Soluções digitais modernas que impressionam e convertem visitantes.",
      features: [
        "Sites responsivos",
        "E-commerces completos",
        "Aplicativos web",
        "Integrações e APIs"
      ]
    }
  ];

  return (
    <section className="py-10 sm:py-14 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 rounded-full bg-space-900/10 text-space-900 text-sm font-medium mb-4">
            Metodologia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 font-display">
            Como fazemos sua marca{" "}
            <span className="gradient-text text-outline shimmer-dark">decolar</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas de marketing digital para impulsionar seu negócio ao próximo nível.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <SolutionCard 
              key={index}
              title={solution.title}
              description={solution.description}
              features={solution.features}
              image={solution.image}
            />
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="gradient-cta text-white border-0 shadow-glow hover:shadow-ignition transition-all duration-300 px-8 py-6 text-lg font-semibold group"
            asChild
          >
            <Link to="/precos">
              Ver Todos os Planos
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
