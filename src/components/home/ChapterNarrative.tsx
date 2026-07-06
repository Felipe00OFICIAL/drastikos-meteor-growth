import Chapter, { ChapterLabel, Serif, Body } from "./Chapter";

export const ChapterProblem = () => (
  <Chapter id="problema">
    <div className="grid grid-cols-12 gap-y-10">
      <div className="col-span-12 md:col-span-5">
        <ChapterLabel number="I" label="O problema invisível" />
      </div>
      <div className="col-span-12 md:col-span-7 space-y-10">
        <Serif>
          A maioria das empresas não perde por falta de esforço. Perde por falta de <em className="text-petrol">percepção</em>.
        </Serif>
        <Body>
          Times competentes, produtos bons, entregas honestas. E, ainda assim, o telefone toca menos do que deveria.
          O mercado não escolhe a melhor empresa. Escolhe a empresa que <span className="text-ink-900">parece</span> a melhor.
        </Body>
        <Body>
          Essa distância entre o que você entrega e o que o mercado percebe é onde nascem os platôs de faturamento —
          e onde termina a maioria dos negócios.
        </Body>
      </div>
    </div>
  </Chapter>
);

export const ChapterDifference = () => (
  <Chapter id="diferenca">
    <div className="grid grid-cols-12 gap-y-14">
      <div className="col-span-12 md:col-span-5">
        <ChapterLabel number="II" label="Crescer, não parecer" />
        <Body className="mt-6">
          Existem empresas que crescem em vaidade — seguidores, prêmios, presença de palco.
          E existem empresas que crescem em valor — marca, receita, previsibilidade, patrimônio.
          A Drastikos existe para a segunda.
        </Body>
      </div>
      <div className="col-span-12 md:col-span-7">
        <Serif>
          Escolher <em className="text-petrol">como</em> crescer é a decisão mais cara que uma empresa toma.
        </Serif>
      </div>
    </div>
  </Chapter>
);

export const ChapterMethodology = () => {
  const pillars = [
    {
      k: "01",
      t: "Tese",
      d: "Antes da execução, uma leitura crítica: mercado, oferta, posicionamento, funil, precificação.",
    },
    {
      k: "02",
      t: "Marca",
      d: "Identidade verbal e visual desenhada para posicionar acima do preço — desde o primeiro contato.",
    },
    {
      k: "03",
      t: "Máquina",
      d: "Site, SEO, tráfego, conteúdo e automação operando como um único sistema — e não como serviços soltos.",
    },
    {
      k: "04",
      t: "Ritmo",
      d: "Rituais semanais, dados abertos e decisões velozes. A operação como vantagem competitiva.",
    },
  ];
  return (
    <Chapter id="metodologia">
      <div className="grid grid-cols-12 gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <ChapterLabel number="III" label="Metodologia" />
          <Serif>
            Quatro pilares. Um único movimento.
          </Serif>
        </div>
        <div className="col-span-12 md:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-14">
          {pillars.map((p) => (
            <div key={p.k} className="relative pt-6 border-t border-ink-200">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-serif text-petrol text-lg italic">{p.k}</span>
                <span className="font-body uppercase tracking-[0.2em] text-xs text-ink-400">
                  Pilar
                </span>
              </div>
              <h3 className="font-serif text-3xl text-ink-900 mb-3">{p.t}</h3>
              <p className="font-body text-ink-500 leading-[1.7]">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
};
