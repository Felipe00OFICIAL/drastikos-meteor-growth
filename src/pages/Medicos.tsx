import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import FAQSection from "@/components/FAQSection";
import FundadoresSection from "@/components/FundadoresSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import WhatsAppButton from "@/components/WhatsAppButton";
import SegmentosMedicos from "@/components/SegmentosMedicos";
import MarcasImpactadasSection from "@/components/MarcasImpactadasSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import NicheHero from "@/components/NicheHero";

import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";
import BlogContentSection from "@/components/BlogContentSection";
import BlogMedicosSection from "@/components/BlogMedicosSection";
import imgConsultorio from "@/assets/medicos/consultorio.webp";
import imgBurnout from "@/assets/medicos/burnout-medico.jpg";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const depoimentos = [
  { quote: "Em 45 dias, meu Google Meu Negócio passou a gerar 4 a 5 consultas novas por semana de pacientes que nunca me conheciam.", name: "Dr. Felipe A.", area: "Endocrinologia · SP", initial: "F" },
  { quote: "Sempre tive medo do CFM. A Drastikos cuidou de tudo dentro do CODAME. Hoje meu Instagram atrai pacientes toda semana.", name: "Dra. Camila R.", area: "Dermatologia · RJ", initial: "C" },
  { quote: "Reduzi plantões de 5 para 2 por mês sem perder renda. Melhor decisão da minha carreira.", name: "Dr. Marcos V.", area: "Cardiologia · Campinas", initial: "M" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Medicos = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero falar com um estrategista Drastikos para meu consultório."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing Digital para Médicos | Drastikos"
        description="Atraia pacientes particulares e construa autoridade médica com estratégias 100% dentro do CODAME/CFM."
        path="/medicos"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing Digital para M\u00e9dicos", "description": "Estrat\u00e9gias de marketing m\u00e9dico dentro do CODAME/CFM para atrair pacientes particulares e construir autoridade.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://lp.drastikos.com.br"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://lp.drastikos.com.br/medicos"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Médicos"
        authorityText={<>Líderes na construção de autoridade e credibilidade para consultórios de alto padrão.</>}
        phrase={<>Sua autoridade médica convertida em <span className="text-gold-stripe">pacientes particulares.</span></>}
        ctaMessage="Olá! Sou médico(a) e quero atrair pacientes particulares com a Drastikos."
      />


      <MarcasImpactadasSection niche="medicos" />

      <JourneyTimeline variant="healthcare" />

      <BlogContentSection />


      <WaveDivider flip color="hsl(var(--muted))" />


      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já cresceu"
        heading={<span>Médicos que saíram do convênio e nunca mais voltaram.</span>}
      />

      <SegmentosMedicos />

      <ComparisonSection />
      <FundadoresSection />
      <FAQSection niche="medicos" />

      {/* ===== CTA FINAL ===== */}
      <BlogMedicosSection />

      <ComplianceSection niche="medicos" />

      <CTASection />

      <Footer />

      <WhatsAppButton />
    </main>
  );
};

export default Medicos;
