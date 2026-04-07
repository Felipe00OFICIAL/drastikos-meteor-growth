import { ArrowRight, ShieldCheck, Sparkles, MapPin, Megaphone, HeadphonesIcon, Star, Filter, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/dentistas/clinica.webp";
import imgTecnologia from "@/assets/dentistas/tecnologia.webp";
import imgConsulta from "@/assets/dentistas/consulta.webp";
import OptimizedImage from "@/components/OptimizedImage";

import SectionDivider from "@/components/dentistas/SectionDivider";
import SectionProtocolos from "@/components/dentistas/SectionProtocolos";
import SectionScanner from "@/components/dentistas/SectionScanner";
import SectionGestaoFinanceira from "@/components/dentistas/SectionGestaoFinanceira";
import SectionConvenioParticular from "@/components/dentistas/SectionConvenioParticular";
import SectionAutoridade from "@/components/dentistas/SectionAutoridade";
import SectionImpressao3D from "@/components/dentistas/SectionImpressao3D";
import SectionTreinarSecretaria from "@/components/dentistas/SectionTreinarSecretaria";
import SectionPlanejamentoTributario from "@/components/dentistas/SectionPlanejamentoTributario";
import SectionSucessao from "@/components/dentistas/SectionSucessao";
import SectionSedacao from "@/components/dentistas/SectionSedacao";
import SectionMateriais from "@/components/dentistas/SectionMateriais";
import SectionPrimeirosPacientes from "@/components/dentistas/SectionPrimeirosPacientes";
import SectionPrecificacao from "@/components/dentistas/SectionPrecificacao";
import SectionFranquias from "@/components/dentistas/SectionFranquias";
import SectionPosHOF from "@/components/dentistas/SectionPosHOF";
import SectionPrescricao from "@/components/dentistas/SectionPrescricao";
import SectionContabilidade from "@/components/dentistas/SectionContabilidade";
import SectionSoftwareAgenda from "@/components/dentistas/SectionSoftwareAgenda";

const Dentistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou dentista e gostaria de saber como lotar minha agenda com pacientes de alto valor.",
      "lp_dentistas_cta"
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
              <Smile className="w-4 h-4 text-accent" />
              Marketing Odontológico Premium
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">Marketing Digital para Dentistas</h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight">
              Transforme cliques em consultas de{" "}
              <span className="gradient-text-gold">alto valor.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago para dentistas que desejam atrair pacientes de implantes, lentes e estética. Agenda cheia com previsibilidade.
            </p>

            <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
              Quero lotar minha agenda
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Sua clínica merece pacientes que{" "}
            <span className="gradient-text">valorizam</span> seu trabalho
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Pare de competir por preço. Posicione-se como referência e atraia quem busca excelência.</p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Star, title: "Diferencie-se das clínicas populares", desc: "Posicionamento digital premium que atrai pacientes de implantes, lentes de contato e harmonização." },
              { icon: Sparkles, title: "Atraia pacientes que valorizam seu trabalho", desc: "Campanhas direcionadas para quem busca qualidade, não o menor preço. Ticket médio mais alto." },
              { icon: Filter, title: "Filtro inteligente de leads para seu WhatsApp", desc: "Receba apenas contatos qualificados, prontos para agendar procedimentos de alto valor." },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 mb-6">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <OptimizedImage src={imgTecnologia} alt="Tecnologia odontológica" aspectRatio="21/9" placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Método <span className="gradient-text">Drastikos</span> para Odonto
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Três passos comprovados para lotar sua agenda com pacientes de alto valor.</p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              { step: "01", icon: MapPin, title: "Geolocalização Inteligente", desc: "Anúncios exibidos no raio da sua clínica. Alcançamos quem está perto e pronto para agendar." },
              { step: "02", icon: Megaphone, title: "Anúncios Magnéticos", desc: "Criativos focados em estética e reabilitação oral que despertam desejo e geram cliques qualificados." },
              { step: "03", icon: HeadphonesIcon, title: "Treinamento para sua Secretária", desc: "Ensinamos sua equipe a converter leads do WhatsApp em consultas agendadas com alta taxa de fechamento." },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-border z-10" />}
                <div className="text-center p-8 rounded-2xl border border-border bg-card">
                  <span className="text-5xl font-bold text-accent/15">{item.step}</span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mt-2 mb-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPLIANCE CFO ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
        <div className="absolute inset-0 bg-grid-dark opacity-20" />
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <OptimizedImage src={imgConsulta} alt="Consulta odontológica" aspectRatio="1/1" placeholderColor="hsl(0 0% 15%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Conformidade CFO
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Marketing em total conformidade com o{" "}
                <span className="gradient-text-gold">CFO.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Nossas campanhas seguem rigorosamente as normas do Conselho Federal de Odontologia. Cada peça é revisada para garantir ética, profissionalismo e segurança para sua imagem.
              </p>
              <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
                Solicitar Consultoria Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <SectionProtocolos />
      <SectionDivider />
      <SectionScanner />
      <SectionDivider />
      <SectionGestaoFinanceira />
      <SectionDivider />
      <SectionConvenioParticular />
      <SectionDivider />
      <SectionAutoridade />
      <SectionDivider />
      <SectionImpressao3D />
      <SectionDivider />
      <SectionTreinarSecretaria />
      <SectionDivider />
      <SectionPlanejamentoTributario />
      <SectionDivider />
      <SectionSucessao />
      <SectionDivider />
      <SectionSedacao />
      <SectionDivider />
      <SectionMateriais />
      <SectionDivider />
      <SectionPrimeirosPacientes />
      <SectionDivider />
      <SectionPrecificacao />
      <SectionDivider />
      <SectionFranquias />
      <SectionDivider />
      <SectionPosHOF />
      <SectionDivider />
      <SectionPrescricao />
      <SectionDivider />
      <SectionContabilidade />
      <SectionDivider />
      <SectionSoftwareAgenda />

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para lotar sua agenda com{" "}
            <span className="gradient-text">pacientes de alto valor?</span>
          </h2>
          <p className="text-muted-foreground mb-10">Fale com nosso especialista em marketing odontológico e receba uma consultoria estratégica personalizada.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto">
            Quero lotar minha agenda
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default Dentistas;
