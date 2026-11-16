import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { cn } from "@/lib/utils";

const anchorSteps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Nós, Dr. e Dra., identificamos suas dificuldades e seus potenciais de melhoria, e desenhamos uma estratégia que caiba e faça sentido para a sua estrutura e operação.",
  },
  {
    number: "02",
    title: "Proposta",
    description:
      "Após uma conversa profunda sobre sua rotina, expectativas e estrutura operacional, apresentamos nossa proposta — que pode ser um sim ou um não. Nem todo mundo está pronto para contratar ou se adaptar a novos processos. Transparência é essencial para que ambos os lados cresçam juntos.",
  },
  {
    number: "03",
    title: "Alinhamento",
    description:
      "É neste momento que sua rotina e suas perspectivas começam a mudar. Com estratégias desenhadas exclusivamente para você, seu momento e sua demanda atual, criamos um ecossistema cujo foco é alavancar seu negócio. É criar oportunidades e fazer valer o seu investimento.",
  },
  {
    number: "04",
    title: "Entrega e Acompanhamento",
    description:
      "Colocamos tudo em prática e refinamos cada etapa até atingirmos os resultados esperados. A partir daí, comparamos dados e projetamos novos desafios — para incentivar sua evolução e expandir seu negócio.",
  },
];

const institutionalSteps = [
  { number: "01", title: "Diagnóstico estratégico", description: "Conhecemos a estrutura do escritório, suas áreas de atuação, presença digital, investimentos atuais e objetivos. Identificamos oportunidades e pontos que precisam de atenção antes de iniciar ou ampliar campanhas." },
  { number: "02", title: "Planejamento e proposta", description: "Desenvolvemos uma proposta com prioridades, canais, escopo de gestão e indicadores de acompanhamento. A estratégia é construída considerando o perfil e a realidade de cada escritório." },
  { number: "03", title: "Implementação e otimização", description: "Estruturamos as campanhas, definimos segmentações e acompanhamos os primeiros indicadores de desempenho. Os ajustes são realizados com base em dados, respeitando as regras aplicáveis à comunicação jurídica." },
  { number: "04", title: "Gestão e evolução contínua", description: "Acompanhamos as campanhas, avaliamos oportunidades de melhoria e refinamos as estratégias conforme os indicadores e os objetivos estabelecidos." },
];

const healthcareSteps = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Nós, Dr. e Dra., identificamos as dificuldades e os potenciais do seu consultório e desenhamos uma estratégia que caiba e faça sentido para a sua estrutura, sua rotina clínica e sua operação.",
  },
  {
    number: "02",
    title: "Proposta",
    description: "Após uma conversa profunda sobre sua rotina, suas expectativas e a operação do seu consultório, apresentamos nossa proposta — que pode ser um sim ou um não. Nem todo profissional está pronto para contratar ou se adaptar a novos processos. Transparência é essencial para que ambos os lados cresçam juntos.",
  },
  {
    number: "03",
    title: "Alinhamento",
    description: "É neste momento que sua rotina e suas perspectivas começam a mudar. Com estratégias desenhadas exclusivamente para o seu consultório, o seu momento e a sua demanda atual, criamos um ecossistema cujo foco é alavancar seus resultados. É criar oportunidades e fazer valer o seu investimento.",
  },
  {
    number: "04",
    title: "Entrega e Acompanhamento",
    description: "Colocamos tudo em prática e refinamos cada etapa até atingirmos os resultados esperados. A partir daí, comparamos dados e projetamos novos desafios — para incentivar a evolução do seu consultório e expandir o que já foi conquistado.",
  },
];

type Step = (typeof anchorSteps)[number];

interface JourneyTimelineProps {
  variant?: "anchor" | "institutional" | "healthcare";
}

const JourneyStep = ({ step, index }: { step: Step; index: number }) => {
  const stepRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepRef,
    offset: ["start end", "end start"],
  });
  const numberY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const isRight = index % 2 === 0;

  return (
    <div
      ref={stepRef}
      className="relative grid min-h-[12rem] grid-cols-[3rem_minmax(0,1fr)] items-center py-12 md:min-h-[16rem] md:grid-cols-2 md:py-16"
    >
      <motion.div
        aria-hidden="true"
        className="absolute left-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-background bg-muted md:left-1/2"
        initial={{ backgroundColor: "hsl(var(--muted))", scale: 0.8 }}
        whileInView={{ backgroundColor: "hsl(var(--accent))", scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      <motion.span
        aria-hidden="true"
        style={{ y: numberY }}
        className={cn(
          "pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 text-5xl font-black text-accent opacity-10 md:text-7xl",
          isRight
            ? "md:left-auto md:right-[calc(50%+5rem)]"
            : "md:left-[calc(50%+5rem)]"
        )}
      >
        {step.number}
      </motion.span>

      <motion.div
        className={cn(
          "relative z-[1] col-start-2 max-w-md pl-5 pr-2 text-left md:px-16",
          isRight ? "md:col-start-2" : "md:col-start-1 md:row-start-1 md:justify-self-end md:text-right"
        )}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="mb-3 text-xs font-bold uppercase text-accent md:text-sm">
          Etapa {step.number}
        </p>
        <h3 className="mb-3 text-xl font-bold text-foreground md:text-2xl">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          {step.description}
        </p>
      </motion.div>
    </div>
  );
};

const JourneyTimeline = ({ variant = "anchor" }: JourneyTimelineProps) => {
  const steps = variant === "healthcare" ? healthcareSteps : variant === "institutional" ? institutionalSteps : anchorSteps;
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-background px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-center text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {variant === "institutional" ? (
            <>Uma estratégia de crescimento começa <span className="text-gold-stripe">muito antes do primeiro anúncio.</span></>
          ) : (
            <>Como <span className="text-gold-stripe">trabalhamos</span> para construir resultados mensuráveis.</>
          )}
        </motion.h2>

        {variant !== "anchor" && (
          <motion.p
            className="mt-4 text-center text-base uppercase tracking-[0.2em] text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            {variant === "institutional" ? "Como trabalhamos" : "Conheça nossa metodologia"}
          </motion.p>
        )}
        {variant === "institutional" && (
          <p className="mx-auto mt-4 max-w-3xl text-center text-base text-muted-foreground md:text-lg">
            Não acreditamos em campanhas padronizadas para escritórios com realidades diferentes. Nossa
            metodologia considera as particularidades do negócio, seus objetivos e as condições necessárias
            para desenvolver uma estratégia consistente.
          </p>
        )}

        <div ref={timelineRef} className="relative mt-10 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-0.5 -translate-x-1/2 bg-muted opacity-60 md:left-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute bottom-0 left-6 top-0 w-0.5 -translate-x-1/2 bg-accent md:left-1/2"
          />

          {steps.map((step, index) => (
            <JourneyStep key={step.number} step={step} index={index} />
          ))}
        </div>

        <motion.div
          className="relative z-20 mx-auto flex max-w-xl flex-col items-center pb-4 pt-20 text-center md:pt-28"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className="text-3xl font-bold text-foreground md:text-4xl">
            {variant === "healthcare" ? "Vamos entender se faz sentido para o seu consultório?" : variant === "institutional" ? "Nosso trabalho não termina quando uma campanha entra no ar. É nesse momento que começa a gestão dos resultados." : "Vamos entender do que o seu escritório precisa?"}
          </h3>
          <Button
            type="button"
            size="lg"
            className="mt-7 bg-accent text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:bg-accent/90"
            onClick={() =>
              variant === "healthcare"
                ? openWhatsApp(
                    "Olá! Quero agendar uma conversa com a Drastikos.",
                    "Jornada - Agendar conversa"
                  )
                : openWhatsApp(
                    "Olá! Quero solicitar um diagnóstico estratégico para o meu escritório.",
                    "Jornada - Solicitar diagnóstico"
                  )
            }
          >
            {variant === "healthcare" ? "Agendar conversa" : variant === "institutional" ? "Conversar sobre meu escritório" : "Solicitar diagnóstico estratégico"}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
