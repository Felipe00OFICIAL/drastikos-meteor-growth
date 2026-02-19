import { ArrowRight, ShieldCheck, Sparkles, MapPin, Megaphone, HeadphonesIcon, Star, Filter, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/dentistas/clinica.webp";
import imgTecnologia from "@/assets/dentistas/tecnologia.webp";
import imgConsulta from "@/assets/dentistas/consulta.webp";

const Dentistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou dentista e gostaria de saber como lotar minha agenda com pacientes de alto valor.",
      "lp_dentistas_cta"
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
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(200,20%,10%)]/80 via-[hsl(200,20%,10%)]/70 to-[hsl(200,20%,10%)]/85" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(185,50%,55%)]/30 bg-[hsl(185,50%,55%)]/10 text-[hsl(185,50%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
              <Smile className="w-4 h-4 text-[hsl(185,50%,60%)]" />
              Marketing Odontológico Premium
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
              Marketing Digital para Dentistas
            </h1>
            <h2
              className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Transforme cliques em consultas de{" "}
              <span className="text-[hsl(185,50%,65%)]">alto valor.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago para dentistas que desejam atrair pacientes de implantes, lentes e estética. Agenda cheia com previsibilidade.
            </p>

            <Button
              size="lg"
              onClick={handleCTA}
              className="bg-[hsl(185,50%,45%)] hover:bg-[hsl(185,50%,35%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
            >
              Quero lotar minha agenda
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(210,20%,97%)] to-transparent" />
      </section>

      {/* ===== DORES ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(210,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(200,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Sua clínica merece pacientes que{" "}
            <span className="text-[hsl(185,50%,42%)]">valorizam</span> seu trabalho
          </h2>
          <p className="text-[hsl(200,15%,45%)] text-center max-w-xl mx-auto mb-16">
            Pare de competir por preço. Posicione-se como referência e atraia quem busca excelência.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Star,
                title: "Diferencie-se das clínicas populares",
                desc: "Posicionamento digital premium que atrai pacientes de implantes, lentes de contato e harmonização.",
              },
              {
                icon: Sparkles,
                title: "Atraia pacientes que valorizam seu trabalho",
                desc: "Campanhas direcionadas para quem busca qualidade, não o menor preço. Ticket médio mais alto.",
              },
              {
                icon: Filter,
                title: "Filtro inteligente de leads para seu WhatsApp",
                desc: "Receba apenas contatos qualificados, prontos para agendar procedimentos de alto valor.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl border border-[hsl(210,15%,90%)] bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[hsl(185,50%,45%)]/10 mb-6">
                  <item.icon className="w-7 h-7 text-[hsl(185,50%,40%)]" />
                </div>
                <h3
                  className="text-lg font-bold text-[hsl(200,20%,15%)] mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[hsl(200,15%,45%)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE BREAK ===== */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={imgTecnologia}
          alt="Tecnologia odontológica"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(200,20%,10%)]/60 via-[hsl(200,20%,10%)]/30 to-transparent" />
      </section>

      {/* ===== MÉTODO DRASTIKOS ===== */}
      <section className="py-20 sm:py-28 bg-[hsl(210,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(200,20%,15%)] text-center mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Método <span className="text-[hsl(185,50%,42%)]">Drastikos</span> para Odonto
          </h2>
          <p className="text-[hsl(200,15%,45%)] text-center max-w-xl mx-auto mb-16">
            Três passos comprovados para lotar sua agenda com pacientes de alto valor.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: MapPin,
                title: "Geolocalização Inteligente",
                desc: "Anúncios exibidos no raio da sua clínica. Alcançamos quem está perto e pronto para agendar.",
              },
              {
                step: "02",
                icon: Megaphone,
                title: "Anúncios Magnéticos",
                desc: "Criativos focados em estética e reabilitação oral que despertam desejo e geram cliques qualificados.",
              },
              {
                step: "03",
                icon: HeadphonesIcon,
                title: "Treinamento para sua Secretária",
                desc: "Ensinamos sua equipe a converter leads do WhatsApp em consultas agendadas com alta taxa de fechamento.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-12 right-0 translate-x-1/2 w-10 h-px bg-[hsl(210,15%,85%)] z-10" />
                )}
                <div className="text-center p-8 rounded-2xl border border-[hsl(210,15%,90%)] bg-white">
                  <span
                    className="text-5xl font-bold text-[hsl(185,50%,45%)]/15"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.step}
                  </span>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[hsl(185,50%,45%)]/10 mt-2 mb-4">
                    <item.icon className="w-6 h-6 text-[hsl(185,50%,40%)]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[hsl(200,20%,15%)] mb-3"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[hsl(200,15%,45%)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPLIANCE CFO ===== */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-[hsl(200,20%,10%)]">
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, hsl(185,50%,55%) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <div className="container mx-auto px-6 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl">
                <img src={imgConsulta} alt="Consulta odontológica" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(185,50%,55%)]/30 bg-[hsl(185,50%,55%)]/10 text-[hsl(185,50%,75%)] text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-[hsl(185,50%,60%)]" />
                Conformidade CFO
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Marketing em total conformidade com o{" "}
                <span className="text-[hsl(185,50%,65%)]">CFO.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                Nossas campanhas seguem rigorosamente as normas do Conselho Federal de Odontologia. Cada peça é revisada para garantir ética, profissionalismo e segurança para sua imagem.
              </p>
              <Button
                size="lg"
                onClick={handleCTA}
                className="bg-[hsl(185,50%,45%)] hover:bg-[hsl(185,50%,35%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-bold group rounded-full w-full sm:w-auto"
              >
                Solicitar Consultoria Estratégica
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-[hsl(210,20%,97%)]">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[hsl(200,20%,15%)] mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Pronto para lotar sua agenda com{" "}
            <span className="text-[hsl(185,50%,42%)]">pacientes de alto valor?</span>
          </h2>
          <p className="text-[hsl(200,15%,45%)] mb-10">
            Fale com nosso especialista em marketing odontológico e receba uma consultoria estratégica personalizada.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="bg-[hsl(185,50%,45%)] hover:bg-[hsl(185,50%,35%)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-bold group rounded-full w-full sm:w-auto"
          >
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
