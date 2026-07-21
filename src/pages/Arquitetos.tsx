import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import FAQSection from "@/components/FAQSection";
import FundadoresSection from "@/components/FundadoresSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import EspecialidadesArquitetura from "@/components/EspecialidadesArquitetura";
import NicheHero from "@/components/NicheHero";

import ResultadosSection from "@/components/ResultadosSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";
import BlogContentSection from "@/components/BlogContentSection";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const HERO_IMG = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85";
const AUTHORITY_IMG = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80";

const depoimentos = [
  { quote: "Em 60 dias fechei 3 projetos residenciais de alto padrão. Minha agenda deixou de depender só de indicação.", name: "Arq. Mariana R.", area: "Arquitetura Residencial · São Paulo", initial: "M" },
  { quote: "Tinha um Instagram bonito, mas não gerava reunião. A Drastikos reposicionou o escritório e hoje recebemos leads qualificados toda semana.", name: "Arq. Felipe M.", area: "Design de Interiores · Curitiba", initial: "F" },
  { quote: "Saímos de projetos pequenos para clientes que valorizam autoria. O ticket médio triplicou em 5 meses.", name: "Studio Horizon", area: "Arquitetura Comercial · Belo Horizonte", initial: "H" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Arquitetos = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero um diagnóstico gratuito para meu escritório de arquitetura."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing para Arquitetos e Escritórios Premium | Drastikos"
        description="Posicionamento, tráfego e autoridade para arquitetos, escritórios boutique e design de interiores. Atraia clientes de alto padrão e projetos high ticket."
        path="/arquitetos"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing para Arquitetos e Escrit\u00f3rios", "description": "Capta\u00e7\u00e3o de projetos autorais de alto padr\u00e3o com posicionamento boutique.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://lp.drastikos.com.br"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://lp.drastikos.com.br/arquitetos"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Arquitetos"
        authorityText={<>Líderes na construção de autoridade e credibilidade para escritórios de alto padrão.</>}
        phrase={<>Seu escritório não precisa de mais seguidores. Precisa de clientes <span className="text-gold-stripe">que valorizem projeto autoral.</span></>}
        ctaMessage="Olá! Sou arquiteto(a) e quero atrair clientes de alto padrão com a Drastikos."
      />


      <EspecialidadesArquitetura />

      <BlogContentSection />

      <ResultadosSection niche="arquitetos" />

      <WaveDivider flip color="hsl(var(--muted))" />


      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já cresceu"
        heading={<span>Escritórios que pararam de competir por preço — e passaram a ditar valor.</span>}
      />

      <ComparisonSection />
      <FAQSection niche="arquitetos" />
      <FundadoresSection />

      {/* ===== CTA FINAL ===== */}
      <ComplianceSection niche="arquitetos" />


      <CTASection />

      <Footer />

    </main>
  );
};

export default Arquitetos;
