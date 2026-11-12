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
const FinalCTASection = lazy(() => import("@/components/FinalCTASection"));
const LeadQualificationForm = lazy(() => import("@/components/LeadQualificationForm"));

const SectionFallback = () => <div className="min-h-[200px]" aria-hidden="true" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO
        title="Agência de Marketing Jurídico para Advogados | Drastikos"
        description="Marketing jurídico para escritórios de advocacia. Estratégias de posicionamento, Google Ads, SEO, sites profissionais e automação para fortalecer sua presença digital."
        path="/"
      />
      <div className="relative z-10">
        <Header />
        <main>
          {/* 01 — Hero */}
          <NicheHero
            specialty="Advogados"
            eyebrowLabel="Marketing estratégico para"
            title={<span>Sua reputação foi construída com <span className="text-gold-stripe">conhecimento</span>.</span>}
            authorityText={<>Estratégias de marketing jurídico para escritórios de advocacia que desejam fortalecer sua autoridade, ampliar sua visibilidade e desenvolver novas oportunidades de negócio com consistência.</>}
            phrase={<>Sua <span className="font-editorial text-gold-stripe">presença digital</span> precisa demonstrar isso.</>}
            ctaLabel="Solicitar diagnóstico estratégico"
            ctaMessage="Olá! Quero solicitar um diagnóstico estratégico para o meu escritório."
            helperText="Uma conversa inicial para entender seu escritório, seus objetivos e suas oportunidades de melhoria."
            ctaTrackingLabel="hero_cta_home"
            secondaryLabel="Conhecer nossos projetos"
            secondaryAnchor="cases"
          />

          <Suspense fallback={<SectionFallback />}>
            {/* 02 — O problema */}
            <div id="problema" className="scroll-mt-24">
              <ProblemasSection />
            </div>

            {/* 03 — Provas e resultados */}
            <div id="cases" className="scroll-mt-24">
              <MarcasImpactadasSection />
            </div>
            <div className="py-2 sm:py-4 px-0">
              <SocialProofSection className="mx-3 sm:mx-[54px]" />
            </div>

            {/* 04 — Soluções estratégicas */}
            <div id="solucoes" className="scroll-mt-24">
              <PilaresSection />
            </div>
            <div id="servicos" className="scroll-mt-24">
              <BlogContentSection />
            </div>

            {/* 05 — Metodologia */}
            <div id="metodologia" className="scroll-mt-24">
              <JourneyTimeline variant="institutional" />
            </div>

            {/* 06 — Especialização jurídica */}
            <div id="especializacao" className="scroll-mt-24">
              <SegmentosAtuamosDark />
            </div>

            {/* 07 — Diferenciais e confiança */}
            <div id="diferenciais" className="scroll-mt-24">
              <ComparisonSection />
            </div>
            <FundadoresSection />
            <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
            <ComplianceSection niche="advogados" />
            <TestimonialsCarousel
              testimonials={advogadosTestimonials}
              heading={<span>Depoimento dos nossos clientes</span>}
            />

            {/* 08 — Conteúdos e objeções */}
            <div id="conteudos" className="scroll-mt-24">
              <BlogAdvogadosSection />
            </div>
            <div id="faq" className="scroll-mt-24">
              <FAQSection niche="advogados" />
            </div>

            {/* 09 — Conversão final */}
            <div id="contato" className="scroll-mt-24">
              <FinalCTASection />
              <LeadQualificationForm />
            </div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
