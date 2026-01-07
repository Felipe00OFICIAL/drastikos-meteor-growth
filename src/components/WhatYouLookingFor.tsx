import { TrendingUp, Megaphone, Globe, ShoppingCart, Target } from "lucide-react";
import { Link } from "react-router-dom";

interface GoalCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const GoalCard = ({ icon, title, description }: GoalCardProps) => (
  <Link 
    to="/servicos"
    className="group relative p-6 sm:p-8 rounded-2xl glass-dark border border-white/10 hover:border-accent/40 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
  >
    {/* Glow on hover */}
    <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
    
    <div className="relative">
      {/* Icon */}
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-6 group-hover:border-accent/40 transition-colors">
        <div className="text-accent">
          {icon}
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors font-display">
        {title}
      </h3>
      <p className="text-white/50 leading-relaxed text-sm">
        {description}
      </p>
      
      {/* Arrow indicator */}
      <div className="mt-4 text-accent font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
        Saiba mais 
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </div>
  </Link>
);

const WhatYouLookingFor = () => {
  const goals = [
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: "Aumento de Vendas",
      description: "Funis de conversão otimizados para transformar visitantes em clientes."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Marketing e Divulgação",
      description: "Gestão de Tráfego Pago, Identidade Visual, Copywriting e Estratégias de Vendas."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Ampliação de Visitas",
      description: "Aumente o tráfego qualificado do seu site com estratégias de SEO e mídia paga."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Presença Digital",
      description: "Construa uma marca forte e reconhecida em todos os canais digitais."
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Gerenciamento de Conteúdo",
      description: "Conteúdo estratégico para redes sociais que engaja e converte sua audiência."
    }
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
      {/* Subtle texture */}
      <div className="absolute inset-0 bg-grid-dark opacity-20" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-dark text-accent text-sm font-medium mb-4 border border-accent/20">
            Soluções Personalizadas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Você está à procura de algum{" "}
            <span className="gradient-text-gold">desses objetivos...?</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Identifique seu objetivo e descubra como podemos ajudar sua empresa a crescer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {goals.map((goal, index) => (
            <GoalCard 
              key={index}
              icon={goal.icon}
              title={goal.title}
              description={goal.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouLookingFor;