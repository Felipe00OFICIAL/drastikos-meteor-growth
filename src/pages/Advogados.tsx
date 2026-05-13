import { ArrowRight, ShieldCheck, Users, Filter, Search, GitBranch, BarChart3, Scale } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgEscritorio from "@/assets/advogados/escritorio.webp";
import imgBiblioteca from "@/assets/advogados/biblioteca.webp";
import imgReuniao from "@/assets/advogados/reuniao.webp";
import OptimizedImage from "@/components/OptimizedImage";

// Section components
import SectionDivider from "@/components/advogados/SectionDivider";
import SectionPrimeirosClientes from "@/components/advogados/SectionPrimeirosClientes";
import SectionPeticaoInicial from "@/components/advogados/SectionPeticaoInicial";
import SectionHonorarios from "@/components/advogados/SectionHonorarios";
import SectionCertificadoDigital from "@/components/advogados/SectionCertificadoDigital";
import SectionCorrespondenteSP from "@/components/advogados/SectionCorrespondenteSP";
import SectionDanoMoral from "@/components/advogados/SectionDanoMoral";
import SectionMarketingInstagram from "@/components/advogados/SectionMarketingInstagram";
import SectionSoftwareJuridico from "@/components/advogados/SectionSoftwareJuridico";
import SectionSociedadeUnipessoal from "@/components/advogados/SectionSociedadeUnipessoal";
import SectionPosGraduacao from "@/components/advogados/SectionPosGraduacao";
import SectionIAProcessos from "@/components/advogados/SectionIAProcessos";
import SectionAltoTicket from "@/components/advogados/SectionAltoTicket";
import SectionPlanejamentoTributario from "@/components/advogados/SectionPlanejamentoTributario";
import SectionSoftwareAutomacao from "@/components/advogados/SectionSoftwareAutomacao";
import SectionJurimetria from "@/components/advogados/SectionJurimetria";
import SectionLGPD from "@/components/advogados/SectionLGPD";
import SectionSucessao from "@/components/advogados/SectionSucessao";
import SectionFidelizacaoCRM from "@/components/advogados/SectionFidelizacaoCRM";
import SectionTesesTributarias from "@/components/advogados/SectionTesesTributarias";

const Advogados = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou advogado(a) e gostaria de solicitar uma Consultoria Estratégica de Marketing Jurídico.",
      "lp_advogados_cta"
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO title="Marketing Digital para Advogados | Drastikos" description="Capte clientes qualificados para o seu escritório de advocacia com tráfego pago, branding jurídico e estratégias éticas alinhadas à OAB." path="/advogados" />
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" loading="eager" decoding="async" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage src={imgEscritorio} alt="" priority placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
              <Scale className="w-4 h-4 text-accent" />
              Marketing Jurídico Ético
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
              Marketing Digital para Advogados
            </h1>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight">
              Transforme seu escritório em uma máquina de{" "}
              <span className="gradient-text-gold">prospecção ética.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago validadas pelo provimento 205/21 da OAB. Atraia causas de alto valor todos os dias.
            </p>

            <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
              Quero escalar meu escritório agora
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>




      {/* ===== NEW CONTENT SECTIONS ===== */}
      <div id="prospeccao" className="scroll-mt-[100px]"><SectionPrimeirosClientes /></div>
      <SectionDivider />
      <div id="peticao-inicial" className="scroll-mt-[100px]"><SectionPeticaoInicial /></div>
      <SectionDivider />
      <div id="honorarios" className="scroll-mt-[100px]"><SectionHonorarios /></div>
      <SectionDivider />
      <div id="certificado-digital" className="scroll-mt-[100px]"><SectionCertificadoDigital /></div>
      <SectionDivider />
      <div id="correspondente-sp" className="scroll-mt-[100px]"><SectionCorrespondenteSP /></div>
      <SectionDivider />
      <div id="dano-moral" className="scroll-mt-[100px]"><SectionDanoMoral /></div>
      <SectionDivider />
      <div id="marketing-instagram" className="scroll-mt-[100px]"><SectionMarketingInstagram /></div>
      <SectionDivider />
      <div id="software-juridico" className="scroll-mt-[100px]"><SectionSoftwareJuridico /></div>
      <SectionDivider />
      <div id="sociedade-unipessoal" className="scroll-mt-[100px]"><SectionSociedadeUnipessoal /></div>
      <SectionDivider />
      <div id="pos-graduacao" className="scroll-mt-[100px]"><SectionPosGraduacao /></div>
      <SectionDivider />
      <div id="ia-processos" className="scroll-mt-[100px]"><SectionIAProcessos /></div>
      <SectionDivider />
      <div id="alto-ticket" className="scroll-mt-[100px]"><SectionAltoTicket /></div>
      <SectionDivider />
      <div id="planejamento-tributario" className="scroll-mt-[100px]"><SectionPlanejamentoTributario /></div>
      <SectionDivider />
      <div id="software-automacao" className="scroll-mt-[100px]"><SectionSoftwareAutomacao /></div>
      <SectionDivider />
      <div id="jurimetria" className="scroll-mt-[100px]"><SectionJurimetria /></div>
      <SectionDivider />
      <div id="lgpd" className="scroll-mt-[100px]"><SectionLGPD /></div>
      <SectionDivider />
      <div id="sucessao" className="scroll-mt-[100px]"><SectionSucessao /></div>
      <SectionDivider />
      <div id="fidelizacao-crm" className="scroll-mt-[100px]"><SectionFidelizacaoCRM /></div>
      <SectionDivider />
      <div id="teses-tributarias" className="scroll-mt-[100px]"><SectionTesesTributarias /></div>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para escalar seu escritório com{" "}
            <span className="gradient-text">causas de alto valor?</span>
          </h2>
          <p className="text-muted-foreground mb-10">
            Fale com nosso especialista em marketing jurídico e receba uma consultoria estratégica personalizada.
          </p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto">
            Quero escalar meu escritório agora
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Advogados;
