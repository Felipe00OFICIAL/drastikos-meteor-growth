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
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Nós, Dr. e Dra., identificamos as dificuldades e os potenciais do seu negócio e desenhamos uma estratégia que caiba e faça sentido para a sua estrutura, sua rotina e sua operação.",
  },
  {
    number: "02",
    title: "Proposta",
    description:
      "Após uma conversa profunda sobre sua rotina, suas expectativas e sua operação, apresentamos nossa proposta — que pode ser um sim ou um não. Nem todo negócio está pronto para contratar ou se adaptar a novos processos. Transparência é essencial para que ambos os lados cresçam juntos.",
  },
  {
    number: "03",
    title: "Alinhamento",
    description:
      "É neste momento que sua rotina e suas perspectivas começam a mudar. Com estratégias desenhadas exclusivamente para o seu negócio, o seu momento e a sua demanda atual, criamos um ecossistema cujo foco é alavancar seus resultados. É criar oportunidades e fazer valer o seu investimento.",
  },
  {
    number: "04",
    title: "Entrega e Acompanhamento",
    description:
      "Colocamos tudo em prática e refinamos cada etapa até atingirmos os resultados esperados. A partir daí, comparamos dados e projetamos novos desafios — para incentivar a evolução do seu negócio e expandir o que já foi conquistado.",
  },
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
      className="relative grid min-h-[22rem] grid-cols-[3rem_minmax(0,1fr)] items-center py-20 md:min-h-[32rem] md:grid-cols-2 md:py-28"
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
          "pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 text-6xl font-black text-accent opacity-10 md:text-9xl",
          isRight
            ? "md:left-auto md:right-[calc(50%+5rem)]"
            : "md:left-[calc(50%+5rem)]"
        )}
      >
        {step.number}
      </motion.span>

      <motion.div
        className={cn(
          "relative z-[1] col-start-2 max-w-prose pl-5 pr-2 text-left md:px-16",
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
        <h3 className="text-3xl font-bold text-foreground md:text-4xl">
          {step.title}
        </h3>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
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
          Por que <span className="text-gold-stripe">GARANTIMOS</span> Resultados?
        </motion.h2>

        {variant !== "anchor" && (
          <motion.p
            className="mt-4 text-center text-base uppercase tracking-[0.2em] text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            Jornada em 4 Etapas
          </motion.p>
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
            {variant === "healthcare" ? "Vamos entender se faz sentido para o seu consultório?" : "Pronto para começar?"}
          </h3>
          <Button
            type="button"
            size="lg"
            className="mt-7 bg-accent text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:bg-accent/90"
            onClick={() =>
              openWhatsApp(
                "Olá! Quero agendar uma conversa com a Drastikos.",
                "Jornada - Agendar conversa"
              )
            }
          >
            Agendar conversa
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
