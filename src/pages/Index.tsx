import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import NicheHero from "@/components/NicheHero";
import Footer from "@/components/Footer";

// Below-the-fold sections are lazy-loaded to shrink the initial bundle.

const ComplianceSection = lazy(() => import("@/components/ComplianceSection"));
const FundadoresSection = lazy(() => import("@/components/FundadoresSection"));
const DrastikosStoryboard = lazy(() => import("@/components/DrastikosStoryboard"));
const ManifestoSection = lazy(() => import("@/components/redesign/ManifestoSection"));
const MosaicoEditorialSection = lazy(() => import("@/components/redesign/MosaicoEditorialSection"));
const DepoimentosColunasSection = lazy(() => import("@/components/redesign/DepoimentosColunasSection"));
const EscritoriosConfiamSection = lazy(() => import("@/components/redesign/EscritoriosConfiamSection"));
const ServicesHoverSection = lazy(() => import("@/components/ServicesHoverSection"));
const BlogAdvogadosSection = lazy(() => import("@/components/BlogAdvogadosSection"));

const SectionFallback = () => <div className="min-h-[200px]" aria-hidden="true" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-clip">
      <SEO
        title="Drastikos | Automação e IA para Escritórios de Advocacia"
        description="Automação com IA e tráfego pago para escritórios de advocacia. Atendimento 24h, CRM e anúncios no automático, dentro das regras da OAB."
        path="/"
      />
      <div className="relative z-10">
        <Header />
        <main>
          {/* 01 — Hero */}
          <NicheHero
            specialty="Seu escritório no AUTOMÁTICO."
            eyebrowLabel=""
            title={<>Você Advoga.<br />A IA na operação.</>}
            subtitle="4 agentes de IA trabalhando 24h para o seu escritório, pelo custo de um funcionário."
            pipelineLine="Atendimento | Comercial | Tráfego Pago | Social Media"
            helperText="+R$ 7M em honorários gerados · +7 anos de mercado"
            secondaryLabel="Ver resultados"
            secondaryAnchor="resultados"
            ctaLabel="Quero meu escritório no automático"
            ctaMessage="Olá! Quero solicitar um diagnóstico de crescimento para o meu escritório."
            ctaTrackingLabel="hero_cta_home"
            showStats={false}
          />

          <Suspense fallback={<SectionFallback />}>
            <EscritoriosConfiamSection />
            <ServicesHoverSection />
            {/* 04 — Storyboard de soluções */}
            <DrastikosStoryboard ctaLink="#formulario" offsetTop={84} />
            <ManifestoSection />
            <MosaicoEditorialSection />
            <ComplianceSection niche="advogados" />
            {/* 11 — Depoimentos */}
            <div id="resultados" className="scroll-mt-24"><DepoimentosColunasSection /></div>
            {/* 12 — FAQ */}
            <div id="faq" className="scroll-mt-24"><FundadoresSection /></div>
            {/* 14 — Conteúdos */}
            <div id="conteudos" className="scroll-mt-24"><BlogAdvogadosSection /></div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
