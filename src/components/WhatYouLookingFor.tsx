import { TrendingUp, Megaphone, ShoppingCart, Target, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import vendasOnline from "@/assets/vendas-online.png";
import marketingImg from "@/assets/marketing-divulgacao.png";
import visitasImg from "@/assets/ampliacao-visitas.png";
import conteudoImg from "@/assets/gerenciamento-conteudo.png";

interface GoalCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const GoalCard = ({ icon, title, description }: GoalCardProps) => (
  <Link
    to="/servicos"
    className="group relative p-6 rounded-2xl glass-dark border border-white/10 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
  >
    <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
    <div className="relative">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-4 group-hover:border-accent/40 transition-colors">
        <div className="text-accent">{icon}</div>
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors font-display">
        {title}
      </h3>
      <p className="text-white/50 leading-relaxed text-sm">{description}</p>
      <div className="mt-3 text-accent font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
        Saiba mais
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </div>
  </Link>
);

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
  <div className="relative rounded-3xl overflow-hidden mb-8 max-w-6xl mx-auto border border-white/10">
    <div className={`grid md:grid-cols-2 items-center ${imageLeft ? "" : "md:[direction:rtl]"}`}>
      {/* Imagem */}
      <div className={`relative h-full min-h-[300px] md:min-h-[400px] ${imageLeft ? "order-1" : "order-2 md:order-1"}`}>
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Texto */}
      <div className={`p-8 sm:p-12 lg:p-16 relative z-10 ${imageLeft ? "order-2" : "order-1 md:order-2"} [direction:ltr]`}>
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-6">
          <div className="text-accent">{icon}</div>
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 font-display">
          {title} <span className="gradient-text-gold">{titleHighlight}</span>
        </h3>
        <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-6">
          {description}
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-cta text-white font-semibold text-sm hover:shadow-glow transition-all duration-300 group"
        >
          Saiba mais
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  </div>
);

const WhatYouLookingFor = () => {
  const smallGoals = [
    {
      icon: <Megaphone className="w-5 h-5" />,
      title: "Gerenciamento de Conteúdo",
      description: "Conteúdo estratégico para redes sociais que engaja e converte sua audiência."
    }
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
      <div className="absolute inset-0 bg-grid-dark opacity-20 my-[110px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-dark text-accent text-sm font-medium mb-4 border border-accent/20">
            Soluções Personalizadas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
            Você está à procura de algum{" "}
            <span className="gradient-text-gold">desses objetivos...?</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Identifique seu objetivo e descubra como podemos ajudar sua empresa a crescer.
          </p>
        </div>

        {/* Banner 1 - Aumento de Vendas (imagem direita, texto esquerda) */}
        <Banner
          icon={<ShoppingCart className="w-6 h-6" />}
          title="Aumento de"
          titleHighlight="Vendas"
          description="Funis de conversão otimizados para transformar visitantes em clientes. Estratégias comprovadas para maximizar seu faturamento online."
          image={vendasOnline}
          imageAlt="Vendas Online - E-commerce e produtos"
          imageLeft={false}
        />

        {/* Banner 2 - Marketing e Divulgação (imagem esquerda, texto direita) */}
        <Banner
          icon={<Target className="w-6 h-6" />}
          title="Marketing e"
          titleHighlight="Divulgação"
          description="Gestão de Tráfego Pago, Identidade Visual, Copywriting e Estratégias de Vendas. Posicione sua marca onde seu público está."
          image={marketingImg}
          imageAlt="Marketing e Divulgação - Mídia e publicidade"
          imageLeft={true}
        />

        {/* Banner 3 - Ampliação de Visitas (imagem direita, texto esquerda) */}
        <Banner
          icon={<TrendingUp className="w-6 h-6" />}
          title="Ampliação de"
          titleHighlight="Visitas"
          description="Aumente o tráfego qualificado do seu site com estratégias de SEO e mídia paga. Mais visibilidade, mais oportunidades de negócio."
          image={visitasImg}
          imageAlt="Ampliação de Visitas - SEO e tráfego qualificado"
          imageLeft={false}
        />

        {/* Banner 4 - Gerenciamento de Conteúdo (imagem esquerda, texto direita) */}
        <Banner
          icon={<Megaphone className="w-6 h-6" />}
          title="Gerenciamento de"
          titleHighlight="Conteúdo"
          description="Conteúdo estratégico para redes sociais que engaja e converte sua audiência. Planejamento, criação e gestão completa das suas mídias."
          image={conteudoImg}
          imageAlt="Gerenciamento de Conteúdo - Redes sociais e mídia"
          imageLeft={true}
        />

      </div>
    </section>
  );
};

export default WhatYouLookingFor;
