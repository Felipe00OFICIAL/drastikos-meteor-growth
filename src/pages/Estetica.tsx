import { ArrowRight, Sparkles, Eye, Target, Megaphone, FileText, CalendarCheck, Heart, Star, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/estetica/clinica.webp";
import imgRosto from "@/assets/estetica/rosto.webp";
import imgProcedimento from "@/assets/estetica/procedimento.webp";
import OptimizedImage from "@/components/OptimizedImage";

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

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Sua clínica merece pacientes que{" "}
            <span className="gradient-text">valorizam</span> o resultado
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Pare de competir por preço. Posicione-se como referência e atraia quem busca excelência estética.</p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Star, title: "Chega de leilão de preços no Instagram", desc: "Posicionamento premium que diferencia sua clínica e atrai pacientes dispostos a investir em resultados reais." },
              { icon: Heart, title: "Leads qualificados que valorizam o seu trabalho", desc: "Campanhas direcionadas para quem busca qualidade e segurança, não o menor preço do mercado." },
              { icon: Target, title: "Campanhas específicas para Botox, Preenchimento e Tecnologias", desc: "Estratégias segmentadas por procedimento. Cada campanha fala a linguagem do paciente ideal." },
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
        <OptimizedImage src={imgRosto} alt="Resultado estético" aspectRatio="21/9" placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Método <span className="gradient-text">Drastikos</span> para Estética
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Três passos para lotar sua agenda com procedimentos de alto valor.</p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              { step: "01", icon: Megaphone, title: "Anúncios Magnéticos", desc: "Criativos com imagens que vendem o desejo. Antes e depois, resultados reais e depoimentos que geram confiança." },
              { step: "02", icon: FileText, title: "Landing Page de Alta Conversão", desc: "Página exclusiva para cada procedimento, otimizada para transformar visitantes em agendamentos." },
              { step: "03", icon: CalendarCheck, title: "Script de Vendas para sua Recepção", desc: "Treinamos sua equipe com scripts que convertem leads do WhatsApp em procedimentos agendados." },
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

      {/* ===== DIFERENCIAL ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
        <div className="absolute inset-0 bg-grid-dark opacity-20" />
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <OptimizedImage src={imgProcedimento} alt="Procedimento estético" aspectRatio="1/1" placeholderColor="hsl(0 0% 15%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-accent" />
                Nosso Diferencial
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Não somos apenas uma agência de marketing.{" "}
                <span className="gradient-text-gold">Somos especialistas</span> em lotar salas de procedimentos.
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Entendemos a jornada do paciente estético: do desejo ao agendamento. Criamos campanhas que falam a linguagem certa, para o público certo, no momento certo. Sua clínica lotada com rentabilidade.
              </p>
              <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
                Solicitar Consultoria Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ESPECIALIDADES ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
            <Eye className="w-4 h-4" />
            Procedimentos que Atendemos
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Botox, Preenchimento, Bioestimuladores, Fios de PDO, Laser, Peeling e muito mais
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed mb-10">
            Seja qual for o procedimento principal da sua clínica, criamos campanhas específicas que educam, geram desejo e convertem. Cada estratégia é personalizada para o perfil do seu paciente ideal.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Harmonização Facial", "Botox", "Preenchimento Labial", "Bioestimuladores", "Skincare", "Laser CO2", "Peeling"].map((tag) => (
              <span key={tag} className="px-4 py-2 rounded-full bg-card border border-border text-foreground text-sm font-medium">{tag}</span>
            ))}
          </div>
        </div>
      </section>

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
