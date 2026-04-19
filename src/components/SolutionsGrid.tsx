import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import geracaoLeadsBg from "@/assets/geracao-leads-bg.jpg";
import aumentoReceitaBg from "@/assets/aumento-receita-bg.jpg";
import estrategiaMarcaBg from "@/assets/estrategia-marca-bg.jpg";
import tecnologiaWebBg from "@/assets/tecnologia-web-bg.jpg";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion";

const SolutionsGrid = () => {
  const solutions = [
    {
      id: 1,
      title: "Atraia mais Clientes",
      imageUrl: geracaoLeadsBg,
      description: "Capture leads qualificados com landing pages otimizadas, Campanhas de captação e automação de marketing.",
    },
    {
      id: 2,
      title: "Aumento de Receita",
      imageUrl: aumentoReceitaBg,
      imageClassName: "!object-contain scale-75 bg-background",
      description: "Maximize seu ROI com Google Ads, Meta Ads, Remarketing estratégico e relatórios detalhados de conversão.",
    },
    {
      id: 3,
      title: "Estratégia de Marca",
      imageUrl: estrategiaMarcaBg,
      description: "Construa uma identidade visual que transmite autoridade: design para redes sociais e guidelines da marca.",
    },
    {
      id: 4,
      title: "Tecnologia & Web",
      imageUrl: tecnologiaWebBg,
      description: "Sites responsivos, E-commerces completos, aplicativos web e integrações com APIs modernas.",
    },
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

        <div className="mb-12">
          <InteractiveImageAccordion items={solutions} defaultActiveIndex={0} />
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
