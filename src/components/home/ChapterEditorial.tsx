import { motion, useReducedMotion } from "framer-motion";
import Chapter, { ChapterLabel, Serif, Body } from "./Chapter";
import { process, faq } from "@/data/home-chapters";
import { useState } from "react";

export const ChapterResults = () => {
  const stats = [
    { n: "10x", l: "Retorno médio sobre investimento em mídia" },
    { n: "+180", l: "Empresas construídas ao lado da Drastikos" },
    { n: "94%", l: "Retenção de clientes após o primeiro trimestre" },
    { n: "72h", l: "Tempo médio para lançar a primeira campanha" },
  ];
  const reduce = useReducedMotion();
  return (
    <Chapter id="resultados">
      <div className="grid grid-cols-12 gap-y-16">
        <div className="col-span-12 md:col-span-5">
          <ChapterLabel number="IV" label="Resultados que sustentam" />
          <Serif>
            Números <em className="text-petrol">reais</em>, escritos por empresas reais.
          </Serif>
        </div>
        <div className="col-span-12 md:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.n}
              initial={reduce ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="border-t border-ink-200 pt-6"
            >
              <div className="font-serif text-ink-900 text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.03em]">
                {s.n}
              </div>
              <p className="mt-4 font-body text-ink-500 text-base max-w-[26ch] leading-[1.6]">
                {s.l}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Chapter>
  );
};

export const ChapterComparison = () => {
  const rows = [
    ["Ponto de partida", "Um pacote de serviços", "Uma tese estratégica"],
    ["Foco principal", "Entregáveis mensais", "Consequência no P&L do cliente"],
    ["Métricas", "Cliques, curtidas, alcance", "Receita, CAC, LTV, previsibilidade"],
    ["Time", "Estagiários rotativos", "Núcleo sênior dedicado"],
    ["Rituais", "Relatório mensal", "Reuniões semanais, decisões diárias"],
    ["Compromisso", "Fidelidade contratual", "Merecer o próximo trimestre"],
  ];
  return (
    <Chapter id="comparativo">
      <div className="grid grid-cols-12 gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <ChapterLabel number="V" label="A escolha" />
          <Serif>
            Duas empresas oferecem "marketing". Só uma <em className="text-petrol">responde</em> pelo resultado.
          </Serif>
        </div>
        <div className="col-span-12 md:col-span-7">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-x-6 pb-5 border-b border-ink-200 mb-2">
            <span />
            <span className="font-body uppercase tracking-[0.22em] text-[10px] text-ink-400">
              Agência comum
            </span>
            <span className="font-body uppercase tracking-[0.22em] text-[10px] text-petrol">
              Drastikos
            </span>
          </div>
          {rows.map(([k, a, b]) => (
            <div
              key={k}
              className="grid grid-cols-[1.1fr_1fr_1fr] gap-x-6 py-5 border-b border-ink-100 items-baseline"
            >
              <span className="font-body text-ink-400 text-sm uppercase tracking-[0.14em]">
                {k}
              </span>
              <span className="font-body text-ink-400 text-base leading-snug line-through decoration-ink-200">
                {a}
              </span>
              <span className="font-serif text-ink-900 text-lg sm:text-xl leading-snug">
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
};

export const ChapterCases = () => {
  const cases = [
    {
      seg: "Clínica médica · SP",
      before: "Agenda dependente de indicação, meses com 30% da capacidade ociosa.",
      after: "Agenda com fila de espera em 90 dias e ticket médio 42% maior.",
    },
    {
      seg: "Escritório de advocacia · Direito Empresarial",
      before: "Reconhecimento local, invisível fora da rede pessoal do sócio.",
      after: "Posicionamento nacional, três novos contratos corporativos em 120 dias.",
    },
    {
      seg: "Clínica de estética premium",
      before: "Competindo por desconto contra clínicas populares, margem em queda.",
      after: "Reposicionamento premium, aumento de 3,1x no ticket sem perda de volume.",
    },
  ];
  return (
    <Chapter id="cases">
      <div className="mb-16 md:mb-24">
        <ChapterLabel number="VI" label="Antes · Depois" />
        <Serif className="max-w-[20ch]">
          Cada empresa é uma <em className="text-petrol">história</em> reescrita.
        </Serif>
      </div>
      <div className="space-y-16 md:space-y-20">
        {cases.map((c) => (
          <div key={c.seg} className="grid grid-cols-12 gap-y-6 border-t border-ink-200 pt-10">
            <div className="col-span-12 md:col-span-3">
              <span className="font-body uppercase tracking-[0.2em] text-[11px] text-petrol">
                {c.seg}
              </span>
            </div>
            <div className="col-span-12 md:col-span-4 md:pr-8">
              <div className="font-body text-[10px] uppercase tracking-[0.22em] text-ink-400 mb-3">
                Antes
              </div>
              <p className="font-body text-ink-400 text-lg leading-[1.6]">{c.before}</p>
            </div>
            <div className="col-span-12 md:col-span-5">
              <div className="font-body text-[10px] uppercase tracking-[0.22em] text-petrol mb-3">
                Depois
              </div>
              <p className="font-serif text-ink-900 text-xl sm:text-2xl leading-[1.35]">
                {c.after}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Chapter>
  );
};

export const ChapterProcess = () => (
  <Chapter id="processo">
    <div className="grid grid-cols-12 gap-y-14">
      <div className="col-span-12 md:col-span-5">
        <ChapterLabel number="VII" label="O processo" />
        <Serif>
          Cinco etapas. Um único <em className="text-petrol">método</em>.
        </Serif>
      </div>
      <div className="col-span-12 md:col-span-7">
        <ol className="relative border-l border-ink-200 pl-10 space-y-14">
          {process.map((p) => (
            <li key={p.step} className="relative">
              <span className="absolute -left-[52px] top-0 font-serif text-petrol italic text-2xl">
                {p.step}
              </span>
              <h3 className="font-serif text-3xl text-ink-900 mb-3">{p.title}</h3>
              <p className="font-body text-ink-500 leading-[1.7] max-w-[54ch]">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Chapter>
);

export const ChapterFaq = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Chapter id="faq">
      <div className="grid grid-cols-12 gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <ChapterLabel number="VIII" label="Perguntas" />
          <Serif>
            O que você provavelmente <em className="text-petrol">quer saber</em>.
          </Serif>
        </div>
        <div className="col-span-12 md:col-span-7">
          <div className="border-t border-ink-200">
            {faq.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-ink-200">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-baseline justify-between gap-8 py-7 text-left group"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-ink-900 group-hover:text-petrol transition-colors duration-300">
                      {f.q}
                    </span>
                    <span
                      className={
                        "font-serif italic text-petrol text-2xl transition-transform duration-500 " +
                        (isOpen ? "rotate-45" : "")
                      }
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={
                      "overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
                      (isOpen ? "max-h-64 opacity-100 pb-7" : "max-h-0 opacity-0")
                    }
                  >
                    <p className="font-body text-ink-500 text-lg leading-[1.7] max-w-[62ch]">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Chapter>
  );
};
