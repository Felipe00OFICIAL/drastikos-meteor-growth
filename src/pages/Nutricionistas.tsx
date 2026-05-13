import { ArrowRight, Leaf } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/nutricionistas/consultorio.webp";
import OptimizedImage from "@/components/OptimizedImage";

import SectionDivider from "@/components/nutricionistas/SectionDivider";
import SectionConsultorio from "@/components/nutricionistas/SectionConsultorio";
import SectionAnamnese from "@/components/nutricionistas/SectionAnamnese";
import SectionSoftware from "@/components/nutricionistas/SectionSoftware";
import SectionInstagram from "@/components/nutricionistas/SectionInstagram";
import SectionHonorarios from "@/components/nutricionistas/SectionHonorarios";
import SectionSuplementos from "@/components/nutricionistas/SectionSuplementos";
import SectionCRN from "@/components/nutricionistas/SectionCRN";
import SectionTeleconsulta from "@/components/nutricionistas/SectionTeleconsulta";
import SectionExames from "@/components/nutricionistas/SectionExames";
import SectionPosGraduacao from "@/components/nutricionistas/SectionPosGraduacao";
import SectionHighTicket from "@/components/nutricionistas/SectionHighTicket";
import SectionCursoOnline from "@/components/nutricionistas/SectionCursoOnline";
import SectionNutrigenomica from "@/components/nutricionistas/SectionNutrigenomica";
import SectionPalestrante from "@/components/nutricionistas/SectionPalestrante";
import SectionGestaoFinanceira from "@/components/nutricionistas/SectionGestaoFinanceira";
import SectionIndependencia from "@/components/nutricionistas/SectionIndependencia";
import SectionLongevidade from "@/components/nutricionistas/SectionLongevidade";
import SectionMarketingInfluencia from "@/components/nutricionistas/SectionMarketingInfluencia";
import SectionBioimpedancia from "@/components/nutricionistas/SectionBioimpedancia";
import SectionPlanejamentoTributario from "@/components/nutricionistas/SectionPlanejamentoTributario";

const Nutricionistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou nutricionista e gostaria de saber como escalar meu consultório com pacientes particulares.",
      "lp_nutricionistas_cta"
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO title="Marketing Digital para Nutricionistas | Drastikos" description="Conquiste pacientes particulares de alto ticket e posicione sua autoridade como nutricionista com tráfego pago e branding profissional." path="/nutricionistas" />
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" loading="eager" decoding="async" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage src={imgConsultorio} alt="" priority placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
              <Leaf className="w-4 h-4 text-accent" />
              Marketing para Nutricionistas
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">Marketing Digital para Nutricionistas</h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight">
              Transforme seu conhecimento em uma agenda de{" "}
              <span className="gradient-text-gold">pacientes particulares.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago para nutricionistas que querem parar de vender consultas avulsas e começar a vender transformação.
            </p>

            <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
              Quero escalar meu consultório
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <div id="consultorio" className="scroll-mt-[100px]"><SectionConsultorio /></div>
      <SectionDivider />
      <div id="anamnese" className="scroll-mt-[100px]"><SectionAnamnese /></div>
      <SectionDivider />
      <div id="software" className="scroll-mt-[100px]"><SectionSoftware /></div>
      <SectionDivider />
      <div id="instagram" className="scroll-mt-[100px]"><SectionInstagram /></div>
      <SectionDivider />
      <div id="honorarios" className="scroll-mt-[100px]"><SectionHonorarios /></div>
      <SectionDivider />
      <div id="suplementos" className="scroll-mt-[100px]"><SectionSuplementos /></div>
      <SectionDivider />
      <div id="crn" className="scroll-mt-[100px]"><SectionCRN /></div>
      <SectionDivider />
      <div id="teleconsulta" className="scroll-mt-[100px]"><SectionTeleconsulta /></div>
      <SectionDivider />
      <div id="exames" className="scroll-mt-[100px]"><SectionExames /></div>
      <SectionDivider />
      <div id="pos-graduacao" className="scroll-mt-[100px]"><SectionPosGraduacao /></div>
      <SectionDivider />
      <div id="high-ticket" className="scroll-mt-[100px]"><SectionHighTicket /></div>
      <SectionDivider />
      <div id="curso-online" className="scroll-mt-[100px]"><SectionCursoOnline /></div>
      <SectionDivider />
      <div id="nutrigenomica" className="scroll-mt-[100px]"><SectionNutrigenomica /></div>
      <SectionDivider />
      <div id="palestrante" className="scroll-mt-[100px]"><SectionPalestrante /></div>
      <SectionDivider />
      <div id="gestao-financeira" className="scroll-mt-[100px]"><SectionGestaoFinanceira /></div>
      <SectionDivider />
      <div id="independencia" className="scroll-mt-[100px]"><SectionIndependencia /></div>
      <SectionDivider />
      <div id="longevidade" className="scroll-mt-[100px]"><SectionLongevidade /></div>
      <SectionDivider />
      <div id="marketing-influencia" className="scroll-mt-[100px]"><SectionMarketingInfluencia /></div>
      <SectionDivider />
      <div id="bioimpedancia" className="scroll-mt-[100px]"><SectionBioimpedancia /></div>
      <SectionDivider />
      <div id="planejamento-tributario" className="scroll-mt-[100px]"><SectionPlanejamentoTributario /></div>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para escalar seu{" "}
            <span className="gradient-text">consultório?</span>
          </h2>
          <p className="text-muted-foreground mb-10">Fale com nosso especialista em marketing para nutricionistas e receba uma consultoria estratégica personalizada.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto">
            Quero escalar meu consultório
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Nutricionistas;
