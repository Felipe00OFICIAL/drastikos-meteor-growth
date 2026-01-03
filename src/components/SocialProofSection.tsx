import { useEffect, useState, useRef } from "react";
import { TrendingUp, Users, Award, Target } from "lucide-react";

interface StatProps {
  value: string;
  label: string;
  icon: React.ReactNode;
  suffix?: string;
}

const AnimatedCounter = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <div ref={ref}>{count}</div>;
};

const StatCard = ({ value, label, icon, suffix = "" }: StatProps) => (
  <div className="relative group">
    <div className="absolute inset-0 bg-accent/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative p-8 rounded-2xl bg-card shadow-card hover:shadow-glass transition-all duration-300 border border-border/50 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl gradient-cta text-white mb-4">
        {icon}
      </div>
      <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2 flex items-center justify-center gap-1">
        <AnimatedCounter end={parseInt(value.replace(/\D/g, ''))} />
        <span>{suffix}</span>
      </div>
      <p className="text-muted-foreground font-medium">{label}</p>
    </div>
  </div>
);

const SocialProofSection = () => {
  const stats = [
    {
      value: "9000",
      suffix: "+",
      label: "Projetos Realizados",
      icon: <Target className="w-6 h-6" />
    },
    {
      value: "400",
      suffix: "K+",
      label: "Orçamento Economizado",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      value: "98",
      suffix: "%",
      label: "Clientes Satisfeitos",
      icon: <Award className="w-6 h-6" />
    },
    {
      value: "150",
      suffix: "+",
      label: "Clientes Ativos",
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Resultados que <span className="gradient-text">Impressionam</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Números que comprovam nossa excelência em transformar marcas e impulsionar negócios.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard 
              key={index} 
              value={stat.value} 
              label={stat.label} 
              icon={stat.icon}
              suffix={stat.suffix}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
