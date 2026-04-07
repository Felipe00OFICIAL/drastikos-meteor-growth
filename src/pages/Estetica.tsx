import { ArrowRight, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/estetica/clinica.webp";
import OptimizedImage from "@/components/OptimizedImage";
import SectionDivider from "@/components/estetica/SectionDivider";
import SectionEquipamentos from "@/components/estetica/SectionEquipamentos";
import SectionBairroNovo from "@/components/estetica/SectionBairroNovo";
import SectionTabelaPrecos from "@/components/estetica/SectionTabelaPrecos";
import SectionCosmeticos from "@/components/estetica/SectionCosmeticos";
import SectionInfluenciadoras from "@/components/estetica/SectionInfluenciadoras";
import SectionAnvisa from "@/components/estetica/SectionAnvisa";
import SectionCursosLimpeza from "@/components/estetica/SectionCursosLimpeza";
import SectionSoftwareAgenda from "@/components/estetica/SectionSoftwareAgenda";
import SectionMEI from "@/components/estetica/SectionMEI";
import SectionLaser from "@/components/estetica/SectionLaser";
import SectionHighTicket from "@/components/estetica/SectionHighTicket";
import SectionComissao from "@/components/estetica/SectionComissao";
import SectionMarketingLuxo from "@/components/estetica/SectionMarketingLuxo";
import SectionCRM from "@/components/estetica/SectionCRM";
import SectionBioestimuladores from "@/components/estetica/SectionBioestimuladores";
import SectionFranquia from "@/components/estetica/SectionFranquia";
import SectionAutomacaoWhatsApp from "@/components/estetica/SectionAutomacaoWhatsApp";
import SectionPlanejamentoTributario from "@/components/estetica/SectionPlanejamentoTributario";

const Estetica = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Tenho uma clínica de estética e gostaria de saber como lotar minha agenda com procedimentos de alto valor.",
      "lp_estetica_cta"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" loading="eager" decoding="async" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage src={imgClinica} alt="" priority placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
              <Gem className="w-4 h-4 text-accent" />
              Estética Avançada & Harmonização
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">Marketing Digital para Clínicas de Estética</h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight">
              Sua clínica de estética com a agenda lotada dos procedimentos que você{" "}
              <span className="gradient-text-gold">mais gosta de fazer.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago focadas em público de alto padrão. Pare de atrair curiosos e comece a atrair pacientes reais.
            </p>

            <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
              Quero uma consultoria para minha clínica
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <SectionEquipamentos />
      <SectionDivider />
      <SectionBairroNovo />
      <SectionDivider />
      <SectionTabelaPrecos />
      <SectionDivider />
      <SectionCosmeticos />
      <SectionDivider />
      <SectionInfluenciadoras />
      <SectionDivider />
      <SectionAnvisa />
      <SectionDivider />
      <SectionCursosLimpeza />
      <SectionDivider />
      <SectionSoftwareAgenda />
      <SectionDivider />
      <SectionMEI />
      <SectionDivider />
      <SectionLaser />
      <SectionDivider />
      <SectionHighTicket />
      <SectionDivider />
      <SectionComissao />
      <SectionDivider />
      <SectionMarketingLuxo />
      <SectionDivider />
      <SectionCRM />
      <SectionDivider />
      <SectionBioestimuladores />
      <SectionDivider />
      <SectionFranquia />
      <SectionDivider />
      <SectionAutomacaoWhatsApp />
      <SectionDivider />
      <SectionPlanejamentoTributario />

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para lotar sua clínica com{" "}
            <span className="gradient-text">procedimentos de alto valor?</span>
          </h2>
          <p className="text-muted-foreground mb-10">Fale com nosso especialista em marketing para estética e receba uma consultoria estratégica personalizada.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto">
            Quero uma consultoria para minha clínica
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default Estetica;
