import { TrendingUp, Megaphone, Globe, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

interface GoalCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const GoalCard = ({ icon, title, description, color }: GoalCardProps) => (
  <Link 
    to="/servicos"
    className="group relative p-6 sm:p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-glass cursor-pointer"
  >
    <div 
      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 ${color}`}
    >
      {icon}
    </div>
    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
      {title}
    </h3>
    <p className="text-muted-foreground leading-relaxed">
      {description}
    </p>
    <div className="mt-4 text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
      Saiba mais →
    </div>
  </Link>
);

const WhatYouLookingFor = () => {
  const goals = [
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      title: "Ampliação de Visitas",
      description: "Aumente o tráfego qualificado do seu site com estratégias de SEO e mídia paga.",
      color: "bg-gradient-to-br from-cyan-500 to-blue-600"
    },
    {
      icon: <Megaphone className="w-6 h-6 text-white" />,
      title: "Gerenciamento de Conteúdo",
      description: "Conteúdo estratégico para redes sociais que engaja e converte sua audiência.",
      color: "bg-gradient-to-br from-purple-500 to-pink-600"
    },
    {
      icon: <Globe className="w-6 h-6 text-white" />,
      title: "Presença Digital",
      description: "Construa uma marca forte e reconhecida em todos os canais digitais.",
      color: "bg-gradient-to-br from-emerald-500 to-teal-600"
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-white" />,
      title: "Aumento de Vendas",
      description: "Funis de conversão otimizados para transformar visitantes em clientes.",
      color: "bg-gradient-to-br from-orange-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Soluções Personalizadas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            O que você <span className="gradient-text">procura?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Identifique seu objetivo e descubra como podemos ajudar sua empresa a crescer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <GoalCard 
              key={index}
              icon={goal.icon}
              title={goal.title}
              description={goal.description}
              color={goal.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouLookingFor;
