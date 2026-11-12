import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import FundadoresSection from "@/components/FundadoresSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import SegmentosAtuamosDark from "@/components/SegmentosAtuamosDark";
import NicheHero from "@/components/NicheHero";
import MarcasImpactadasSection from "@/components/MarcasImpactadasSection";
import JourneyTimeline from "@/components/JourneyTimeline";

import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";
import BlogContentSection from "@/components/BlogContentSection";
import BlogAdvogadosSection from "@/components/BlogAdvogadosSection";
import FAQSection from "@/components/FAQSection";
import { advogadosTestimonials } from "@/data/advogados-testimonials";



import imgEscritorio from "@/assets/advogados/hero-predios.png";
import imgReuniao from "@/assets/advogados/estatua-justica.png";

import { getWhatsAppUrl } from "@/lib/tracking";

const waLink = (msg: string) => getWhatsAppUrl(msg);

const solucoes = [
  { n: "01", title: "Google Ads Jurídico", text: "Seus anúncios para quem busca ativamente \"advogado + [sua área]\" em SP. O cliente certo, na hora certa." },
  { n: "02", title: "Social Media com Autoridade", text: "Conteúdo ético e estratégico no Instagram que posiciona você como especialista — sem violar o Provimento 205/21." },
  { n: "03", title: "Site Profissional", text: "Presença digital que transmite credibilidade e converte visitantes em consultas agendadas." },
  { n: "04", title: "Google Meu Negócio", text: "Seu escritório no mapa para quem busca advogado perto de você. Mais ligações, mais consultas." },
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro da OAB",
];

const depoimentos = [
  { quote: "Em 45 dias com a Drastikos, começou a gerar em média 3 novos clientes por semana. E só de clientes que nunca me conheciam antes.", name: "Dr. Rafael M.", area: "Direito Trabalhista · SP", initial: "R" },
  { quote: "Aqui na minha cidade interior de SP tem muito coyote, mesmo denunciando não deu em nada. Com indicação de uma amiga que adoro o trabalho da Drastikos me passou o contato do Rodrigo. Um Amor de pessoa. Muito inteligente, visionário. Estou super grata, e agradeço por tudo. 5 Estrelas concerteza.", name: "Dra. Ana L.", area: "Direito de Família · SP", initial: "A" },
  { quote: "Aumentei meus honorários, porque agora o cliente já chega me vendo como especialista. A qualidade dos casos mudou completamente.", name: "Dr. Carlos V.", area: "Direito Tributário · SP", initial: "C" },
  { quote: "A implementação da nova estratégia de atendimento, aliada à introdução de ferramentas e à otimização dos fluxos de trabalho, proporcionou-nos ganhos significativos de produtividade. Consequentemente, logramos expandir nossa capacidade de análise e o volume de atendimentos diários, o que resultou em um incremento de 45% em nossa receita. A equipe da Drastikos demonstra excelência e comprometimento ímpares, sendo um verdadeiro diferencial em nossa trajetória.", name: "Luana A.", area: "Direito Empresarial", initial: "L" },
  { quote: "Inicialmente, hesitei em contratar os serviços, uma vez que atuo em um segmento altamente especializado e com reduzido número de oportunidades reais. O receio de investir sem a certeza do retorno financeiro era considerável. Contudo, fui positivamente surpreendida pela gestão personalizada e pela estratégia meticulosamente desenvolvida sob medida para minha realidade. O Rodrigo elaborou um funil de captação e uma campanha notavelmente eficazes, além de sugerir ferramentas e aprimoramentos cuja implementação, embora desafiadora, revelou-se extremamente proveitosa após sua consolidação. Os resultados obtidos superaram minhas expectativas. Recomendo veementemente os serviços da DRASTIKOS e agradeço a toda a equipe pelo empenho e dedicação.", name: "Lurdes W.", area: "Direito Ambiental e ESG", initial: "L" },
];


// Wave divider SVG
const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
        fill={color}
      />
    </svg>
  </div>
);


const Advogados = () => {
  const handleFinalCTA = () => {
    window.open(waLink("Olá! Quero um diagnóstico gratuito para meu escritório."), "_blank");
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO
        title="Marketing Digital para Advogados | Drastikos"
        description="Capte clientes qualificados para o seu escritório com tráfego pago, Google Meu Negócio e estratégias 100% dentro do Provimento 205/21 da OAB."
        path="/advogados"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing Jur\u00eddico para Advogados", "description": "Posicionamento de autoridade e capta\u00e7\u00e3o de clientes em conformidade com o Provimento 205 da OAB.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://lp.drastikos.com.br"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://lp.drastikos.com.br/advogados"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Advogados"
        authorityText={<>Líderes na construção de autoridade e credibilidade para escritórios de alto padrão.</>}
        phrase={<>Seu escritório no <span className="text-gold-stripe">topo do Google</span>. <span className="font-editorial font-normal">Todos os dias.</span></>}
        ctaMessage="Olá! Sou advogado(a) e quero atrair mais clientes com a Drastikos."
      />


      <MarcasImpactadasSection />

      <JourneyTimeline />

      

      <BlogContentSection />


      <WaveDivider flip color="hsl(var(--muted))" />


      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        heading={<span>Depoimento dos nossos clientes</span>}
        showCta={false}
      />

      <SegmentosAtuamosDark />



      <ComparisonSection />

      <FundadoresSection />

      <FAQSection niche="advogados" />


      <BlogAdvogadosSection />

      {/* ===== COMPLIANCE ===== */}
      <ComplianceSection niche="advogados" />

      <CTASection />

      <Footer />

    </main>
  );
};

export default Advogados;
