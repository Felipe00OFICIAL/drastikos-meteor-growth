import ComparisonSection from "@/components/ComparisonSection";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, Leaf, MessageCircle, ChevronDown } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import PromoPopup from "@/components/PromoPopup";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import transformacaoImg from "@/assets/nutricionistas/transformacao-resultado.png";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

// Palette (page-scoped warm cream)
const C = {
  cream: "#faf8f4",
  cream2: "#f3efe8",
  ink: "#1a1510",
  ink2: "#2d2820",
  mute: "#7a7060",
  border: "#ddd8ce",
  teal: "#0d9e8a",
  tealLight: "#d6f1ec",
};

const HERO_IMG = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80";
const TRANSF_IMG = transformacaoImg;
const CTA_IMG = "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80";

const dores = [
  { n: "01", title: "Dependência de indicações", text: "A agenda oscila todo mês. Bons meses e meses vazios, sem controle sobre novos pacientes." },
  { n: "02", title: "Consulta avulsa sem recorrência", text: "O paciente faz a primeira consulta, some, e você nunca sabe se vai voltar." },
  { n: "03", title: "Honorários abaixo do valor", text: "Sem autoridade digital, o paciente compara você com a mais barata — e você perde." },
  { n: "04", title: "Instagram sem conversão", text: "Muitos posts, poucas mensagens. Dicas genéricas atraem quem quer o grátis." },
  { n: "05", title: "Invisível na sua especialidade", text: "Você domina nutrição esportiva ou SOP, mas o paciente ideal não te encontra." },
  { n: "06", title: "Medo de infringir o CFN", text: "Sem saber o que a Resolução 599 permite, você não faz marketing e fica para trás." },
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro do CFN",
];

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, fechei 4 programas de acompanhamento de 6 meses. To muito Feliz e quero agradecer a Caterine pelo excelente atendimento.", name: "Nutricionista Juliana F.", area: "Nutrição Esportiva · São Paulo", initial: "J" },
  { quote: "Tinha medo de fazer anúncios e infringir o CFN. A Drastikos criou toda a estratégia dentro da Resolução 599. Hoje meu Instagram converte seguidoras em pacientes toda semana.", name: "Nutricionista Beatriz M.", area: "Nutrição Clínica · Campinas", initial: "B" },
  { quote: "Lancei meu programa high ticket de R$3.500 com a estratégia da Drastikos. Fechei 6 vagas em 3 semanas. Nunca imaginei que teria fila de espera.", name: "Nutricionista Carolina R.", area: "Emagrecimento Hormonal · BH", initial: "C" },
];

const antes = [
  ["Modelo", "Consulta avulsa + \"retorno\""],
  ["Ticket", "R$150–R$280 por consulta"],
  ["Origem", "Indicação incerta"],
  ["Recorrência", "Paciente some após 1 consulta"],
  ["Adesão", "Baixa — sem acompanhamento"],
  ["Previsibilidade", "Oscila todo mês"],
];
const depois = [
  ["Modelo", "Programa 3–6 meses high ticket"],
  ["Ticket", "R$2.000–R$8.000 por programa"],
  ["Origem", "Google, Instagram e Maps"],
  ["Recorrência", "Contrato fechado — previsível"],
  ["Adesão", "Alta — monitoramento contínuo"],
  ["Previsibilidade", "Fluxo constante de leads"],
];

const comparativo = [
  ["Origem dos pacientes", "Indicação e sorte", "Google, Instagram e Maps"],
  ["Ticket por paciente", "R$150–R$280/consulta", "R$2.000–R$8.000/programa"],
  ["Previsibilidade", "Agenda oscila todo mês", "Contratos de 3 a 6 meses"],
  ["Posicionamento", "\"Mais uma nutri de dicas\"", "\"A referência em [nicho]\""],
  ["Adesão do paciente", "Some após 1ª consulta", "Acompanhamento contínuo"],
  ["Investimento", "Zero — fica para trás", "Time completo por R$199/mês"],
];

const WaveDivider = ({ flip = false, color = C.cream }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const FadeIn = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add("opacity-100", "translate-y-0")),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`opacity-0 translate-y-6 transition-all duration-700 ${className}`}>
      {children}
    </div>
  );
};

const OrganicImg = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`group relative overflow-hidden ${className}`} style={{ borderRadius: "24px 4px 24px 4px" }}>
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover transition-all duration-700"
      style={{ filter: "saturate(0.9) contrast(1.05)" }}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "saturate(1.1) contrast(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.filter = "saturate(0.9) contrast(1.05)")}
    />
    <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(13,158,138,0.12)" }} />
  </div>
);

const Nutricionistas = () => {
  const heroCTA = () => window.open(waLink("Olá! Sou nutricionista e quero escalar meu consultório com a Drastikos."), "_blank");
  const planCTA = () => window.open(waLink("Olá! Tenho interesse no plano de R$199 para nutricionistas."), "_blank");
  const finalCTA = () => window.open(waLink("Olá! Quero falar com um estrategista Drastikos para meu consultório de nutrição."), "_blank");
  const scrollToSolution = () => document.getElementById("solucao")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="min-h-screen" style={{ background: C.cream, color: C.ink, fontFamily: "'DM Sans', 'Inter', sans-serif" }}>
      <SEO
        title="Marketing Digital para Nutricionistas | Drastikos"
        description="Atraia pacientes de programas high ticket e construa autoridade digital com estratégias 100% dentro da Resolução 599 do CFN."
        path="/nutricionistas"
      />

      <Header />

      {/* ===== HERO ===== */}
      <section className="relative pt-20 lg:pt-28 overflow-hidden" style={{ background: C.cream }}>
        {/* Decorative radial circles */}
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(13,158,138,0.18) 0%, transparent 70%)" }}
          aria-hidden
        />
        <div
          className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(170,190,150,0.25) 0%, transparent 70%)" }}
          aria-hidden
        />

        <div className="container mx-auto px-5 sm:px-8 relative z-10 py-5 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
            <FadeIn>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-4 sm:mb-6"
                style={{ background: C.tealLight, border: `1px solid ${C.teal}40`, color: C.teal }}
              >
                <Leaf className="w-3 h-3 sm:w-4 sm:h-4" />
                CFN Res. 599 · Ética
              </div>
              <h1
                className="text-[28px] leading-[1.15] sm:text-5xl lg:text-6xl font-bold sm:leading-[1.1] mb-3 sm:mb-6"
                style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}
              >
                Transforme seu conhecimento em{" "}
                <em className="italic font-medium" style={{ color: C.teal }}>
                  agenda lotada.
                </em>
              </h1>
              <p className="text-[15px] sm:text-lg leading-snug sm:leading-relaxed mb-5 sm:mb-8 max-w-xl" style={{ color: C.mute }}>
                A Drastikos constrói sua presença digital para atrair quem quer pagar por transformação — não por consulta avulsa.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-10">
                <Button
                  size="lg"
                  onClick={heroCTA}
                  className="text-white border-0 px-6 sm:px-8 py-5 sm:py-6 text-[15px] sm:text-base font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                  style={{ background: C.teal }}
                >
                  <MessageCircle className="w-5 h-5 mr-1" />
                  Quero meu time agora.
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToSolution}
                  className="hidden sm:inline-flex bg-transparent px-8 py-6 text-base font-semibold rounded-full"
                  style={{ borderColor: C.border, color: C.ink }}
                >
                  Como funciona
                  <ChevronDown className="w-5 h-5 ml-1" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-3 text-[12px] sm:text-sm" style={{ color: C.mute }}>
                {["Sem fidelidade mínima", "Resultados em 30 dias", "CFN Res. 599 validado"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.teal }} />
                    {t}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn>
              <div className="relative">
                <OrganicImg src={HERO_IMG} alt="Prato colorido com vegetais frescos" className="w-full aspect-[4/3] sm:aspect-[4/5] shadow-2xl" />
                {/* Compact inline stats on mobile, floating card on desktop */}
                <div className="grid grid-cols-3 gap-2 mt-3 sm:hidden">
                  {[
                    { stat: "4×", label: "consultas premium" },
                    { stat: "R$199", label: "time completo/mês" },
                    { stat: "30d", label: "primeiros leads" },
                  ].map((s) => (
                    <div
                      key={s.stat}
                      className="bg-white rounded-xl p-2.5 text-center"
                      style={{ border: `1px solid ${C.border}` }}
                    >
                      <div className="text-lg font-bold leading-none mb-1" style={{ fontFamily: "'Playfair Display', serif", color: C.teal }}>
                        {s.stat}
                      </div>
                      <div className="text-[10px] leading-tight" style={{ color: C.mute }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="hidden sm:block absolute -bottom-8 -left-8 sm:-left-12 bg-white p-5 sm:p-6 max-w-[280px] shadow-2xl"
                  style={{ borderRadius: "12px 4px 12px 4px" }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest mb-3" style={{ color: C.teal }}>
                    Resultados Drastikos
                  </p>
                  <div className="space-y-3">
                    {[
                      { stat: "4×", label: "mais consultas de alto valor" },
                      { stat: "R$199", label: "time completo por mês" },
                      { stat: "30d", label: "para os primeiros leads" },
                    ].map((s) => (
                      <div key={s.stat} className="flex items-baseline gap-3">
                        <span className="text-2xl font-bold shrink-0" style={{ fontFamily: "'Playfair Display', serif", color: C.teal }}>
                          {s.stat}
                        </span>
                        <span className="text-xs leading-tight" style={{ color: C.mute }}>
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div style={{ background: C.cream }}>
        <WaveDivider color={C.ink} />
      </div>

      {/* ===== DORES ===== */}
      <section className="py-10 sm:py-24" style={{ background: C.ink }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <FadeIn className="text-center mb-7 sm:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
              Você se identifica?
            </span>
            <h2
              className="text-[22px] sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] sm:leading-tight max-w-3xl mx-auto"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A nutricionista invisível vende consulta. A visível vende{" "}
              <em className="italic font-medium" style={{ color: C.teal }}>
                transformação.
              </em>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
            {dores.map((d) => (
              <div
                key={d.n}
                className="group p-3.5 sm:p-7 transition-all duration-300 sm:hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px 4px 12px 4px",
                }}
              >
                <span
                  className="block text-xl sm:text-3xl font-bold mb-1.5 sm:mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", color: C.teal }}
                >
                  {d.n}
                </span>
                <h3 className="text-[13px] sm:text-lg font-bold text-white mb-1 sm:mb-2 leading-tight">{d.title}</h3>
                <p className="text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed text-white/75">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ background: C.ink }}>
        <WaveDivider flip color={C.cream} />
      </div>

      {/* ===== SOLUÇÃO MASONRY ===== */}
      <section id="solucao" className="py-10 sm:py-24 scroll-mt-24" style={{ background: C.cream }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <FadeIn className="text-center mb-7 sm:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
              A solução Drastikos
            </span>
            <h2
              className="text-[22px] sm:text-4xl lg:text-5xl font-bold leading-[1.2] sm:leading-tight max-w-3xl mx-auto"
              style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}
            >
              Tudo que você precisa para{" "}
              <em className="italic font-medium" style={{ color: C.teal }}>
                lotar a agenda com quem valoriza.
              </em>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
            {/* Featured card span 2 */}
            <div
              className="col-span-2 sm:col-span-2 lg:col-span-2 p-5 sm:p-10 text-white relative overflow-hidden"
              style={{ background: C.ink, borderRadius: "24px 4px 24px 4px" }}
            >
              <div
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-30"
                style={{ background: `radial-gradient(circle, ${C.teal} 0%, transparent 70%)` }}
                aria-hidden
              />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3 block" style={{ color: C.teal }}>
                Carro-chefe
              </span>
              <h3
                className="text-lg sm:text-3xl font-bold mb-2 sm:mb-4 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Google Ads para Nutricionistas
              </h3>
              <p className="text-[13px] sm:text-base text-white/70 leading-snug sm:leading-relaxed max-w-xl">
                Seus anúncios aparecem exatamente quando o paciente busca "nutricionista especialista em [área] + cidade". 100% dentro da Resolução 599 do CFN.
              </p>
            </div>

            {[
              { icon: "📱", title: "Instagram de Autoridade", text: "Conteúdo estratégico que posiciona você como referência no nicho — sem violar o CFN." },
              { icon: "📍", title: "Google Meu Negócio", text: "Seu consultório no mapa de quem busca nutricionista perto. Mais cliques, mais consultas." },
              { icon: "🎯", title: "Landing Page High Ticket", text: "Página dedicada ao seu programa premium, projetada para converter visitantes em vagas." },
              { icon: "💬", title: "Script de Conversão", text: "Roteiros prontos para WhatsApp e DM que transformam mensagens em consultas pagas." },
              { icon: "📊", title: "Relatório Mensal", text: "Você acompanha mês a mês onde investimos e quantos pacientes chegaram pelo digital." },
            ].map((c) => (
              <div
                key={c.title}
                className="group relative p-3.5 sm:p-7 bg-white overflow-hidden transition-all sm:hover:-translate-y-1"
                style={{ border: `1px solid ${C.border}`, borderRadius: "12px 4px 12px 4px" }}
              >
                <span
                  className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                  style={{ background: C.teal }}
                />
                <div className="text-xl sm:text-3xl mb-1.5 sm:mb-3">{c.icon}</div>
                <h4 className="text-[13px] sm:text-lg font-bold mb-1 sm:mb-2 leading-tight" style={{ color: C.ink }}>
                  {c.title}
                </h4>
                <p className="text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed" style={{ color: C.mute }}>
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ANTES E DEPOIS ===== */}
      <section className="py-10 sm:py-24" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <FadeIn className="text-center mb-7 sm:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
              A virada
            </span>
            <h2
              className="text-[22px] sm:text-4xl lg:text-5xl font-bold leading-[1.2] sm:leading-tight max-w-3xl mx-auto"
              style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}
            >
              Consulta avulsa vs.{" "}
              <em className="italic font-medium" style={{ color: C.teal }}>
                programa de transformação.
              </em>
            </h2>
          </FadeIn>

          <div className="relative grid md:grid-cols-2 gap-4 sm:gap-8">
            {/* Antes */}
            <div className="bg-white overflow-hidden" style={{ border: `1px solid ${C.border}`, borderRadius: "24px 4px 24px 4px" }}>
              <div className="p-3 sm:p-5 text-center font-bold text-sm sm:text-base" style={{ background: "rgba(220,80,80,0.08)", color: "#b94b4b" }}>
                ❌ Sem estratégia
              </div>
              <div className="divide-y" style={{ borderColor: C.border }}>
                {antes.map(([k, v]) => (
                  <div key={k} className="px-4 py-3 sm:p-5 flex flex-col gap-0.5 sm:gap-1">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold" style={{ color: C.mute }}>
                      {k}
                    </span>
                    <span className="text-[13px] sm:text-base font-medium" style={{ color: "#b94b4b" }}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Depois */}
            <div
              className="bg-white overflow-hidden md:order-last"
              style={{ border: `2px solid ${C.teal}`, borderRadius: "4px 24px 4px 24px" }}
            >
              <div className="p-3 sm:p-5 text-center font-bold text-sm sm:text-base" style={{ background: C.tealLight, color: C.teal }}>
                ✅ Com Drastikos
              </div>
              <div className="divide-y" style={{ borderColor: C.border }}>
                {depois.map(([k, v]) => (
                  <div key={k} className="px-4 py-3 sm:p-5 flex flex-col gap-0.5 sm:gap-1">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold" style={{ color: C.mute }}>
                      {k}
                    </span>
                    <span className="text-[13px] sm:text-base font-semibold" style={{ color: C.teal }}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* VS circle */}
            <div
              className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full items-center justify-center text-white font-bold z-10 shadow-xl"
              style={{ background: C.ink, fontFamily: "'Playfair Display', serif" }}
            >
              VS
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRANSFORMAÇÃO IMG ===== */}
      <section className="py-10 sm:py-24 bg-white">
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
            <FadeIn>
              <OrganicImg src={TRANSF_IMG} alt="Nutricionista com resultado: paciente mostrando perda de medidas" className="w-full aspect-[5/4] sm:aspect-[4/3] shadow-xl" />
            </FadeIn>
            <FadeIn>
              <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
                Posicionamento
              </span>
              <h3 className="text-[22px] sm:text-4xl font-bold mb-3 sm:mb-5 leading-[1.2] sm:leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}>
                A nutricionista referência não disputa preço.{" "}
                <em className="italic font-medium" style={{ color: C.teal }}>
                  Ela é escolhida.
                </em>
              </h3>
              <p className="text-[15px] sm:text-lg mb-5 sm:mb-6 leading-snug sm:leading-relaxed" style={{ color: C.mute }}>
                Quando seu posicionamento é sólido, o paciente não compara — ele te procura. A Drastikos transforma sua expertise clínica em uma marca pessoal que vende programas de transformação.
              </p>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "Posicionamento de autoridade no seu nicho",
                  "Funil de conteúdo que educa e converte",
                  "Estratégia 100% validada pelo CFN",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2.5 sm:gap-3">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: C.teal }} />
                    <span className="text-[14px] sm:text-base" style={{ color: C.ink }}>{b}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>



      <ComparisonSection />

      {/* ===== PREÇO ===== */}
      <section id="precos" className="py-10 sm:py-24 bg-white scroll-mt-28">
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
            <FadeIn>
              <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
                Investimento
              </span>
              <h2 className="text-[22px] sm:text-4xl lg:text-5xl font-bold leading-[1.2] sm:leading-tight mb-3 sm:mb-5" style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}>
                Time completo. Preço de uma{" "}
                <em className="italic font-medium" style={{ color: C.teal }}>
                  assinatura de software.
                </em>
              </h2>
              <p className="text-[15px] sm:text-lg leading-snug sm:leading-relaxed mb-5 sm:mb-8" style={{ color: C.mute }}>
                Por menos do que um software premium, você tem um time inteiro de marketing trabalhando pela sua carreira todos os dias.
              </p>
              <Button
                size="lg"
                onClick={planCTA}
                className="hidden sm:inline-flex text-white border-0 px-8 py-6 text-base font-semibold rounded-full shadow-lg hover:shadow-xl"
                style={{ background: C.teal }}
              >
                <MessageCircle className="w-5 h-5 mr-1" />
                Começar agora
              </Button>
            </FadeIn>

            <FadeIn>
              <div
                className="relative p-5 sm:p-10"
                style={{ background: C.cream, border: `2px solid ${C.teal}`, borderRadius: "24px 4px 24px 4px" }}
              >
                <span
                  className="absolute -top-3 right-4 sm:right-6 px-3 sm:px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white rounded-full rotate-3 shadow-md"
                  style={{ background: C.teal }}
                >
                  Mais escolhido
                </span>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
                  Plano nutricionista mensal
                </p>
                <div className="flex items-baseline gap-2 mb-1.5 sm:mb-2">
                  <span className="text-4xl sm:text-6xl font-bold leading-none" style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}>
                    R$199
                  </span>
                  <span className="text-base sm:text-lg" style={{ color: C.mute }}>
                    /mês
                  </span>
                </div>
                <p className="text-[13px] sm:text-base mb-5 sm:mb-8" style={{ color: C.mute }}>
                  Time completo de marketing nutricional
                </p>
                <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-8">
                  {checklist.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 sm:gap-3">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: C.teal }} />
                      <span className="text-[13.5px] sm:text-base" style={{ color: C.ink }}>
                        {c}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-[8px] sm:text-[10px] leading-snug text-red-600 mb-5 sm:mb-6">
                  Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
                </p>
                <Button
                  size="lg"
                  onClick={planCTA}
                  className="w-full text-white border-0 py-5 sm:py-6 text-[15px] sm:text-base font-semibold rounded-full shadow-lg hover:shadow-xl"
                  style={{ background: C.teal }}
                >
                  <MessageCircle className="w-5 h-5 mr-1" />
                  Quero começar
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== PROVA SOCIAL ===== */}
      <section className="py-10 sm:py-24" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <FadeIn className="text-center mb-7 sm:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
              Quem já cresceu
            </span>
            <h2 className="text-[22px] sm:text-4xl lg:text-5xl font-bold leading-[1.2] sm:leading-tight max-w-3xl mx-auto" style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}>
              Nutricionistas que transformaram conhecimento em{" "}
              <em className="italic font-medium" style={{ color: C.teal }}>
                carreira sólida.
              </em>
            </h2>
          </FadeIn>

          {/* Mobile: horizontal carousel */}
          <div className="md:hidden -mx-5 px-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: "none" }}>
            <div className="flex gap-3 pb-2">
              {depoimentos.map((d) => (
                <div
                  key={d.name}
                  className="relative bg-white p-5 flex flex-col snap-center shrink-0 w-[82vw] max-w-[320px]"
                  style={{ border: `1px solid ${C.border}`, borderRadius: "12px 4px 12px 4px" }}
                >
                  <div className="flex gap-0.5 mb-2" aria-label="5 estrelas">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-sm">★</span>
                    ))}
                  </div>
                  <p className="italic text-[13.5px] leading-snug mb-4 flex-1" style={{ color: C.ink }}>
                    {d.quote}
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t" style={{ borderColor: C.border }}>
                    <div className="w-9 h-9 rounded-full text-white font-bold flex items-center justify-center text-sm" style={{ background: C.teal }}>
                      {d.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-[12.5px] leading-tight" style={{ color: C.ink }}>{d.name}</p>
                      <p className="text-[10.5px]" style={{ color: C.mute }}>{d.area}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div
                key={d.name}
                className="relative bg-white p-7 sm:p-8 flex flex-col"
                style={{ border: `1px solid ${C.border}`, borderRadius: "12px 4px 12px 4px" }}
              >
                <span
                  className="absolute top-4 right-6 text-7xl leading-none pointer-events-none select-none"
                  style={{ fontFamily: "'Playfair Display', serif", color: C.teal, opacity: 0.2 }}
                  aria-hidden
                >
                  "
                </span>
                <div className="flex gap-1 mb-3" aria-label="5 estrelas">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-lg">★</span>
                  ))}
                </div>
                <p className="italic leading-relaxed mb-6 flex-1" style={{ color: C.ink }}>
                  {d.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: C.border }}>
                  <div className="w-11 h-11 rounded-full text-white font-bold flex items-center justify-center" style={{ background: C.teal }}>
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: C.ink }}>{d.name}</p>
                    <p className="text-xs" style={{ color: C.mute }}>{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TABELA COMPARATIVA ===== */}
      <section className="py-10 sm:py-24" style={{ background: C.ink }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-5xl">
          <FadeIn className="text-center mb-7 sm:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2 sm:mb-3" style={{ color: C.teal }}>
              Por que a Drastikos?
            </span>
            <h2 className="text-[22px] sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] sm:leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Nutricionista comum vs.{" "}
              <em className="italic font-medium" style={{ color: C.teal }}>
                referência no nicho.
              </em>
            </h2>
          </FadeIn>

          {/* Mobile: compact cards */}
          <div className="md:hidden space-y-2.5">
            {comparativo.map(([crit, sem, com]) => (
              <div
                key={crit}
                className="p-4"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px 4px 12px 4px" }}
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-white/80 mb-2">{crit}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg p-2.5" style={{ background: "rgba(220,80,80,0.08)" }}>
                    <p className="text-[10px] uppercase font-semibold mb-1 text-red-300/70">Sem estratégia</p>
                    <p className="text-[12.5px] leading-tight text-red-300/90">{sem}</p>
                  </div>
                  <div className="rounded-lg p-2.5" style={{ background: "rgba(13,158,138,0.10)" }}>
                    <p className="text-[10px] uppercase font-semibold mb-1" style={{ color: C.teal, opacity: 0.7 }}>Com Drastikos</p>
                    <p className="text-[12.5px] leading-tight font-medium" style={{ color: C.teal }}>{com}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: original table */}
          <div
            className="hidden md:block overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px 4px 12px 4px" }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm sm:text-base">
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                    <th className="text-left p-4 sm:p-5 font-bold text-white">Critério</th>
                    <th className="text-left p-4 sm:p-5 font-bold text-red-400">Sem estratégia</th>
                    <th className="text-left p-4 sm:p-5 font-bold" style={{ color: C.teal }}>Com Drastikos</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativo.map(([crit, sem, com], i) => (
                    <tr key={crit} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }}>
                      <td className="p-4 sm:p-5 font-semibold text-white" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{crit}</td>
                      <td className="p-4 sm:p-5 text-red-300/90" style={{ background: "rgba(220,80,80,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{sem}</td>
                      <td className="p-4 sm:p-5 font-medium" style={{ color: C.teal, background: "rgba(13,158,138,0.07)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{com}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-12 sm:py-28 overflow-hidden pb-28 sm:pb-28" style={{ background: C.cream }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at center, rgba(13,158,138,0.18) 0%, transparent 60%)" }}
          aria-hidden
        />
        <div className="absolute inset-0 opacity-20">
          <img src={CTA_IMG} alt="" className="w-full h-full object-cover" style={{ filter: "saturate(0.7)" }} />
        </div>
        <div className="container mx-auto px-5 sm:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-[24px] sm:text-4xl lg:text-5xl font-bold leading-[1.2] sm:leading-tight mb-3 sm:mb-5" style={{ fontFamily: "'Playfair Display', serif", color: C.ink }}>
            Pronta para lotar a agenda com pacientes que{" "}
            <em className="italic font-medium" style={{ color: C.teal }}>
              investem em transformação?
            </em>
          </h2>
          <p className="text-[15px] sm:text-lg mb-6 sm:mb-10 max-w-2xl mx-auto leading-snug sm:leading-normal" style={{ color: C.mute }}>
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito do seu consultório.
          </p>
          <Button
            size="lg"
            onClick={finalCTA}
            className="bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 px-7 sm:px-10 py-5 sm:py-7 text-[15px] sm:text-lg font-semibold rounded-full shadow-xl group"
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            Falar com estrategista agora
            <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-[12.5px] sm:text-sm mt-4 sm:mt-6" style={{ color: C.mute }}>
            Sem compromisso · Diagnóstico 100% gratuito · Resposta em minutos
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-6 sm:py-16" style={{ background: C.ink2 }}>
        <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img src={logoWhite} alt="Drastikos" className="h-10 mb-4" />
              <p className="text-sm leading-relaxed text-white/75">
                Av. Brig. Luís Antônio, 2367 Sala 911 · Jardim Paulista · SP
                <br />
                CNPJ: 62.322.124/0001-40
              </p>
            </div>
            <div className="md:text-right">
              <p className="font-semibold text-sm sm:text-base" style={{ color: C.teal }}>
                Marketing nutricional ético · CFN Res. 599 validado
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-white via-white to-white/90 backdrop-blur-sm" style={{ borderTop: `1px solid ${C.border}` }}>
        <Button
          onClick={finalCTA}
          className="w-full bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 py-5 text-[15px] font-semibold rounded-full shadow-xl"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Falar com Especialista
        </Button>
      </div>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Nutricionistas;
