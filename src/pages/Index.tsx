import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import NicheHero from "@/components/NicheHero";
import SocialProofSection from "@/components/SocialProofSection";
import Footer from "@/components/Footer";
import { advogadosTestimonials } from "@/data/advogados-testimonials";

// Below-the-fold sections are lazy-loaded to shrink the initial bundle.
const BlogContentSection = lazy(() => import("@/components/BlogContentSection"));
const JourneyTimeline = lazy(() => import("@/components/JourneyTimeline"));
const TestimonialsCarousel = lazy(() => import("@/components/TestimonialsCarousel"));
const ComparisonSection = lazy(() => import("@/components/ComparisonSection"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const FundadoresSection = lazy(() => import("@/components/FundadoresSection"));
const MarcasImpactadasSection = lazy(() => import("@/components/MarcasImpactadasSection"));
const SegmentosAtuamosDark = lazy(() => import("@/components/SegmentosAtuamosDark"));
const BlogAdvogadosSection = lazy(() => import("@/components/BlogAdvogadosSection"));
const ComplianceSection = lazy(() => import("@/components/ComplianceSection"));
const CTASection = lazy(() => import("@/components/CTASection"));

const SectionFallback = () => <div className="min-h-[200px]" aria-hidden="true" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO
        title="Drastikos | Marketing Digital em São Paulo"
        description="Agência de marketing digital em São Paulo: site, tráfego pago, social media e branding com time completo a partir de ​ ."
        path="/"
      />
      <div className="relative z-10">
        <Header />
        <main>
          <NicheHero
            specialty="Advogados"
            authorityText={<>Líderes na construção de autoridade e credibilidade para escritórios de alto padrão.</>}
            phrase={<>Seu escritório no <span className="text-gold-stripe">topo do Google</span>. <span className="font-editorial font-normal">Todos os dias.</span></>}
            ctaMessage="Olá! Sou advogado(a) e quero atrair mais clientes com a Drastikos."
            ctaTrackingLabel="hero_cta_home"
          />
          <div className="py-2 sm:py-4 px-0">
            <SocialProofSection className="mx-3 sm:mx-[54px]" />
          </div>
          <Suspense fallback={<SectionFallback />}>
            <MarcasImpactadasSection />
            <JourneyTimeline variant="institutional" />
            <TestimonialsCarousel
              testimonials={advogadosTestimonials}
              heading={<span>Depoimento dos nossos clientes</span>}
            />
            <SegmentosAtuamosDark />
            <BlogContentSection />
            <ComparisonSection />
            <FAQSection />
            <FundadoresSection />
            <BlogAdvogadosSection />
            <ComplianceSection niche="advogados" />
            <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
