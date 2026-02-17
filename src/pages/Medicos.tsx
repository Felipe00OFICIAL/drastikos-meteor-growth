import { ArrowRight, ShieldCheck, CalendarCheck, Scale, Search, Target, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/medicos/consultorio.png";
import imgJaleco from "@/assets/medicos/jaleco.png";
import imgCirurgia from "@/assets/medicos/cirurgia.png";

const Medicos = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou médico(a) e gostaria de solicitar um Diagnóstico de Presença Digital.",
      "lp_medicos_cta"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal top bar with logo only */}
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <img src={logoWhite} alt="Drastikos" className="h-8 opacity-0" />
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image - consultório */}
        <div className="absolute inset-0">
          <img src={imgConsultorio} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10 py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-6xl mx-auto">
            {/* Image - jaleco quadrado à esquerda */}
            <div className="flex-shrink-0 hidden lg:block order-first">
              <div className="relative w-72 h-72 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={imgJaleco}
                  alt="Medicina - Marketing para médicos"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
            </div>

            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Marketing Médico Ético
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] mb-6 font-display tracking-tight">
                Sua autoridade médica convertida em{" "}
                <span className="gradient-text-gold">pacientes particulares.</span>
              </h1>

              <p className="text-base sm:text-lg text-white/50 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                Estratégias de tráfego e posicionamento 100% alinhadas ao novo código de ética do CFM.
              </p>

              <Button
                size="lg"
                onClick={handleCTA}
                className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 text-base font-semibold group rounded-full"
              >
                Solicitar Diagnóstico de Presença Digital
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4 font-display">
            O que sua clínica <span className="gradient-text">merece</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
            Chega de depender apenas de convênios. Construa uma prática médica sustentável.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: ShieldCheck,
                title: "Fim da dependência de convênios",
                desc: "Atraia pacientes particulares com posicionamento digital estratégico.",
              },
              {
                icon: CalendarCheck,
                title: "Agenda previsível",
                desc: "Tenha controle total sobre seu fluxo de pacientes mês a mês.",
              },
              {
                icon: Scale,
                title: "Segurança jurídica",
                desc: "Marketing 100% alinhado às normas do CFM. Sem riscos éticos.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 mb-6">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 font-display">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={imgJaleco}
          alt="Jaleco médico - símbolo da medicina"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4 font-display">
            Método <span className="gradient-text">Drastikos</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
            Três passos comprovados para transformar sua presença digital em resultados reais.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: Search,
                title: "Análise de Nicho",
                desc: "Mapeamos sua especialidade, concorrência e oportunidades de posicionamento.",
              },
              {
                step: "02",
                icon: Target,
                title: "Campanhas Segmentadas",
                desc: "Criamos campanhas de tráfego pago direcionadas ao seu paciente ideal.",
              },
              {
                step: "03",
                icon: BarChart3,
                title: "Dashboard de Resultados",
                desc: "Acompanhe leads, agendamentos e ROI em tempo real no seu painel exclusivo.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-border z-10" />
                )}
                <div className="text-center p-8 rounded-2xl border border-border bg-card">
                  <span className="text-5xl font-bold text-accent/15 font-display">{item.step}</span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mt-2 mb-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 font-display">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LEGAL & ÉTICA ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
        <div className="absolute inset-0 bg-grid-dark opacity-20" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <img src={imgCirurgia} alt="Profissionais médicos" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Conformidade CFM
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 font-display leading-tight">
                Marketing Ético:{" "}
                <span className="gradient-text-gold">sua publicidade segura.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Nossa equipe monitora todas as resoluções do CFM para garantir que sua publicidade seja informativa, ética e segura. Nenhuma peça é publicada sem revisão de conformidade.
              </p>
              <Button
                size="lg"
                onClick={handleCTA}
                className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 text-base font-semibold group rounded-full"
              >
                Solicitar Diagnóstico Gratuito
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display">
            Pronto para lotar sua agenda com{" "}
            <span className="gradient-text">pacientes particulares?</span>
          </h2>
          <p className="text-muted-foreground mb-10">
            Fale com nosso especialista em marketing médico e receba um diagnóstico completo da sua presença digital.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-10 py-7 text-lg font-semibold group rounded-full"
          >
            Falar com Especialista via WhatsApp
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* WhatsApp flutuante */}
      <WhatsAppButton />
    </div>
  );
};

export default Medicos;
