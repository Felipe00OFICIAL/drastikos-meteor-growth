import { ArrowRight, Leaf, TrendingUp, Users, Instagram, FileText, CalendarCheck, Apple, Dumbbell, Baby, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/nutricionistas/consultorio.webp";
import imgIngredientes from "@/assets/nutricionistas/ingredientes.webp";
import imgConsulta from "@/assets/nutricionistas/consulta.webp";
import OptimizedImage from "@/components/OptimizedImage";

const Nutricionistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou nutricionista e gostaria de saber como escalar meu consultório com pacientes particulares.",
      "lp_nutricionistas_cta"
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

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Chega de competir por{" "}
            <span className="gradient-text">preço</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Posicione-se como referência e atraia pacientes que valorizam acompanhamento real.</p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, title: "Saia da guerra dos preços das redes sociais", desc: "Pare de competir com perfis que vendem consulta a R$50. Posicione-se como especialista premium e atraia quem paga pelo seu valor." },
              { icon: Users, title: "Atraia pacientes que buscam acompanhamento real", desc: "Campanhas focadas em quem quer transformação de longo prazo, não apenas uma dieta pronta. Ticket médio mais alto, menos cancelamentos." },
              { icon: Sparkles, title: "Construa autoridade sem ser refém do algoritmo", desc: "Tráfego pago coloca você no controle. Não dependa de viralizar no Reels para ter agenda cheia." },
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
        <OptimizedImage src={imgIngredientes} alt="Ingredientes naturais" aspectRatio="21/9" placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
            Método <span className="gradient-text">Drastikos</span> para Nutri
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">Três passos para transformar seu conhecimento em agenda cheia de pacientes particulares.</p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              { step: "01", icon: Instagram, subtitle: "Instagram Ads", title: "Funil de Autoridade", desc: "Anúncios estratégicos que posicionam você como especialista. Atraímos seguidores qualificados que já chegam prontos para agendar." },
              { step: "02", icon: FileText, subtitle: "Captura inteligente", title: "Landing Page de Alta Conversão", desc: "Páginas otimizadas que transformam visitantes em leads qualificados. Cada elemento pensado para gerar agendamentos." },
              { step: "03", icon: CalendarCheck, subtitle: "Escala previsível", title: "Automação de Agendamento", desc: "Sistema automatizado que qualifica, agenda e confirma consultas. Sua secretária recebe pacientes prontos para iniciar." },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-border z-10" />}
                <div className="text-center p-8 rounded-2xl border border-border bg-card">
                  <span className="text-5xl font-bold text-accent/15">{item.step}</span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mt-2 mb-2">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-xs text-accent font-medium uppercase tracking-wider mb-3">{item.subtitle}</p>
                  <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ESPECIALIDADES ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden gradient-space">
        <div className="absolute inset-0 bg-grid-dark opacity-20" />
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <OptimizedImage src={imgConsulta} alt="Consulta nutricional" aspectRatio="1/1" placeholderColor="hsl(0 0% 15%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <Leaf className="w-4 h-4 text-accent" />
                Seu Nicho, Nossa Estratégia
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Criamos a estratégia certa para o{" "}
                <span className="gradient-text-gold">seu nicho.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Seja você focado em Emagrecimento, Performance Esportiva ou Nutrição Materna, desenvolvemos campanhas específicas que falam diretamente com o seu público ideal.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
                {[
                  { icon: Apple, label: "Emagrecimento" },
                  { icon: Dumbbell, label: "Performance Esportiva" },
                  { icon: Baby, label: "Nutrição Materna" },
                ].map((niche) => (
                  <div key={niche.label} className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 text-white/80 text-sm">
                    <niche.icon className="w-4 h-4 text-accent" />
                    {niche.label}
                  </div>
                ))}
              </div>

              <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
                Falar com especialista
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default Nutricionistas;
