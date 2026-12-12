import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Headset, Handshake, Target, MessageCircleHeart, Layers, type LucideIcon } from "lucide-react";
import "./ServicesHoverSection.css";

type Service = {
  eyebrow: string;
  title: string;
  icon: LucideIcon;
  headline: string;
  body: string[];
  tone: "green" | "lavender" | "pink" | "sky";
  chips: string[];
};

const services: Service[] = [
  {
    eyebrow: "Atendimento",
    title: "Secretária Virtual",
    icon: Headset,
    headline: "Responde na hora. Às 22h, no domingo, no feriado.",
    body: [
      "Sem contratar, sem folha de pagamento, sem funcionário desmotivado. Um chatbot humanizado de verdade, com personalidade e personalizado para o seu escritório e a sua área de atuação. Responde TODAS as mensagens, 24 horas por dia.",
    ],
    tone: "green",
    chips: ["Responder no WhatsApp", "Triagem do caso", "Agendar consulta"],
  },
  {
    eyebrow: "CRM",
    title: "Agente Comercial",
    icon: Handshake,
    headline: "Seu CRM próprio, que se preenche sozinho.",
    body: [
      "O Agente Comercial salva os dados de cada cliente e marca as próximas reuniões direto na sua agenda. Sem Excel, sem planilha. Nenhum contato se perde: tudo automático e organizado.",
    ],
    tone: "lavender",
    chips: ["Salvar contato", "Marcar reunião", "Lembrar retorno"],
  },
  {
    eyebrow: "Anúncios",
    title: "Gestor de Tráfego Pago",
    icon: Target,
    headline: "Cada real investido, analisado.",
    body: [
      "Um analista sênior rodando e analisando cada campanha e cada centavo investido. Você recebe relatórios e uma estratégia feita para o seu mercado: modelos já validados, métricas reais da sua área e decisões tomadas com base em números e na sua região.",
    ],
    tone: "sky",
    chips: ["Relatório semanal", "Otimizar campanha", "Custo por cliente"],
  },
  {
    eyebrow: "Conteúdo",
    title: "Social Media",
    icon: MessageCircleHeart,
    headline: "Post todo dia, sem você postar nada.",
    body: [
      "Imagine não precisar postar todos os dias. Agora imagine algo melhor: post novo TODO DIA, no automático. Sem se preocupar com design nem com legenda.",
    ],
    tone: "pink",
    chips: ["Post do dia", "Legenda pronta", "Calendário do mês"],
  },
];

const TOP = 96; // altura do navbar + respiro
const STEP = 22; // deslocamento entre os cards empilhados

/** Painel ilustrativo de cada card: um "campo de pergunta" com ações, no estilo de app de IA. */
const Mock = ({ s }: { s: Service }) => {
  const Icon = s.icon;
  return (
    <div className="svc-mock" aria-hidden="true">
      <div className="svc-mock-input">
        <Icon className="h-4 w-4 opacity-70" strokeWidth={1.75} />
        <span className="truncate">{s.headline}</span>
      </div>
      <ul className="svc-mock-list">
        {s.chips.map((c) => (
          <li key={c}>
            <span className="svc-mock-dot" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Card = ({
  s,
  i,
  total,
  progress,
  reduce,
}: {
  s: Service;
  i: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) => {
  // Quando os próximos cards sobem por cima, este diminui um pouco.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (total - i) * 0.035]);
  const Icon = s.icon;

  return (
    <div className="svc-sticky" style={{ top: TOP + i * STEP }}>
      <motion.article
        className={`svc-card svc-${s.tone}`}
        style={{ scale, transformOrigin: "top center" }}
        aria-labelledby={`svc-title-${i}`}
      >
        <div className="svc-copy">
          <p className="eyebrow-premium text-foreground">
            <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            {s.eyebrow}
          </p>
          <h3 id={`svc-title-${i}`} className="svc-title">
            {s.title}
          </h3>
          <p className="svc-headline">{s.headline}</p>
          {s.body.map((b) => (
            <p key={b} className="svc-body">
              {b}
            </p>
          ))}
        </div>
        <Mock s={s} />
      </motion.article>
    </div>
  );
};

/**
 * Redesign 03: os 4 serviços como cards pastel em "sticky stacking".
 * Ao rolar, cada card prende no topo e o próximo sobe por cima.
 */
export default function ServicesHoverSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section aria-label="Serviços Drastikos" className="svc-section">
      <div className="svc-header">
        <p className="eyebrow-premium text-foreground justify-center">
          <Layers className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
          Capacidades da plataforma
        </p>
        <h2 className="svc-h2">
          <span className="text-muted-foreground/70">Resolvemos 4 problemas </span>
          de uma só vez<span className="text-muted-foreground/70">: uma </span>
          equipe completa
          <span className="text-muted-foreground/70"> pelo preço de </span>
          um funcionário.
        </h2>
      </div>

      <div ref={ref} className="svc-stack">
        {services.map((s, i) => (
          <Card key={s.title} s={s} i={i} total={services.length} progress={scrollYProgress} reduce={reduce} />
        ))}
      </div>
    </section>
  );
}
