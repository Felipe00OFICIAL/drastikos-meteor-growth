import ComparisonSection from "@/components/ComparisonSection";
import { ArrowRight, Check, Sparkles, MessageCircle, ChevronDown, CalendarCheck, Banknote, MessageSquare, FileText, BarChart3, Plug } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";
import PromoPopup from "@/components/PromoPopup";
import EspecialidadesEstetica from "@/components/EspecialidadesEstetica";
import logoWhite from "@/assets/logo-white.png";
import advisoryImg from "@/assets/advisory-consulting.jpg.asset.json";
import automacoesTI from "@/assets/advogados/automacoes-ti.jpg";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const HERO_IMG = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=85";
const AUTHORITY_IMG = "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80";

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, lotei minha agenda de harmonização facial. Os pacientes chegam já decididos, sem pedir desconto.", name: "Dra. Amanda R.", area: "Harmonização Facial · São Paulo", initial: "A" },
  { quote: "Apesar da minha demora para escolher e ficar mudando o projeto, acredito que ficou perfeito. Vocês são uns dos melhores do mercado.", name: "Fernanda M.", area: "Clínica Estética Premium", initial: "F" },
  { quote: "A Drastikos transformou completamente nosso posicionamento. Hoje atraímos exatamente o público que queríamos.", name: "Juliana C.", area: "Estética Corporal · Campinas", initial: "J" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Estetica = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero um diagnóstico gratuito para minha clínica de estética."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing para Clínicas de Estética Premium | Drastikos"
        description="Posicionamento, tráfego e autoridade para clínicas de estética, harmonização facial e protocolos high ticket — sua agenda lotada de pacientes premium."
        path="/estetica"
      />

      <Header />

      {/* ===== HERO ===== */}
      <section className="relative pt-20 lg:pt-28 min-h-[88vh] sm:min-h-[90vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-foreground">
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }}
        >
          <OptimizedImage
            src={HERO_IMG}
            alt="Clínica de estética premium"
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 lg:hidden">
          <OptimizedImage
            src={HERO_IMG}
            alt=""
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/70 to-foreground/90" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-12 relative z-10 py-5 lg:py-24">
          <div className="grid lg:grid-cols-1 gap-5 lg:gap-10 items-center">
            <div className="text-background">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full glass-dark text-white/80 text-[10px] lg:text-xs font-medium mb-4 lg:mb-6 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" />
                <span className="hidden sm:inline">Estética Premium · Alta Conversão · ANVISA</span>
                <span className="sm:hidden">Estética Premium · ANVISA</span>
              </div>
              <h1 className="text-4xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-3 lg:mb-5 text-white">
                Sua clínica não precisa de mais seguidores. Precisa de pacientes <span className="text-accent">dispostos a pagar por transformação.</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      <EspecialidadesEstetica />

      <WaveDivider flip color="hsl(var(--muted))" />

      <ComparisonSection />

      {/* ===== PROVA SOCIAL ===== */}
      <section className="py-8 sm:py-16 lg:py-24 bg-background">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-6 sm:mb-12 lg:mb-16 px-2">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Quem já cresceu
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground max-w-3xl mx-auto lg:leading-tight">
              Clínicas que pararam de competir por preço — e passaram a ditar valor.
            </h2>
          </div>
          <div className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {depoimentos.map((d) => (
              <div key={d.name} className="bg-card border border-border rounded-xl p-5 flex flex-col shrink-0 w-[82%] snap-center">
                <span className="font-serif text-4xl text-accent leading-none mb-1" aria-hidden>“</span>
                <p className="italic text-foreground/85 text-[14px] leading-relaxed mb-4 flex-1">{d.quote}</p>
                <div className="flex items-center gap-2.5 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full gradient-cta text-white font-bold flex items-center justify-center text-sm">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-[13px] leading-tight">{d.name}</p>
                    <p className="text-[11px] text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div key={d.name} className="bg-card border border-border rounded-2xl p-7 sm:p-8 hover:shadow-card transition-all duration-300 flex flex-col">
                <span className="font-serif text-6xl text-accent leading-none mb-2" aria-hidden>“</span>
                <p className="italic text-foreground/85 leading-relaxed mb-6 flex-1">{d.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full gradient-cta text-white font-bold flex items-center justify-center">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONSULTORIA DRASTIKOS ===== */}
      <section id="consultoria" className="py-12 sm:py-16 lg:py-24 bg-muted scroll-mt-24">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8 sm:gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-[9px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
                Consultoria Drastikos
              </span>
              <img
                src={advisoryImg.url}
                alt="Advisory & Consulting Drastikos"
                loading="lazy"
                className="lg:hidden w-full h-auto rounded-xl shadow-md object-cover mb-4"
              />
              <h2 className="text-[16px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground lg:leading-tight mb-3 sm:mb-5">
                Você domina a técnica. Mas ninguém te ensinou a gerir uma clínica.
              </h2>
              <div className="space-y-3 sm:space-y-5 text-[12px] sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
                <p>
                  É por isso que tantas clínicas de estética altamente competentes tecnicamente enfrentam os mesmos problemas: agenda cheia, mas faturamento abaixo do esperado. Processos que dependem de você para funcionar. Custos com produtos e equipamentos que crescem mais rápido que a receita. Decisões financeiras tomadas no feeling, sem dados.
                </p>
                <p>
                  A Drastikos oferece consultoria especializada para profissionais que querem transformar sua clínica em um negócio sólido — sem perder o foco no que realmente importa: as suas pacientes.
                </p>
              </div>

              <div className="mt-6 sm:mt-10">
                <h3 className="text-[14px] sm:text-xl lg:text-2xl font-bold text-foreground mb-3 sm:mb-5">
                  O que fazemos pelo seu negócio
                </h3>
                <Accordion type="single" collapsible className="w-full">
                  {[
                    {
                      title: "Mapeamento de processos",
                      text: "Identificamos gargalos e riscos na operação da sua clínica: desde o agendamento até o faturamento, passando pelo controle de estoque de produtos, gestão de equipamentos e a equipe. Mais transparência, menos erros e mais tempo para você atender.",
                    },
                    {
                      title: "Performance e rentabilidade",
                      text: "Revisamos sua estrutura de custos por procedimento, analisamos margem real de cada protocolo e apresentamos caminhos concretos para aumentar a rentabilidade — sem comprometer a qualidade do atendimento premium.",
                    },
                    {
                      title: "Transformação digital",
                      text: "Mapeamos as ferramentas certas para automatizar o que pode ser automatizado, integrar sistemas de agenda, prontuário e financeiro, e reduzir o retrabalho que consome o tempo da sua equipe todos os dias.",
                    },
                    {
                      title: "Estratégia de negócios",
                      text: "Planejamento personalizado com metas claras, indicadores reais e acompanhamento próximo — para que as decisões da sua clínica sejam tomadas com dados, não com intuição.",
                    },
                  ].map((item, i) => (
                    <AccordionItem key={item.title} value={`item-${i}`} className="border-border">
                      <AccordionTrigger className="text-left text-[13px] sm:text-base lg:text-lg font-semibold text-foreground hover:no-underline py-3 sm:py-4">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-[12px] sm:text-base text-muted-foreground leading-relaxed">
                        {item.text}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <div className="mt-5 sm:mt-8 space-y-3 sm:space-y-4 text-[12px] sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
                  <p>
                    A consultoria Drastikos não entrega relatórios que ficam na gaveta. Trabalhamos lado a lado com você, do diagnóstico à implementação, medindo resultados em cada etapa.
                  </p>
                  <p className="font-semibold text-foreground">
                    Se a sua clínica tem potencial, mas os números ainda não refletem isso — é hora de conversar.
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex justify-end">
              <img
                src={advisoryImg.url}
                alt="Advisory & Consulting Drastikos"
                loading="lazy"
                className="w-full max-w-[860px] h-auto rounded-xl lg:rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <WaveDivider color="hsl(var(--background))" />

      {/* ===== PROVA SOCIAL ===== */}
      <section className="py-8 sm:py-16 lg:py-24 bg-background">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-6 sm:mb-12 lg:mb-16 px-2">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Quem já cresceu
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground max-w-3xl mx-auto lg:leading-tight">
              Clínicas que pararam de competir por preço — e passaram a ditar valor.
            </h2>
          </div>
          <div className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {depoimentos.map((d) => (
              <div key={d.name} className="bg-card border border-border rounded-xl p-5 flex flex-col shrink-0 w-[82%] snap-center">
                <span className="font-serif text-4xl text-accent leading-none mb-1" aria-hidden>“</span>
                <p className="italic text-foreground/85 text-[14px] leading-relaxed mb-4 flex-1">{d.quote}</p>
                <div className="flex items-center gap-2.5 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full gradient-cta text-white font-bold flex items-center justify-center text-sm">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-[13px] leading-tight">{d.name}</p>
                    <p className="text-[11px] text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div key={d.name} className="bg-card border border-border rounded-2xl p-7 sm:p-8 hover:shadow-card transition-all duration-300 flex flex-col">
                <span className="font-serif text-6xl text-accent leading-none mb-2" aria-hidden>“</span>
                <p className="italic text-foreground/85 leading-relaxed mb-6 flex-1">{d.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full gradient-cta text-white font-bold flex items-center justify-center">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AUTOMAÇÕES DRASTIKOS T.I ===== */}
      <section className="py-14 sm:py-24 lg:py-32 bg-muted">
        <div className="w-full px-4 sm:px-6 lg:px-12">

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 sm:mb-24">
            <div className="relative order-2 lg:order-1 hidden lg:block">
              <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-br from-accent/20 via-transparent to-primary/10 blur-2xl rounded-3xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl border border-border/60 shadow-2xl">
                <OptimizedImage
                  src={automacoesTI}
                  alt="Automação e inteligência artificial integrando a operação da clínica de estética"
                  placeholderColor="hsl(220 40% 8%)"
                  className="w-full h-auto object-cover aspect-square"
                  containerClassName="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="hidden sm:flex absolute -bottom-6 -right-4 lg:-right-8 bg-card border border-border rounded-2xl shadow-xl px-5 py-4 items-center gap-3 max-w-[260px]">
                <div className="w-10 h-10 rounded-xl gradient-cta flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Implementação</p>
                  <p className="text-sm font-semibold text-foreground leading-tight">Sob medida, sem travar a operação</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-accent mb-4">
                Automações Drastikos · T.I
              </span>
              <img
                src={automacoesTI}
                alt="Automação e inteligência artificial integrando a operação da clínica de estética"
                loading="lazy"
                className="lg:hidden w-full h-auto rounded-xl shadow-md object-cover mb-4"
              />
              <h2 className="text-[28px] leading-tight sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Pare de apagar incêndio na operação. <span className="text-accent">Automatize.</span>
              </h2>
              <p className="text-[15px] sm:text-base lg:text-lg text-muted-foreground leading-relaxed mb-5">
                Você passou anos aprimorando sua técnica. Construiu reputação, conquistou pacientes, estruturou uma clínica. Mesmo assim, boa parte do seu dia ainda é consumida por agendamentos manuais, cobranças em aberto, lembretes que ninguém enviou e fichas de anamnese que alguém precisa assinar.
              </p>
              <p className="text-[15px] sm:text-base lg:text-lg text-foreground font-semibold mb-5">
                Isso não é falta de organização. É falta de tecnologia certa.
              </p>
              <p className="text-[14px] sm:text-base text-muted-foreground leading-relaxed">
                A Drastikos implementa automações sob medida para clínicas que querem voltar a focar no que gera resultado: atender bem, crescer com consistência e ter controle real do negócio — sem departamento de T.I interno, sem contratos complexos e sem treinamentos intermináveis.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-px bg-border/60 border border-border/60 rounded-2xl overflow-hidden mb-16 sm:mb-24">
            {[
              { stat: "55%", label: "dos profissionais já usam IA na rotina diária" },
              { stat: "30%", label: "do tempo de trabalho é gasto em tarefas automatizáveis" },
              { stat: "3×", label: "mais produtividade média após implementação" },
            ].map((s) => (
              <div key={s.stat} className="bg-card p-8 sm:p-10 text-center">
                <div className="text-5xl sm:text-6xl font-bold gradient-text mb-3 leading-none">{s.stat}</div>
                <p className="text-[13px] sm:text-sm text-muted-foreground leading-relaxed max-w-[220px] mx-auto">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="max-w-6xl mx-auto mb-16 sm:mb-24">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-accent mb-3">
                Escopo
              </span>
              <h3 className="text-[22px] sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                O que automatizamos
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 border border-border/60 rounded-2xl overflow-hidden">
              {[
                { Icon: CalendarCheck, title: "Atendimento e agendamento", text: "Confirmações automáticas, lembretes por WhatsApp, reagendamentos sem intervenção humana e triagem de novas pacientes antes do primeiro contato." },
                { Icon: Banknote, title: "Cobrança e financeiro", text: "Régua de cobrança automatizada, parcelamento de protocolos, alertas de inadimplência e relatórios de fluxo de caixa sem planilha manual." },
                { Icon: MessageSquare, title: "Comunicação e relacionamento", text: "Sequências automáticas de pós-procedimento, pesquisas de satisfação, reativação de pacientes inativas e nutrição de leads que ainda não fecharam o protocolo." },
                { Icon: FileText, title: "Anamnese e contratos", text: "Geração automática de fichas de anamnese, termos de consentimento e contratos — preenchidos e assinados pela própria paciente antes da sessão." },
                { Icon: BarChart3, title: "Gestão e indicadores", text: "Dashboards em tempo real com os números que importam: taxa de retorno, ticket médio, no-show, conversão de novos contatos e rentabilidade por protocolo." },
                { Icon: Plug, title: "Integrações sob medida", text: "Conectamos as ferramentas que você já usa — sistema de clínica, agenda, WhatsApp, e-mail e ERP — em um único fluxo sem retrabalho." },
              ].map((item) => (
                <div key={item.title} className="bg-card p-7 sm:p-8 hover:bg-card/80 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                    <item.Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
                  </div>
                  <h4 className="font-bold text-foreground text-[16px] sm:text-lg mb-2">{item.title}</h4>
                  <p className="text-[13px] sm:text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-accent mb-3">
              Diferencial
            </span>
            <h3 className="text-[22px] sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
              Por que a Drastikos?
            </h3>
            <div className="space-y-5 text-[15px] sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
              <p>
                Não somos uma empresa de software. Somos especialistas em entender a rotina da sua clínica e construir automações que realmente funcionam no dia a dia — integradas às ferramentas que você já usa, implementadas sem travar a operação e com suporte próximo em cada etapa.
              </p>
              <p className="text-foreground font-semibold">
                Se a sua equipe ainda resolve manualmente o que poderia ser automático — é hora de mudar isso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={AUTHORITY_IMG}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-12 relative z-10 text-center">
          <h2 className="text-[24px] leading-snug sm:text-3xl lg:text-5xl font-bold text-white lg:leading-tight mb-3 sm:mb-5">
            Pronto para encher a agenda de <span className="text-accent">pacientes premium?</span>
          </h2>
          <p className="text-[14px] sm:text-base lg:text-lg text-white/80 mb-6 sm:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito da sua clínica.
          </p>
          <Button
            size="lg"
            onClick={handleFinalCTA}
            className="bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition px-6 sm:px-10 py-5 sm:py-7 text-[15px] sm:text-lg font-semibold rounded-full group"
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            Falar com estrategista agora
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-[12px] sm:text-sm text-white/75 mt-4 sm:mt-6">
            Diagnóstico e orçamento gratuito · Resposta em minutos
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-6 sm:py-16 pb-24 lg:pb-16">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <img src={logoWhite} alt="Drastikos" className="h-9 sm:h-10 mb-3 sm:mb-4" />
              <p className="text-[12px] sm:text-sm text-white/75 leading-relaxed">
                Av. Brig. Luís Antônio, 2367 Sala 911 · Jardim Paulista · SP
                <br />
                CNPJ: 62.322.124/0001-40
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-accent font-semibold text-[13px] sm:text-base">
                Marketing para estética premium · 100% ANVISA
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky CTA mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
        <Button
          onClick={handleFinalCTA}
          className="pointer-events-auto w-full bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition py-5 text-[15px] font-semibold rounded-full"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Falar com Especialista
        </Button>
      </div>

      <PromoPopup />
    </main>
  );
};

export default Estetica;
