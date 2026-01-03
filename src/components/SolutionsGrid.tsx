import { Users, DollarSign, Palette, Cpu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const SolutionCard = ({ icon, title, description, features }: SolutionCardProps) => (
  <div className="group relative">
    {/* Glow effect */}
    <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
    
    {/* Card */}
    <div className="relative p-8 rounded-3xl glass border border-border/50 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass h-full">
      {/* Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-cta text-white mb-6 shadow-glow">
        {icon}
      </div>
      
      {/* Content */}
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      
      {/* Features */}
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-sm text-foreground/80">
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
      icon: <Users className="w-7 h-7" />,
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
      icon: <DollarSign className="w-7 h-7" />,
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
      icon: <Palette className="w-7 h-7" />,
      title: "Branding Premium",
      description: "Construa uma identidade visual que transmite autoridade e confiança.",
      features: [
        "Identidade visual completa",
        "Design para redes sociais",
        "Material institucional",
        "Guidelines da marca"
      ]
    },
    {
      icon: <Cpu className="w-7 h-7" />,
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
    <section className="py-20 sm:py-28 bg-secondary relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Nossas Soluções
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tudo que você precisa para <span className="gradient-text">crescer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas de marketing digital para impulsionar seu negócio ao próximo nível.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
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
            className="gradient-cta text-white border-0 shadow-glow hover:shadow-lg transition-all duration-300 px-8 py-6 text-lg font-semibold group"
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
