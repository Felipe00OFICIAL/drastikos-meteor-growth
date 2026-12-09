import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import NicheHero from "@/components/NicheHero";
import Footer from "@/components/Footer";
import heroLawFirmLogos from "@/assets/hero-law-firm-medallions.png.asset.json";

// Below-the-fold sections are lazy-loaded to shrink the initial bundle.
const MarcasImpactadasSection = lazy(() => import("@/components/MarcasImpactadasSection"));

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
            title={<span>MAIS CLIENTES.</span>}
            aboveTitleImage={heroLawFirmLogos.url}
            aboveTitleImageAlt="Medalhões circulares com os logos de escritórios de advocacia clientes da Drastikos"
            aboveTitleSide={
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[22px] sm:text-[25px] text-charcoal sm:whitespace-nowrap">
                  Escritórios que confiam em nós
                </span>
                <span className="mt-1 text-[10px] sm:text-xs lg:text-[13px] font-bold uppercase tracking-[0.12em] text-charcoal/60">
                  Automação com IA para escritórios de advocacia
                </span>
              </span>
            }
            subtitle="Atendimento, retorno, agenda e anúncios rodando sozinhos. Você só entra para fechar o contrato."
            authorityText="Menos trabalho. 24 horas por dia."
            helperText="42 escritórios ativos · +R$ 7M em honorários gerados · +7 anos"
            ctaLabel="Quero meu escritório no automático"
            ctaMessage="Olá! Quero solicitar um diagnóstico de crescimento para o meu escritório."
            ctaTrackingLabel="hero_cta_home"
            showStats={false}
          />

          <Suspense fallback={<SectionFallback />}>
            <ServicesHoverSection />
            {/* 04 — Storyboard de soluções */}
            <DrastikosStoryboard ctaLink="#formulario" offsetTop={84} />
            <ManifestoSection />
            <MosaicoEditorialSection />
            {/* 05 — Cases */}
            <div id="cases" className="scroll-mt-24"><MarcasImpactadasSection /></div>
            <ComplianceSection niche="advogados" />
            <EscritoriosConfiamSection />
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
