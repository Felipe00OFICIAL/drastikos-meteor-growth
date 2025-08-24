
import { GradientText } from "@/components/ui/gradient-text";

const VisionSection = () => {
  return (
    <section className="text-primary-foreground relative overflow-hidden bg-slate-50 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-8 lg:mb-12 text-zinc-950 px-4">
            <GradientText colors={["#ffaa40", "#9c40ff", "#ffaa40"]} animationSpeed={4} className="inline">
              <span className="text-zinc-950 font-bold">Viva</span>
            </GradientText>{" "}
            do seu Negócio.{" "}
            <GradientText colors={["#40ffaa", "#4079ff", "#40ffaa"]} animationSpeed={3} className="inline">
              <span className="text-zinc-950 font-bold">Tenha</span>
            </GradientText>{" "}
            a vida que sempre sonhou.
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-8 lg:mt-12 px-2">
            <div className="space-y-4 p-4 sm:p-6 rounded-2xl bg-white/50 backdrop-blur-sm">
              <GradientText colors={["#ff40aa", "#40aaff", "#ff40aa"]} animationSpeed={5} className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                + Clientes
              </GradientText>
              <p className="text-sm sm:text-base lg:text-lg opacity-90 text-zinc-950 leading-relaxed">
                Estratégias comprovadas para atrair e converter mais leads qualificados
              </p>
            </div>
            
            <div className="space-y-4 p-4 sm:p-6 rounded-2xl bg-white/50 backdrop-blur-sm">
              <GradientText colors={["#40ff80", "#8040ff", "#40ff80"]} animationSpeed={4} className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                + Faturamento
              </GradientText>
              <p className="text-sm sm:text-base lg:text-lg opacity-90 text-zinc-950 leading-relaxed">
                Aumente suas vendas com campanhas otimizadas e funis de conversão eficazes
              </p>
            </div>
            
            <div className="space-y-4 p-4 sm:p-6 rounded-2xl bg-white/50 backdrop-blur-sm sm:col-span-2 lg:col-span-1">
              <GradientText colors={["#ff8040", "#4080ff", "#ff8040"]} animationSpeed={6} className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                + Liberdade
              </GradientText>
              <p className="text-sm sm:text-base lg:text-lg opacity-90 text-zinc-950 leading-relaxed">
                Tenha mais tempo para focar no que realmente importa no seu negócio
              </p>
            </div>
          </div>

          {/* Imagem responsiva - Desktop e Mobile */}
          <div className="mt-12 lg:mt-16 px-2">
            {/* Imagem para Desktop */}
            <img 
              src="/lovable-uploads/f18a3bf3-d16c-4edd-97b2-b5abc00c9299.png" 
              alt="Aumente seu faturamento - Pacote completo de marketing digital" 
              className="mx-auto max-w-full h-auto rounded-lg shadow-lg hidden md:block" 
            />
            {/* Imagem para Mobile */}
            <img 
              src="/lovable-uploads/8aa46380-49e9-4972-b383-7ae94dcb1f13.png" 
              alt="Aumente seu faturamento - Pacote completo de marketing digital para mobile" 
              className="mx-auto max-w-full h-auto rounded-lg shadow-lg block md:hidden" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
