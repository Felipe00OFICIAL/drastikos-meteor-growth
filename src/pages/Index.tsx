import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import NicheHero from "@/components/NicheHero";
import Footer from "@/components/Footer";
import { advogadosTestimonials } from "@/data/advogados-testimonials";

// Below-the-fold sections are lazy-loaded to shrink the initial bundle.
const ProblemasSection = lazy(() => import("@/components/ProblemasSection"));
const MarcasImpactadasSection = lazy(() => import("@/components/MarcasImpactadasSection"));
const SocialProofSection = lazy(() => import("@/components/SocialProofSection"));
const PilaresSection = lazy(() => import("@/components/PilaresSection"));
const BlogContentSection = lazy(() => import("@/components/BlogContentSection"));
const JourneyTimeline = lazy(() => import("@/components/JourneyTimeline"));
const SegmentosAtuamosDark = lazy(() => import("@/components/SegmentosAtuamosDark"));
const ComparisonSection = lazy(() => import("@/components/ComparisonSection"));
const FundadoresSection = lazy(() => import("@/components/FundadoresSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const ComplianceSection = lazy(() => import("@/components/ComplianceSection"));
const TestimonialsCarousel = lazy(() => import("@/components/TestimonialsCarousel"));
const BlogAdvogadosSection = lazy(() => import("@/components/BlogAdvogadosSection"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const AlemDosCliquesSection = lazy(() => import("@/components/AlemDosCliquesSection"));
const IndicadoresSection = lazy(() => import("@/components/IndicadoresSection"));
const DiagnosticoEntrySection = lazy(() => import("@/components/DiagnosticoEntrySection"));
const FinalCTASection = lazy(() => import("@/components/FinalCTASection"));

const SectionFallback = () => <div className="min-h-[200px]" aria-hidden="true" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO
        title="Tráfego Pago e Marketing Jurídico | Drastikos"
        description="Gestão estratégica de tráfego pago para advogados e escritórios de advocacia. Google Ads, inteligência de dados e marketing orientado ao crescimento."
        path="/"
      />
      <div className="relative z-10">
        <Header />
        <main>
          {/* 01 — Hero */}
          <NicheHero
            specialty="Crescimento"
            eyebrowLabel="Marketing jurídico • Tráfego pago"
            title={<span>Seu escritório tem potencial para crescer.</span>}
            phrase={<>Seu marketing precisa <span className="font-editorial text-gold-stripe">acompanhar.</span></>}
            authorityText={<>Desenvolvemos estratégias de tráfego pago para escritórios de advocacia que querem atrair contatos mais qualificados, aproveitar melhor seus investimentos e criar novas oportunidades de crescimento. Com planejamento, gestão especializada e inteligência de dados, conectamos a presença digital do seu escritório aos seus objetivos comerciais.</>}
            ctaLabel="Solicitar diagnóstico de crescimento"
            ctaMessage="Olá! Quero solicitar um diagnóstico de crescimento para o meu escritório."
            helperText="Estratégias personalizadas para escritórios de advocacia, com atenção às normas profissionais e acompanhamento contínuo."
            ctaTrackingLabel="hero_cta_home"
            secondaryLabel="Conhecer nossos resultados"
            secondaryAnchor="cases"
            highlights={["Especialização em advocacia", "Gestão estratégica de tráfego pago", "Decisões orientadas por dados", "Atendimento consultivo"]}
          />}
            phrase={<>Sua <span className="font-editorial text-gold-stripe">presença digital</span> precisa demonstrar isso.</>}
            ctaLabel="Solicitar diagnóstico estratégico"
            ctaMessage="Olá! Quero solicitar um diagnóstico estratégico para o meu escritório."
            helperText="Uma conversa inicial para entender seu escritório, seus objetivos e suas oportunidades de melhoria."
            ctaTrackingLabel="hero_cta_home"
            secondaryLabel="Conhecer nossos projetos"
            secondaryAnchor="cases"
          />

          <Suspense fallback={<SectionFallback />}>
            {/* 02 — Problemas */}
            <div id="problema" className="scroll-mt-24"><ProblemasSection /></div>
            {/* 03 — Solução principal: tráfego pago */}
            <div id="solucoes" className="scroll-mt-24"><PilaresSection /></div>
            {/* 04 — Além dos cliques */}
            <AlemDosCliquesSection />
            {/* 05 — Cases */}
            <div id="cases" className="scroll-mt-24"><MarcasImpactadasSection /></div>
            <div className="py-2 sm:py-4 px-0"><SocialProofSection className="mx-3 sm:mx-[54px]" /></div>
            {/* 06 — Indicadores */}
            <div id="indicadores" className="scroll-mt-24"><IndicadoresSection /></div>
            {/* 07 — Metodologia */}
            <div id="metodologia" className="scroll-mt-24"><JourneyTimeline variant="institutional" /></div>
            {/* 08 — Serviços complementares */}
            <div id="servicos" className="scroll-mt-24"><BlogContentSection /></div>
            {/* 09 — Especialização */}
            <div id="especializacao" className="scroll-mt-24"><SegmentosAtuamosDark /></div>
            {/* 10 — Diferenciais */}
            <div id="diferenciais" className="scroll-mt-24"><ComparisonSection /></div>
            <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
            <ComplianceSection niche="advogados" />
            {/* 11 — Depoimentos */}
            <TestimonialsCarousel testimonials={advogadosTestimonials} heading={<span>A confiança se constrói ao longo do trabalho.</span>} />
            {/* 12 — Liderança */}
            <FundadoresSection />
            {/* 13 — FAQ */}
            <div id="faq" className="scroll-mt-24"><FAQSection niche="advogados" /></div>
            {/* 14 — Conteúdos */}
            <div id="conteudos" className="scroll-mt-24"><BlogAdvogadosSection /></div>
            {/* 15 — Diagnóstico */}
            <div id="formulario-entrada" className="scroll-mt-24"><DiagnosticoEntrySection /></div>
            {/* 16 — CTA final */}
            <div id="contato" className="scroll-mt-24"><FinalCTASection /></div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
