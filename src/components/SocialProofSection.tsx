import { useEffect, useState, useRef } from "react";

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}

const AnimatedCounter = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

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

  return <span ref={ref}>{count}</span>;
};

const StatItem = ({ value, suffix, label }: StatProps) => (
  <div className="text-center group">
    <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-2 font-display tracking-tight">
      <AnimatedCounter end={value} />
      <span className="gradient-text-gold">{suffix}</span>
    </div>
    <p className="text-white/50 font-medium text-sm sm:text-base tracking-wide uppercase">{label}</p>
  </div>
);

const SocialProofSection = () => {
  const stats = [
    { value: 10, suffix: "+", label: "Estados Atendidos" },
    { value: 300, suffix: "+", label: "Projetos Entregues" },
    { value: 150, suffix: "+", label: "Clientes Satisfeitos" },
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-30" />
      
      {/* Vertical light separators */}
      <div className="absolute inset-0 flex justify-around pointer-events-none">
        <div className="w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Resultados que <span className="gradient-text-gold">Impressionam</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Números que comprovam nossa excelência em transformar marcas e impulsionar negócios.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 lg:gap-16 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <StatItem 
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Especialidades */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-8 font-display">
            Especialista em marketing digital para:
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {["Médicos(as)", "Advogados(as)", "Dentistas", "Nutricionistas", "Clínicas de Estéticas"].map((item) => (
              <div
                key={item}
                className="px-6 py-3 rounded-lg bg-white/90 backdrop-blur-sm shadow-sm"
              >
                <span className="font-semibold text-sm sm:text-base" style={{ color: 'hsl(28, 100%, 54%)' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;