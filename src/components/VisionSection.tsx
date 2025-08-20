import { Meteors } from "@/components/ui/meteors";
import { GradientText } from "@/components/ui/gradient-text";

const VisionSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            <GradientText 
              colors={["#ffaa40", "#9c40ff", "#ffaa40"]}
              animationSpeed={4}
              className="inline"
            >
              <span className="text-accent">Viva</span>
            </GradientText>{" "}
            do seu Negócio.{" "}
            <GradientText 
              colors={["#40ffaa", "#4079ff", "#40ffaa"]}
              animationSpeed={3}
              className="inline"
            >
              <span className="text-accent">Tenha</span>
            </GradientText>{" "}
            a vida que sempre sonhou.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-4">
              <GradientText 
                colors={["#ff40aa", "#40aaff", "#ff40aa"]}
                animationSpeed={5}
                className="text-4xl font-bold"
              >
                + Clientes
              </GradientText>
              <p className="text-lg opacity-90">
                Estratégias comprovadas para atrair e converter mais leads qualificados
              </p>
            </div>
            
            <div className="space-y-4">
              <GradientText 
                colors={["#40ff80", "#8040ff", "#40ff80"]}
                animationSpeed={4}
                className="text-4xl font-bold"
              >
                + Faturamento
              </GradientText>
              <p className="text-lg opacity-90">
                Aumente suas vendas com campanhas otimizadas e funis de conversão eficazes
              </p>
            </div>
            
            <div className="space-y-4">
              <GradientText 
                colors={["#ff8040", "#4080ff", "#ff8040"]}
                animationSpeed={6}
                className="text-4xl font-bold"
              >
                + Liberdade
              </GradientText>
              <p className="text-lg opacity-90">
                Tenha mais tempo para focar no que realmente importa no seu negócio
              </p>
            </div>
          </div>
        </div>
      </div>
      <Meteors number={30} />
    </section>
  );
};

export default VisionSection;