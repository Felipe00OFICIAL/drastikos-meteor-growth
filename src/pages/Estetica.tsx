import { ArrowRight, Sparkles, Eye, Target, Megaphone, FileText, CalendarCheck, Heart, Star, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/estetica/clinica.webp";
import imgRosto from "@/assets/estetica/rosto.webp";
import imgProcedimento from "@/assets/estetica/procedimento.webp";

const Estetica = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Tenho uma clínica de estética e gostaria de saber como lotar minha agenda com procedimentos de alto valor.",
      "lp_estetica_cta"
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
          <img src={imgClinica} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(350,25%,12%)]/80 via-[hsl(350,25%,12%)]/65 to-[hsl(350,25%,12%)]/85" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(10,40%,70%)]/30 bg-[hsl(10,40%,70%)]/10 text-[hsl(10,40%,80%)] text-xs font-medium mb-6 uppercase tracking-widest">
              <Gem className="w-4 h-4 text-[hsl(10,40%,75%)]" />
              Estética Avançada & Harmonização
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
              Marketing Digital para Clínicas de Estética
            </h1>
            <h2
              className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Sua clínica de estética com a agenda lotada dos procedimentos que você{" "}
              <span className="text-[hsl(10,40%,75%)]">mais gosta de fazer.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago focadas em público de alto padrão. Pare de atrair curiosos e comece a atrair pacientes reais.
            </p>

            <Button
              size="lg"
              onClick={handleCTA}
              className="bg-[hsl(10,40%,55%)] hover:bg-[hsl(10,40%,45%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
            >
              Quero uma consultoria para minha clínica
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(20,15%,96%)] to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(20,15%,96%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(350,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Sua clínica merece pacientes que{" "}
            <span className="text-[hsl(10,40%,50%)]">valorizam</span> o resultado
          </h2>
          <p className="text-[hsl(350,10%,45%)] text-center max-w-xl mx-auto mb-16">
            Pare de competir por preço. Posicione-se como referência e atraia quem busca excelência estética.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Star,
                title: "Chega de leilão de preços no Instagram",
                desc: "Posicionamento premium que diferencia sua clínica e atrai pacientes dispostos a investir em resultados reais.",
              },
              {
                icon: Heart,
                title: "Leads qualificados que valorizam o seu trabalho",
                desc: "Campanhas direcionadas para quem busca qualidade e segurança, não o menor preço do mercado.",
              },
              {
                icon: Target,
                title: "Campanhas específicas para Botox, Preenchimento e Tecnologias",
                desc: "Estratégias segmentadas por procedimento. Cada campanha fala a linguagem do paciente ideal.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl border border-[hsl(20,15%,90%)] bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[hsl(10,40%,55%)]/10 mb-6">
                  <item.icon className="w-7 h-7 text-[hsl(10,40%,50%)]" />
                </div>
                <h3
                  className="text-lg font-bold text-[hsl(350,20%,15%)] mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[hsl(350,10%,45%)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={imgRosto}
          alt="Resultado estético"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(350,25%,12%)]/60 via-[hsl(350,25%,12%)]/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(20,15%,96%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(350,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Método <span className="text-[hsl(10,40%,50%)]">Drastikos</span> para Estética
          </h2>
          <p className="text-[hsl(350,10%,45%)] text-center max-w-xl mx-auto mb-16">
            Três passos para lotar sua agenda com procedimentos de alto valor.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: Megaphone,
                title: "Anúncios Magnéticos",
                desc: "Criativos com imagens que vendem o desejo. Antes e depois, resultados reais e depoimentos que geram confiança.",
              },
              {
                step: "02",
                icon: FileText,
                title: "Landing Page de Alta Conversão",
                desc: "Página exclusiva para cada procedimento, otimizada para transformar visitantes em agendamentos.",
              },
              {
                step: "03",
                icon: CalendarCheck,
                title: "Script de Vendas para sua Recepção",
                desc: "Treinamos sua equipe com scripts que convertem leads do WhatsApp em procedimentos agendados.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-[hsl(20,15%,85%)] z-10" />
                )}
                <div className="text-center p-8 rounded-2xl border border-[hsl(20,15%,90%)] bg-white">
                  <span
                    className="text-5xl font-bold text-[hsl(10,40%,55%)]/15"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.step}
                  </span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[hsl(10,40%,55%)]/10 mt-2 mb-4">
                    <item.icon className="w-6 h-6 text-[hsl(10,40%,50%)]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[hsl(350,20%,15%)] mb-3"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[hsl(350,10%,45%)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DIFERENCIAL ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-[hsl(350,25%,12%)]">
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, hsl(10,40%,70%) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <img src={imgProcedimento} alt="Procedimento estético" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(10,40%,70%)]/30 bg-[hsl(10,40%,70%)]/10 text-[hsl(10,40%,80%)] text-xs font-medium mb-6 uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-[hsl(10,40%,75%)]" />
                Nosso Diferencial
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Não somos apenas uma agência de marketing.{" "}
                <span className="text-[hsl(10,40%,75%)]">Somos especialistas</span> em lotar salas de procedimentos.
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Entendemos a jornada do paciente estético: do desejo ao agendamento. Criamos campanhas que falam a linguagem certa, para o público certo, no momento certo. Sua clínica lotada com rentabilidade.
              </p>
              <Button
                size="lg"
                onClick={handleCTA}
                className="bg-[hsl(10,40%,55%)] hover:bg-[hsl(10,40%,45%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
              >
                Solicitar Consultoria Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ESPECIALIDADES ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(20,15%,96%)]">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(10,40%,55%)]/20 bg-[hsl(10,40%,55%)]/5 text-[hsl(10,40%,45%)] text-xs font-medium mb-6 uppercase tracking-widest">
            <Eye className="w-4 h-4" />
            Procedimentos que Atendemos
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(350,20%,15%)] mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Botox, Preenchimento, Bioestimuladores, Fios de PDO, Laser, Peeling e muito mais
          </h2>
          <p className="text-[hsl(350,10%,45%)] text-base leading-relaxed mb-10">
            Seja qual for o procedimento principal da sua clínica, criamos campanhas específicas que educam, geram desejo e convertem. Cada estratégia é personalizada para o perfil do seu paciente ideal.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Harmonização Facial", "Botox", "Preenchimento Labial", "Bioestimuladores", "Skincare", "Laser CO2", "Peeling"].map((tag) => (
              <span key={tag} className="px-4 py-2 rounded-full bg-white border border-[hsl(20,15%,88%)] text-[hsl(350,20%,25%)] text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-[hsl(20,15%,96%)]">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(350,20%,15%)] mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Pronto para lotar sua clínica com{" "}
            <span className="text-[hsl(10,40%,50%)]">procedimentos de alto valor?</span>
          </h2>
          <p className="text-[hsl(350,10%,45%)] mb-10">
            Fale com nosso especialista em marketing para estética e receba uma consultoria estratégica personalizada.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="bg-[hsl(10,40%,55%)] hover:bg-[hsl(10,40%,45%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-bold group rounded-full w-full sm:w-auto"
          >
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
