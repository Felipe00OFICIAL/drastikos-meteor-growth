import { ArrowRight, Leaf, TrendingUp, Users, Instagram, FileText, CalendarCheck, Apple, Dumbbell, Baby, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/nutricionistas/consultorio.webp";
import imgIngredientes from "@/assets/nutricionistas/ingredientes.webp";
import imgConsulta from "@/assets/nutricionistas/consulta.webp";

const Nutricionistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou nutricionista e gostaria de saber como escalar meu consultório com pacientes particulares.",
      "lp_nutricionistas_cta"
    );
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Logo top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={imgConsultorio} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(150,25%,12%)]/80 via-[hsl(150,25%,12%)]/70 to-[hsl(150,25%,12%)]/85" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(155,45%,55%)]/30 bg-[hsl(155,45%,55%)]/10 text-[hsl(155,45%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
              <Leaf className="w-4 h-4 text-[hsl(155,45%,60%)]" />
              Marketing para Nutricionistas
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
              Marketing Digital para Nutricionistas
            </h1>
            <h2
              className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Transforme seu conhecimento em uma agenda de{" "}
              <span className="text-[hsl(155,45%,65%)]">pacientes particulares.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago para nutricionistas que querem parar de vender consultas avulsas e começar a vender transformação.
            </p>

            <Button
              size="lg"
              onClick={handleCTA}
              className="bg-[hsl(155,45%,42%)] hover:bg-[hsl(155,45%,32%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
            >
              Quero escalar meu consultório
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(60,20%,97%)] to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(60,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(150,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Chega de competir por{" "}
            <span className="text-[hsl(155,45%,38%)]">preço</span>
          </h2>
          <p className="text-[hsl(150,10%,45%)] text-center max-w-xl mx-auto mb-16">
            Posicione-se como referência e atraia pacientes que valorizam acompanhamento real.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: TrendingUp,
                title: "Saia da guerra dos preços das redes sociais",
                desc: "Pare de competir com perfis que vendem consulta a R$50. Posicione-se como especialista premium e atraia quem paga pelo seu valor.",
              },
              {
                icon: Users,
                title: "Atraia pacientes que buscam acompanhamento real",
                desc: "Campanhas focadas em quem quer transformação de longo prazo, não apenas uma dieta pronta. Ticket médio mais alto, menos cancelamentos.",
              },
              {
                icon: Sparkles,
                title: "Construa autoridade sem ser refém do algoritmo",
                desc: "Tráfego pago coloca você no controle. Não dependa de viralizar no Reels para ter agenda cheia.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl border border-[hsl(60,10%,90%)] bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[hsl(155,45%,42%)]/10 mb-6">
                  <item.icon className="w-7 h-7 text-[hsl(155,45%,38%)]" />
                </div>
                <h3
                  className="text-lg font-bold text-[hsl(150,20%,15%)] mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[hsl(150,10%,45%)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={imgIngredientes}
          alt="Ingredientes naturais"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(150,25%,12%)]/60 via-[hsl(150,25%,12%)]/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(60,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(150,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Método <span className="text-[hsl(155,45%,38%)]">Drastikos</span> para Nutri
          </h2>
          <p className="text-[hsl(150,10%,45%)] text-center max-w-xl mx-auto mb-16">
            Três passos para transformar seu conhecimento em agenda cheia de pacientes particulares.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: Instagram,
                title: "Funil de Autoridade",
                subtitle: "Instagram Ads",
                desc: "Anúncios estratégicos que posicionam você como especialista. Atraímos seguidores qualificados que já chegam prontos para agendar.",
              },
              {
                step: "02",
                icon: FileText,
                title: "Landing Page de Alta Conversão",
                subtitle: "Captura inteligente",
                desc: "Páginas otimizadas que transformam visitantes em leads qualificados. Cada elemento pensado para gerar agendamentos.",
              },
              {
                step: "03",
                icon: CalendarCheck,
                title: "Automação de Agendamento",
                subtitle: "Escala previsível",
                desc: "Sistema automatizado que qualifica, agenda e confirma consultas. Sua secretária recebe pacientes prontos para iniciar.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-[hsl(60,10%,85%)] z-10" />
                )}
                <div className="text-center p-8 rounded-2xl border border-[hsl(60,10%,90%)] bg-white">
                  <span
                    className="text-5xl font-bold text-[hsl(155,45%,42%)]/15"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.step}
                  </span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[hsl(155,45%,42%)]/10 mt-2 mb-2">
                    <item.icon className="w-6 h-6 text-[hsl(155,45%,38%)]" />
                  </div>
                  <p className="text-xs text-[hsl(155,45%,42%)] font-medium uppercase tracking-wider mb-3">{item.subtitle}</p>
                  <h3
                    className="text-lg font-bold text-[hsl(150,20%,15%)] mb-3"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[hsl(150,10%,45%)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ESPECIALIDADES ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-[hsl(150,25%,12%)]">
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, hsl(155,45%,55%) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <img src={imgConsulta} alt="Consulta nutricional" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(155,45%,55%)]/30 bg-[hsl(155,45%,55%)]/10 text-[hsl(155,45%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
                <Leaf className="w-4 h-4 text-[hsl(155,45%,60%)]" />
                Seu Nicho, Nossa Estratégia
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Criamos a estratégia certa para o{" "}
                <span className="text-[hsl(155,45%,65%)]">seu nicho.</span>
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
                  <div
                    key={niche.label}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-[hsl(155,45%,55%)]/20 bg-[hsl(155,45%,55%)]/5 text-white/80 text-sm"
                  >
                    <niche.icon className="w-4 h-4 text-[hsl(155,45%,60%)]" />
                    {niche.label}
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                onClick={handleCTA}
                className="bg-[hsl(155,45%,42%)] hover:bg-[hsl(155,45%,32%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
              >
                Falar com especialista
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-[hsl(60,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(150,20%,15%)] mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Pronto para escalar seu{" "}
            <span className="text-[hsl(155,45%,38%)]">consultório?</span>
          </h2>
          <p className="text-[hsl(150,10%,45%)] mb-10">
            Fale com nosso especialista em marketing para nutricionistas e receba uma consultoria estratégica personalizada.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="bg-[hsl(155,45%,42%)] hover:bg-[hsl(155,45%,32%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-bold group rounded-full w-full sm:w-auto"
          >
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
