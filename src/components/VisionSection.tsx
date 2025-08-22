
import { GradientText } from "@/components/ui/gradient-text";
const VisionSection = () => {
  return <section className="text-primary-foreground relative overflow-hidden bg-slate-50 mx-0 px-0 my-0 py-0">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-50">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8 text-zinc-950">
            <GradientText colors={["#ffaa40", "#9c40ff", "#ffaa40"]} animationSpeed={4} className="inline">
              <span className="text-zinc-950 font-bold">Viva</span>
            </GradientText>{" "}
            do seu Negócio.{" "}
            <GradientText colors={["#40ffaa", "#4079ff", "#40ffaa"]} animationSpeed={3} className="inline">
              <span className="text-zinc-950 font-bold">Tenha</span>
            </GradientText>{" "}
            a vida que sempre sonhou.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-4">
              <GradientText colors={["#ff40aa", "#40aaff", "#ff40aa"]} animationSpeed={5} className="text-4xl font-bold">
                + Clientes
              </GradientText>
              <p className="text-lg opacity-90 text-zinc-950">
                Estratégias comprovadas para atrair e converter mais leads qualificados
              </p>
            </div>
            
            <div className="space-y-4">
              <GradientText colors={["#40ff80", "#8040ff", "#40ff80"]} animationSpeed={4} className="text-4xl font-bold">
                + Faturamento
              </GradientText>
              <p className="text-lg opacity-90 text-zinc-950">
                Aumente suas vendas com campanhas otimizadas e funis de conversão eficazes
              </p>
            </div>
            
            <div className="space-y-4">
              <GradientText colors={["#ff8040", "#4080ff", "#ff8040"]} animationSpeed={6} className="text-4xl font-bold">
                + Liberdade
              </GradientText>
              <p className="text-lg opacity-90 text-zinc-950">
                Tenha mais tempo para focar no que realmente importa no seu negócio
              </p>
            </div>
          </div>

          {/* Imagem responsiva - Desktop e Mobile */}
          <div className="mt-16">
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
    </section>;
};
export default VisionSection;
