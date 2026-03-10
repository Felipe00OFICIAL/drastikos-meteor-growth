import { DollarSign, Lightbulb, Cpu, ArrowRight } from "lucide-react";
import geracaoLeadsImg from "@/assets/geracao-leads.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const SolutionCard = ({ icon, title, description, features }: SolutionCardProps) => (
  <div className="group relative h-full">
    {/* Card */}
    <div className="relative p-8 rounded-2xl bg-white border border-border/50 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 shadow-card hover:shadow-elegant h-full">
      {/* Icon */}
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-space-900 text-white mb-6">
        {icon}
      </div>
      
      {/* Content */}
      <h3 className="text-xl font-bold text-foreground mb-3 font-display">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed text-sm">{description}</p>
      
      {/* Features */}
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
);

const SolutionsGrid = () => {
  const solutions = [
    {
      icon: <img src={geracaoLeadsImg} alt="Geração de Leads" className="w-6 h-6 rounded object-cover" />,
      title: "Geração de Leads",
      description: "Capture leads qualificados com estratégias comprovadas de inbound marketing.",
      features: [
        "Landing pages otimizadas",
        "Campanhas de captação",
        "Automação de marketing",
        "Lead scoring inteligente"
      ]
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Aumento de Receita",
      description: "Maximize seu ROI com campanhas de performance e otimização contínua.",
      features: [
        "Google Ads & Meta Ads",
        "Remarketing estratégico",
        "Análise de conversão",
        "Relatórios detalhados"
      ]
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Estratégia de Marca",
      description: "Construa uma identidade visual que transmite autoridade e confiança.",
      features: [
        "Identidade visual completa",
        "Design para redes sociais",
        "Material institucional",
        "Guidelines da marca"
      ]
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Tecnologia & Web",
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
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 rounded-full bg-space-900/10 text-space-900 text-sm font-medium mb-4">
            Metodologia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 font-display">
            Como fazemos sua marca{" "}
            <span className="gradient-text text-outline">decolar</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas de marketing digital para impulsionar seu negócio ao próximo nível.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <SolutionCard 
              key={index}
              icon={solution.icon}
              title={solution.title}
              description={solution.description}
              features={solution.features}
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