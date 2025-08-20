import { Meteors } from "@/components/ui/meteors";

const VisionSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            <span className="text-accent">Viva</span> do seu Negócio.{" "}
            <span className="text-accent">Tenha</span> a vida que sempre sonhou.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-accent">
                + Clientes
              </div>
              <p className="text-lg opacity-90">
                Estratégias comprovadas para atrair e converter mais leads qualificados
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-4xl font-bold text-accent">
                + Faturamento
              </div>
              <p className="text-lg opacity-90">
                Aumente suas vendas com campanhas otimizadas e funis de conversão eficazes
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-4xl font-bold text-accent">
                + Liberdade
              </div>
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