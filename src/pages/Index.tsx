import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import NicheHero from "@/components/NicheHero";
import Footer from "@/components/Footer";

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
const ServicosCardsSection = lazy(() => import("@/components/redesign/ServicosCardsSection"));
const ManifestoSection = lazy(() => import("@/components/redesign/ManifestoSection"));
const MosaicoEditorialSection = lazy(() => import("@/components/redesign/MosaicoEditorialSection"));
const DepoimentosColunasSection = lazy(() => import("@/components/redesign/DepoimentosColunasSection"));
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
            specialty="Advogados"
            eyebrowLabel="Tráfego pago para"
            title={<span>Sua próxima fase de crescimento começa com estratégia.</span>}
            phrase={<span className="font-editorial text-gold-stripe">Marketing para advocacia.</span>}
            authorityText={<>Tráfego pago e posicionamento para escritórios que querem crescer com direção.</>}
            ctaLabel="Fale com a Drastikos"
            ctaMessage="Olá! Quero solicitar um diagnóstico de crescimento para o meu escritório."
            ctaTrackingLabel="hero_cta_home"
            secondaryLabel="Conhecer nossos resultados"
            secondaryAnchor="cases"
            highlights={["Especialistas em advocacia", "Gestão estratégica", "Decisões baseadas em dados"]}
          />

          <Suspense fallback={<SectionFallback />}>
            {/* 02 — Problemas */}
            <div id="problema" className="scroll-mt-24"><ProblemasSection /></div>
            {/* 03 — Solução principal: tráfego pago */}
            <div id="solucoes" className="scroll-mt-24"><ServicosCardsSection /></div>
            <ManifestoSection />
            <PilaresSection />
            <MosaicoEditorialSection />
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
            <div id="resultados" className="scroll-mt-24"><DepoimentosColunasSection /></div>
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
