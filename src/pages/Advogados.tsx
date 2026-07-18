import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
const PromoPopup = lazy(() => import("@/components/PromoPopup"));
import EspecialidadesAdvocacia from "@/components/EspecialidadesAdvocacia";
import NicheHero from "@/components/NicheHero";
import BlogContentSection from "@/components/BlogContentSection";
import ResultadosSection from "@/components/ResultadosSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import SectionCTA from "@/components/SectionCTA";
import imgEscritorio from "@/assets/advogados/hero-predios.png";
import imgReuniao from "@/assets/advogados/estatua-justica.png";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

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
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing Jur\u00eddico para Advogados", "description": "Posicionamento de autoridade e capta\u00e7\u00e3o de clientes em conformidade com o Provimento 205 da OAB.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://drastikos-meteor-growth.lovable.app"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://drastikos-meteor-growth.lovable.app/advogados"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Advogados"
        authorityText={<>Líderes na construção de autoridade e credibilidade para escritórios de alto padrão.</>}
        phrase={<>Seu escritório no <span className="text-gold-stripe">topo do Google</span>. Todos os dias.</>}
        ctaMessage="Olá! Sou advogado(a) e quero atrair mais clientes com a Drastikos."
      />


      <EspecialidadesAdvocacia />

      <BlogContentSection />

      <ResultadosSection />

      <WaveDivider flip color="hsl(var(--muted))" />

      <ComparisonSection />

      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já escalonou"
        heading={<span>Advogados que saíram da espera para a estratégia.</span>}
        showCta={false}
      />

      {/* ===== TRUST INDICATORS — ligados aos depoimentos ===== */}
      <section className="relative overflow-hidden bg-[#0a0a0a] border-t border-white/[0.08]">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {[
              { stat: "16", suffix: "+", label: "Escritórios Atendidos" },
              { stat: "360", suffix: "+", label: "Advogados Atuantes" },
              { stat: "1", suffix: "º", label: "Escritório Atuando Internacionalmente" },
            ].map((item) => (
              <div
                key={item.label}
                className="group flex flex-col items-center justify-center text-center py-10 sm:py-14 lg:py-16 px-4 transition-colors duration-300 hover:bg-white/[0.03]"
              >
                <div className="flex items-baseline gap-0.5 leading-none mb-3">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
                    {item.stat}
                  </span>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gold-stripe">
                    {item.suffix}
                  </span>
                </div>
                <span className="text-[13px] sm:text-sm lg:text-base font-medium text-white/70 tracking-wide text-center max-w-[260px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA ligado aos depoimentos e números */}
          <div className="max-w-7xl mx-auto pb-10 sm:pb-14 lg:pb-16">
            <SectionCTA
              label="Quero ser o próximo case"
              message="Olá! Vi os resultados de escritórios de advocacia com a Drastikos e quero ser o próximo case."
              trackLabel="cta_depoimentos_advogados"
            />
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL — bg image ===== */}
      <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgReuniao}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-12 relative z-10 text-center">
          <h2 className="text-[24px] leading-snug sm:text-3xl lg:text-5xl font-bold text-white lg:leading-tight mb-3 sm:mb-5">
            Pronto para ter <span className="text-gold-stripe">causas chegando todo dia?</span>
          </h2>
          <p className="text-[14px] sm:text-base lg:text-lg text-white/80 mb-6 sm:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito do seu escritório.
          </p>
          {/* CTA removido a pedido do cliente */}
        </div>
      </section>

      <CTASection />

      <Footer />

      <Suspense fallback={null}><PromoPopup /></Suspense>
    </main>
  );
};

export default Advogados;
