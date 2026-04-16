import { Button } from "@/components/ui/button"; 
import { Link } from "react-router-dom";
import geracaoLeadsBg from "@/assets/geracao-leads-bg.jpg";
import aumentoReceitaBg from "@/assets/aumento-receita-bg.jpg";
import estrategiaMarcaBg from "@/assets/estrategia-marca-bg.jpg";
import tecnologiaWebBg from "@/assets/tecnologia-web-bg.jpg";
import OptimizedImage from "@/components/OptimizedImage";
import { GooeyText } from "@/components/ui/gooey-text-morphing";

interface SolutionCardProps {
  title: string;
  description: string;
  features: string[];
  image?: string;
}

const SolutionCard = ({ title, description, features, image }: SolutionCardProps) => (
  <div className="relative h-full">
    <div className="relative rounded-2xl bg-foreground/5 border border-foreground/10 h-full overflow-hidden">
      {image && (
        <div className="w-full h-40 overflow-hidden">
          <OptimizedImage src={image} alt={title} aspectRatio="16/7" placeholderColor="hsl(0 0% 90%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
        </div>
      )}
      <div className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-3 font-display">{title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed text-sm">{description}</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const SolutionsGrid = () => {
  const solutions = [
    { title: "Atraia mais Clientes", image: geracaoLeadsBg, description: "Capture leads qualificados com estratégias comprovadas de inbound marketing.", features: ["Landing pages otimizadas", "Campanhas de captação", "Automação de marketing", "Lead scoring inteligente"] },
    { title: "Aumento de Receita", image: aumentoReceitaBg, description: "Maximize seu ROI com campanhas de performance e otimização contínua.", features: ["Google Ads & Meta Ads", "Remarketing estratégico", "Análise de conversão", "Relatórios detalhados"] },
    { title: "Estratégia de Marca", image: estrategiaMarcaBg, description: "Construa uma identidade visual que transmite autoridade e confiança.", features: ["Identidade visual completa", "Design para redes sociais", "Material institucional", "Guidelines da marca"] },
    { title: "Tecnologia & Web", image: tecnologiaWebBg, description: "Soluções digitais modernas que impressionam e convertem visitantes.", features: ["Sites responsivos", "E-commerces completos", "Aplicativos web", "Integrações e APIs"] },
  ];

  return (
    <section className="py-10 sm:py-14 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 rounded-full bg-foreground/10 text-foreground text-sm font-medium mb-4">
            Metodologia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 font-display flex flex-wrap items-baseline justify-center gap-x-3">
            <span>Como fazemos sua marca</span>
            <GooeyText
              texts={["Decolar", "Crescer", "Escalar", "Converter"]}
              className="text-accent"
            />
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} title={solution.title} description={solution.description} features={solution.features} image={solution.image} />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="gradient-cta text-white border-0 px-8 py-6 text-lg font-semibold" asChild>
            <Link to="/precos">Ver Todos os Planos</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
