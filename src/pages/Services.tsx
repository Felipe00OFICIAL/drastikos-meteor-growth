import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/aurora-background";

import sitePersonalizado from "@/assets/servicos-cards/site-personalizado-v2.jpg";
import brandingCompleto from "@/assets/servicos-cards/branding-completo-v2.jpg";
import relatorioMercadologico from "@/assets/servicos-cards/relatorio-mercadologico-v2.jpg";
import artesDigitais from "@/assets/servicos-cards/artes-digitais-v2.jpg";
import banners from "@/assets/servicos-cards/banners-v2.jpg";
import padronizacaoDestaque from "@/assets/servicos-cards/padronizacao-destaque-v2.jpg";
import gestaoRedesSociais from "@/assets/servicos-cards/gestao-redes-sociais-v2.jpg";
import trafegoPago from "@/assets/servicos-cards/trafego-pago-v2.jpg";
import automacoesDesktop from "@/assets/servicos-cards/automacoes-desktop.jpg";
import automacoesMobile from "@/assets/servicos-cards/automacoes-mobile.jpg";
import setorAutomatizar from "@/assets/servicos-cards/setor-automatizar.jpg";
import setorComercial from "@/assets/servicos-cards/setor-comercial.jpg";
import setorLogistica from "@/assets/servicos-cards/setor-logistica.jpg";
import setorJuridico from "@/assets/servicos-cards/setor-juridico.jpg";
import setorAdmFinanceiro from "@/assets/servicos-cards/setor-adm-financeiro.jpg";
import setorAtendimento from "@/assets/servicos-cards/setor-atendimento.jpg";

const Services = () => {
  const cards = [
    { src: sitePersonalizado, alt: "Site Personalizado" },
    { src: brandingCompleto, alt: "Branding Completo" },
    { src: relatorioMercadologico, alt: "Relatório Mercadológico" },
    { src: artesDigitais, alt: "Artes Digitais" },
    { src: banners, alt: "Banners" },
    { src: padronizacaoDestaque, alt: "Padronização & Destaque" },
    { src: gestaoRedesSociais, alt: "Gestão Redes Sociais" },
    { src: trafegoPago, alt: "Tráfego Pago" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Serviços de Marketing Digital | Drastikos" description="Site personalizado, branding completo, gestão de redes sociais, tráfego pago e automações com IA para escalar o seu negócio." path="/servicos" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-16">
          <div className="container mx-auto px-4 mb-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
                Nossos Serviços
              </h1>
              <p className="text-lg text-muted-foreground">
                Soluções completas em marketing digital para impulsionar seu negócio
              </p>
            </div>
          </div>

          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {cards.map((card) => (
                <img
                  key={card.alt}
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
              ))}
            </div>

            <div className="mt-10">
              <img
                src={automacoesDesktop}
                alt="Automações Avançadas"
                loading="lazy"
                className="hidden sm:block w-full h-auto rounded-2xl shadow-lg"
              />
              <img
                src={automacoesMobile}
                alt="Automações com I.A Avançadas"
                loading="lazy"
                className="block sm:hidden w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { src: setorAutomatizar, alt: "O que posso automatizar" },
                { src: setorComercial, alt: "Setor Comercial" },
                { src: setorLogistica, alt: "Setor Logística" },
                { src: setorJuridico, alt: "Setor Jurídico" },
                { src: setorAdmFinanceiro, alt: "Setor ADM/Financeiro" },
                { src: setorAtendimento, alt: "Setor Atendimento" },
              ].map((card) => (
                <img
                  key={card.alt}
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Services;
