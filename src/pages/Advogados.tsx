import { ArrowRight, ShieldCheck, Users, Filter, Search, GitBranch, BarChart3, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgEscritorio from "@/assets/advogados/escritorio.webp";
import imgBiblioteca from "@/assets/advogados/biblioteca.webp";
import imgReuniao from "@/assets/advogados/reuniao.webp";

const Advogados = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou advogado(a) e gostaria de solicitar uma Consultoria Estratégica de Marketing Jurídico.",
      "lp_advogados_cta"
    );
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Logo top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={imgEscritorio} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[hsl(220,40%,10%)]/85" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto">
            <div className="flex-1 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(40,50%,55%)]/30 bg-[hsl(40,50%,55%)]/10 text-[hsl(40,50%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
                <Scale className="w-4 h-4 text-[hsl(40,50%,60%)]" />
                Marketing Jurídico Ético
              </div>

              <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
                Marketing Digital para Advogados
              </h1>
              <h2
                className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Transforme seu escritório em uma máquina de{" "}
                <span className="text-[hsl(40,50%,65%)]">prospecção ética.</span>
              </h2>

              <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
                Estratégias de tráfego pago validadas pelo provimento 205/21 da OAB. Atraia causas de alto valor todos os dias.
              </p>

              <Button
                size="lg"
                onClick={handleCTA}
                className="bg-[hsl(40,50%,55%)] hover:bg-[hsl(40,50%,45%)] text-[hsl(220,40%,10%)] border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
              >
                Quero escalar meu escritório agora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(220,25%,97%)] to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(220,25%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(220,40%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            O que seu escritório <span className="text-[hsl(40,50%,50%)]">merece</span>
          </h2>
          <p className="text-[hsl(220,15%,45%)] text-center max-w-xl mx-auto mb-16">
            Pare de depender do acaso. Construa um fluxo previsível de clientes qualificados.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Users,
                title: "Chega de depender apenas de indicações",
                desc: "Atraia clientes qualificados de forma contínua com posicionamento digital estratégico.",
              },
              {
                icon: Filter,
                title: "Filtro de leads qualificados",
                desc: "Receba apenas contatos de clientes com causas de alto valor, prontos para contratar.",
              },
              {
                icon: ShieldCheck,
                title: "Segurança perante a OAB",
                desc: "Marketing 100% alinhado ao provimento 205/21. Sem riscos éticos para sua reputação.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl border border-[hsl(220,20%,90%)] bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[hsl(220,40%,15%)]/10 mb-6">
                  <item.icon className="w-7 h-7 text-[hsl(220,40%,25%)]" />
                </div>
                <h3
                  className="text-lg font-bold text-[hsl(220,40%,15%)] mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[hsl(220,15%,45%)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={imgBiblioteca}
          alt="Biblioteca jurídica"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(220,40%,10%)]/60 via-[hsl(220,40%,10%)]/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(220,25%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(220,40%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Método <span className="text-[hsl(40,50%,50%)]">Drastikos</span>
          </h2>
          <p className="text-[hsl(220,15%,45%)] text-center max-w-xl mx-auto mb-16">
            Três passos comprovados para transformar sua presença digital em clientes de alto valor.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: Search,
                title: "Análise de Nicho Jurídico",
                desc: "Mapeamos sua área de atuação, concorrência e oportunidades de posicionamento no digital.",
              },
              {
                step: "02",
                icon: GitBranch,
                title: "Funil de Atendimento",
                desc: "Criamos um funil completo: Landing Page + WhatsApp para converter visitantes em consultas.",
              },
              {
                step: "03",
                icon: BarChart3,
                title: "Dashboard de ROI",
                desc: "Acompanhe leads, consultas agendadas e retorno sobre investimento em tempo real.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-[hsl(220,20%,85%)] z-10" />
                )}
                <div className="text-center p-8 rounded-2xl border border-[hsl(220,20%,90%)] bg-white">
                  <span
                    className="text-5xl font-bold text-[hsl(40,50%,55%)]/15"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.step}
                  </span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[hsl(220,40%,15%)]/10 mt-2 mb-4">
                    <item.icon className="w-6 h-6 text-[hsl(220,40%,25%)]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[hsl(220,40%,15%)] mb-3"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[hsl(220,15%,45%)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPLIANCE ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-[hsl(220,40%,10%)]">
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, hsl(40,50%,55%) 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }} />
        </div>
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <img src={imgReuniao} alt="Profissionais jurídicos" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(40,50%,55%)]/30 bg-[hsl(40,50%,55%)]/10 text-[hsl(40,50%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-[hsl(40,50%,60%)]" />
                Conformidade OAB
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Garantia de{" "}
                <span className="text-[hsl(40,50%,65%)]">Compliance Total.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Nossas campanhas são informativas e discretas, respeitando o rigor ético da advocacia brasileira. Cada peça é revisada para estar em total conformidade com o provimento 205/21 da OAB.
              </p>
              <Button
                size="lg"
                onClick={handleCTA}
                className="bg-[hsl(40,50%,55%)] hover:bg-[hsl(40,50%,45%)] text-[hsl(220,40%,10%)] border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
              >
                Solicitar Consultoria Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-[hsl(220,25%,97%)]">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(220,40%,15%)] mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Pronto para escalar seu escritório com{" "}
            <span className="text-[hsl(40,50%,50%)]">causas de alto valor?</span>
          </h2>
          <p className="text-[hsl(220,15%,45%)] mb-10">
            Fale com nosso especialista em marketing jurídico e receba uma consultoria estratégica personalizada.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="bg-[hsl(40,50%,55%)] hover:bg-[hsl(40,50%,45%)] text-[hsl(220,40%,10%)] border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-bold group rounded-full w-full sm:w-auto"
          >
            Quero escalar meu escritório agora
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default Advogados;
