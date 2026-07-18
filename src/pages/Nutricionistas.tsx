import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
const PromoPopup = lazy(() => import("@/components/PromoPopup"));
import EspecialidadesNutricao from "@/components/EspecialidadesNutricao";
import NicheHero from "@/components/NicheHero";
import BlogContentSection from "@/components/BlogContentSection";
import ResultadosSection from "@/components/ResultadosSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const HERO_IMG = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=85";
const AUTHORITY_IMG = "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80";

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, fechei 4 programas de acompanhamento de 6 meses. Hoje minha agenda é previsível, não depende mais de indicação.", name: "Nutri. Juliana F.", area: "Nutrição Esportiva · São Paulo", initial: "J" },
  { quote: "Tinha medo de fazer anúncios e infringir o CFN. A Drastikos criou toda a estratégia dentro da Resolução 599. Hoje meu Instagram converte seguidoras em pacientes toda semana.", name: "Nutri. Beatriz M.", area: "Nutrição Clínica · Campinas", initial: "B" },
  { quote: "Lancei meu programa high ticket com a estratégia da Drastikos. Fechei 6 vagas em 3 semanas. Nunca imaginei que teria fila de espera.", name: "Nutri. Carolina R.", area: "Nutrição Estética · Belo Horizonte", initial: "C" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Nutricionistas = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero um diagnóstico gratuito para meu consultório de nutrição."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing para Nutricionistas | Drastikos"
        description="Posicionamento, tráfego e autoridade para nutricionistas — agenda lotada de pacientes que valorizam acompanhamento, 100% dentro da Resolução 599 do CFN."
        path="/nutricionistas"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing para Nutricionistas", "description": "Programas high ticket e capta\u00e7\u00e3o de pacientes dentro da Resolu\u00e7\u00e3o 599 do CFN.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://drastikos-meteor-growth.lovable.app"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://drastikos-meteor-growth.lovable.app/nutricionistas"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Nutricionistas"
        authorityText={<>Líderes na construção de autoridade e credibilidade para consultórios de alto padrão.</>}
        phrase={<>Seu consultório não precisa de mais seguidores. Precisa de pacientes <span className="text-gold-stripe">dispostos a pagar por transformação.</span></>}
        ctaMessage="Olá! Sou nutricionista e quero atrair pacientes particulares com a Drastikos."
      />


      <EspecialidadesNutricao />

      <BlogContentSection />

      <ResultadosSection />

      <WaveDivider flip color="hsl(var(--muted))" />

      <ComparisonSection />

      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já cresceu"
        heading={<span>Nutricionistas que pararam de competir por preço — e passaram a vender programas.</span>}
      />

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={AUTHORITY_IMG}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-12 relative z-10 text-center">
          <h2 className="text-[24px] leading-snug sm:text-3xl lg:text-5xl font-bold text-white lg:leading-tight mb-3 sm:mb-5">
            Pronto para encher a agenda de <span className="text-gold-stripe">pacientes que valorizam acompanhamento?</span>
          </h2>
          <p className="text-[14px] sm:text-base lg:text-lg text-white/80 mb-6 sm:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito do seu consultório.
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

export default Nutricionistas;
