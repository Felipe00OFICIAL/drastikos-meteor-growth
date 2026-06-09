import { TrendingUp, Megaphone, ShoppingCart, Target } from "lucide-react";
import { Link } from "react-router-dom";
import vendasOnline from "@/assets/mais-clientes-pacientes-v2.png";
import marketingImg from "@/assets/marketing-divulgacao.png";
import visitasImg from "@/assets/ampliacao-visitas.png";
import conteudoImg from "@/assets/gerenciamento-conteudo.png";
import OptimizedImage from "@/components/OptimizedImage";


interface BannerProps {
  icon: React.ReactNode;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLeft?: boolean;
}

const Banner = ({ icon, title, titleHighlight, description, image, imageAlt, imageLeft = false }: BannerProps) => (
  <div className="relative rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6 max-w-6xl xl:max-w-7xl 2xl:max-w-[1400px] mx-auto border border-foreground/10 bg-card">
    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-0">
      <div className={`relative w-full h-full ${imageLeft ? "order-1" : "order-1 md:order-2"}`}>
        <OptimizedImage
          src={image}
          alt={imageAlt}
          aspectRatio="4/3"
          placeholderColor="hsl(0 0% 90%)"
          className="w-full h-full object-cover"
          containerClassName="w-full h-full"
        />
      </div>
      <div className={`p-5 md:p-6 lg:p-8 relative z-10 ${imageLeft ? "order-2" : "order-2 md:order-1"}`}>
        <div className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg bg-accent/20 border border-accent/20 mb-3">
          <div className="text-accent">{icon}</div>
        </div>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground mb-3 md:mb-4 font-display">
          {title} {titleHighlight}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {description}
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-cta text-white font-semibold text-xs"
        >
          Saiba mais
        </Link>
      </div>
    </div>
  </div>

);

const WhatYouLookingFor = () => {
  return (
    <section className="relative py-3 sm:py-7">
      <div className="container mx-auto px-3 sm:px-6 relative z-10">
        <div className="text-center mb-4 sm:mb-8">
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-foreground/10 text-accent text-[0.65rem] sm:text-sm font-medium mb-2 sm:mb-4 border border-accent/20">
            Soluções Personalizadas
          </span>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4 font-display flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3">
            <span>Você procura mais</span>
            <span className="text-accent">Clientes ou Pacientes</span>
            <span>?</span>
          </h2>
        </div>

        <Banner icon={<ShoppingCart className="w-6 h-6" />} title="Mais Clientes e" titleHighlight="Mais Pacientes" description="Funis de conversão otimizados para transformar visitantes em clientes. Estratégias comprovadas para maximizar seu faturamento online." image={vendasOnline} imageAlt="Vendas Online - E-commerce e produtos" imageLeft={false} />
        <Banner icon={<Target className="w-6 h-6" />} title="Publicidade e" titleHighlight="Divulgação" description="Gestão de Tráfego Pago, Identidade Visual, Copywriting e Estratégias de Vendas. Posicione sua marca onde seu público está." image={marketingImg} imageAlt="Publicidade e Divulgação - Mídia e publicidade" imageLeft={true} />
        <Banner icon={<TrendingUp className="w-6 h-6" />} title="Ampliação de" titleHighlight="Visitas" description="Aumente o tráfego qualificado do seu site com estratégias de SEO e mídia paga. Mais visibilidade, mais oportunidades de negócio." image={visitasImg} imageAlt="Ampliação de Visitas - SEO e tráfego qualificado" imageLeft={false} />
        <Banner icon={<Megaphone className="w-6 h-6" />} title="Gerenciamento de" titleHighlight="Conteúdo" description="Conteúdo estratégico para redes sociais que engaja e converte sua audiência. Planejamento, criação e gestão completa das suas mídias." image={conteudoImg} imageAlt="Gerenciamento de Conteúdo - Redes sociais e mídia" imageLeft={true} />
      </div>
    </section>
  );
};

export default WhatYouLookingFor;
