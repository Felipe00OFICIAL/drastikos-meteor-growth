import { TrendingUp, Megaphone, User, Target } from "lucide-react";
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
  <div className="relative rounded-xl md:rounded-2xl overflow-hidden mb-3 md:mb-6 max-w-6xl xl:max-w-7xl 2xl:max-w-[1400px] mx-auto border border-foreground/10 bg-card">
    <div className="grid grid-cols-2 items-center gap-0">
      <div className={`relative w-full h-full ${imageLeft ? "order-1" : "order-2"}`}>
        <OptimizedImage
          src={image}
          alt={imageAlt}
          aspectRatio="4/3"
          placeholderColor="hsl(0 0% 90%)"
          className="w-full h-full object-cover"
          containerClassName="w-full h-full"
        />
      </div>
      <div className={`p-2.5 sm:p-5 md:p-6 lg:p-8 relative z-10 ${imageLeft ? "order-2" : "order-1"}`}>
        <div className="inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg bg-accent/20 border border-accent/20 mb-1.5 sm:mb-3">
          <div className="text-accent [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-6 sm:[&>svg]:h-6">{icon}</div>
        </div>
        <h3 className="text-xs sm:text-lg md:text-xl lg:text-2xl font-bold text-foreground mb-1.5 sm:mb-3 md:mb-4 font-display leading-tight">
          {title} {titleHighlight}
        </h3>
        <p className="text-muted-foreground text-[0.65rem] sm:text-sm leading-snug sm:leading-relaxed mb-2 sm:mb-4 whitespace-pre-line">
          {description}
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-2.5 py-1 sm:px-4 sm:py-2 rounded-lg gradient-cta text-white font-semibold text-[0.65rem] sm:text-xs"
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
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4 font-display flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3">
            <span>Você procura mais</span>
            <span className="text-accent">Clientes ou Pacientes</span>
            <span>?</span>
          </h2>
        </div>

        <Banner icon={<User className="w-6 h-6" />} title="Criação de Websites que Geram" titleHighlight="Credibilidade e Novos Clientes" description="Ter um site profissional é essencial para transmitir credibilidade, ser encontrado no Google e transformar visitantes em clientes. Enquanto as redes sociais dependem de algoritmos, seu website é um ativo próprio que trabalha para sua empresa 24 horas por dia.\n\nNa Drastikos, criamos websites e landing pages rápidos, responsivos, otimizados para SEO e desenvolvidos para gerar resultados. Mais do que um site bonito, entregamos uma ferramenta estratégica para fortalecer sua marca, aumentar sua autoridade e impulsionar suas vendas." image={vendasOnline} imageAlt="Vendas Online - E-commerce e produtos" imageLeft={false} />
        <Banner icon={<Target className="w-6 h-6" />} title="Identidade" titleHighlight="Visual" description="Sua marca é a primeira impressão que o cliente terá da sua empresa. Uma identidade visual profissional transmite credibilidade, fortalece sua autoridade e faz seu negócio ser lembrado.\n\nNa Drastikos, criamos uma identidade visual exclusiva e estratégica, incluindo:\n\n• Logotipo profissional e exclusivo;\n• Papel timbrado, cartão de visita e pasta institucional;\n• Cartão digital para WhatsApp;\n• Artes de perfil e capa para Facebook, Instagram e YouTube." image={marketingImg} imageAlt="Identidade Visual - Logotipo e materiais institucionais" imageLeft={true} />
        <Banner icon={<TrendingUp className="w-6 h-6" />} title="Tráfego Pago -" titleHighlight="Google ADS e Meta ADS" description="Na Drastikos, cuidamos de todo o processo: planejamento, criação das campanhas, segmentação, monitoramento e otimização contínua. Cada investimento é analisado para entregar o melhor desempenho possível, reduzindo desperdícios e maximizando seus resultados.\n\nGoogle Ads: Seja encontrado por clientes que já estão pesquisando no Google e prontos para comprar.\n\nMeta Ads: Alcance milhares de pessoas no Instagram e Facebook com campanhas estratégicas que fortalecem sua marca e geram novas oportunidades de negócio." image={visitasImg} imageAlt="Tráfego Pago - Google ADS e Meta ADS" imageLeft={false} />
        <Banner icon={<Megaphone className="w-6 h-6" />} title="Gerenciamento de" titleHighlight="Conteúdo" description="Na Drastikos, transformamos suas redes sociais em uma poderosa ferramenta de vendas. Criamos conteúdos profissionais, artes exclusivas e estratégias personalizadas para fortalecer sua marca, aumentar sua autoridade e manter sua empresa sempre presente na mente do seu público.\n\nMais do que ganhar seguidores, nosso objetivo é gerar credibilidade, relacionamento e novas oportunidades de negócio, com uma comunicação estratégica e alinhada às melhores práticas do mercado." image={conteudoImg} imageAlt="Gerenciamento de Conteúdo - Redes sociais e mídia" imageLeft={true} />
      </div>
    </section>
  );
};

export default WhatYouLookingFor;
