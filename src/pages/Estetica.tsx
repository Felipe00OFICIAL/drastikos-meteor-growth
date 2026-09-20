import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import FAQSection from "@/components/FAQSection";
import FundadoresSection from "@/components/FundadoresSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import SegmentosEstetica from "@/components/SegmentosEstetica";
import MarcasImpactadasSection from "@/components/MarcasImpactadasSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import NicheHero from "@/components/NicheHero";

import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";
import BlogContentSection from "@/components/BlogContentSection";
import BlogEsteticaSection from "@/components/BlogEsteticaSection";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const HERO_IMG = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=85";
const AUTHORITY_IMG = "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80";

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, lotei minha agenda de harmonização facial. Os pacientes chegam já decididos, sem pedir desconto.", name: "Dra. Amanda R.", area: "Harmonização Facial · São Paulo", initial: "A" },
  { quote: "Apesar da minha demora para escolher e ficar mudando o projeto, acredito que ficou perfeito. Vocês são uns dos melhores do mercado.", name: "Fernanda M.", area: "Clínica Estética Premium", initial: "F" },
  { quote: "A Drastikos transformou completamente nosso posicionamento. Hoje atraímos exatamente o público que queríamos.", name: "Juliana C.", area: "Estética Corporal · Campinas", initial: "J" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Estetica = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero um diagnóstico gratuito para minha clínica de estética."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing para Clínicas de Estética Premium | Drastikos"
        description="Posicionamento, tráfego e autoridade para clínicas de estética, harmonização facial e protocolos high ticket — sua agenda lotada de pacientes premium."
        path="/estetica"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing para Cl\u00ednicas de Est\u00e9tica", "description": "Atra\u00e7\u00e3o de pacientes premium para harmoniza\u00e7\u00e3o, bioestimulador e protocolos high ticket.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://lp.drastikos.com.br"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://lp.drastikos.com.br/estetica"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Estética"
        authorityText={<>Líderes na construção de autoridade e credibilidade para consultórios de alto padrão.</>}
        phrase={<>Sua clínica não precisa de mais seguidores. Precisa de pacientes <span className="text-gold-stripe">dispostos a pagar por transformação.</span></>}
        ctaMessage="Olá! Atuo com estética e quero atrair mais pacientes premium com a Drastikos."
      />


      <MarcasImpactadasSection niche="estetica" />

      <JourneyTimeline variant="healthcare" />

      <BlogContentSection />


      <WaveDivider flip color="hsl(var(--muted))" />


      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já cresceu"
        heading={<span>Clínicas que pararam de competir por preço — e passaram a ditar valor.</span>}
      />

      <SegmentosEstetica />

      <ComparisonSection />
      <FundadoresSection />
      <FAQSection niche="estetica" />

      <BlogEsteticaSection />

      {/* ===== CTA FINAL ===== */}
      <ComplianceSection niche="estetica" />

      <CTASection />

      <Footer />

    </main>
  );
};

export default Estetica;
