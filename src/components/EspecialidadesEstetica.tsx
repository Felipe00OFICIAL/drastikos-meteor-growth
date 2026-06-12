import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";

const WHATSAPP = "https://wa.me/5511965439284";
const wa = (msg: string) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;

type Especialidade = {
  id: string;
  menu: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  ctaMsg: string;
};

const especialidades: Especialidade[] = [
  {
    id: "harmonizacao",
    menu: "Harmonização Facial",
    title: "Harmonização Facial",
    headline:
      "A paciente que quer harmonização já decidiu fazer. Resta saber em qual clínica.",
    description:
      "Botox, preenchimento labial, bichectomia, rinomodelação, lifting de sobrancelha — a paciente de harmonização facial pesquisa no Instagram, compara antes e depois, lê avaliações e escolhe com base em uma única coisa: confiança no resultado. A Drastikos posiciona a sua clínica para ser a referência visual da região — com comunicação que demonstra técnica, naturalidade e segurança. Não atraímos quem busca o mais barato, atraímos quem busca o melhor resultado.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    alt: "Harmonização facial",
    ctaMsg: "Olá! Faço harmonização facial e quero atrair pacientes premium.",
  },
  {
    id: "bioestimuladores",
    menu: "Bioestimuladores",
    title: "Bioestimuladores de Colágeno",
    headline:
      "Sculptra, Radiesse, Ellansé — o procedimento mais lucrativo da estética exige a paciente certa.",
    description:
      "Bioestimuladores de colágeno são o tratamento que mais cresce no mercado premium. Ticket alto, intervalo longo entre sessões e paciente fidelizada por anos. Mas é também o tratamento que mais exige educação prévia: a paciente precisa entender o que é, como funciona e por que vale o investimento. A Drastikos cria a presença digital que faz esse trabalho de pré-venda — chegando até você uma paciente que já sabe o que quer e está pronta para fechar o protocolo.",
    image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=1200&q=80",
    alt: "Bioestimuladores de colágeno",
    ctaMsg: "Olá! Trabalho com bioestimuladores e quero atrair pacientes high ticket.",
  },
  {
    id: "lasers",
    menu: "Lasers & Tecnologias",
    title: "Lasers & Tecnologias",
    headline:
      "Equipamento caro precisa de agenda cheia. Sua tecnologia está sendo aproveitada?",
    description:
      "Laser de CO2 fracionado, luz pulsada, ultrassom microfocado, radiofrequência, criolipólise — a clínica que investiu em tecnologia de ponta não pode deixar o equipamento ocioso. Cada hora vazia é prejuízo. A Drastikos constrói a estratégia de divulgação que enche a agenda das suas máquinas, com campanhas segmentadas para o público certo de cada protocolo — e ROI mensurável em cada equipamento.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=80",
    alt: "Tratamento a laser",
    ctaMsg: "Olá! Tenho clínica com tecnologias e quero encher a agenda dos equipamentos.",
  },
  {
    id: "peelings",
    menu: "Peelings & Skincare",
    title: "Peelings & Skincare Avançado",
    headline:
      "Skincare virou conversa de qualquer lugar. Mas o tratamento de verdade ainda exige profissional.",
    description:
      "Peeling químico, microagulhamento, drug delivery, limpeza de pele profunda, protocolos para melasma e acne — a paciente moderna pesquisa rotinas de skincare antes de dormir e quer entender de ativos. Ela busca a clínica que fala a sua língua, demonstra conhecimento técnico e entrega resultado visível. A Drastikos posiciona sua clínica como a autoridade em dermatologia estética da região — comunicação técnica, educativa e que converte seguidores em pacientes recorrentes.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80",
    alt: "Peelings e skincare",
    ctaMsg: "Olá! Atuo com peelings e skincare e quero atrair pacientes recorrentes.",
  },
  {
    id: "corporal",
    menu: "Estética Corporal",
    title: "Estética Corporal",
    headline:
      "Janeiro e setembro são óbvios. O resto do ano é onde sua clínica ganha — ou perde — dinheiro.",
    description:
      "Criolipólise, lipo enzimática, drenagem linfática, tratamentos para flacidez, gordura localizada, celulite — a estética corporal vive picos sazonais que toda concorrência conhece. Ganha quem mantém o fluxo o ano inteiro, captando paciente em janeiro, em junho, em outubro — e fidelizando. A Drastikos cria a estratégia de captação contínua que tira a sua clínica da dependência das estações e transforma agenda sazonal em agenda previsível.",
    image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1200&q=80",
    alt: "Estética corporal",
    ctaMsg: "Olá! Tenho clínica de estética corporal e quero agenda previsível o ano todo.",
  },
  {
    id: "intima",
    menu: "Estética Íntima",
    title: "Estética Íntima",
    headline:
      "A paciente quer fazer. Só não quer perguntar pra ninguém. Sua clínica precisa aparecer sem ela buscar.",
    description:
      "Clareamento íntimo, ninfoplastia estética, depilação a laser, tratamento de flacidez vaginal, rejuvenescimento íntimo — é o nicho de maior margem da estética e também o mais delicado. A paciente não pede indicação para amigas, não comenta em grupos, pesquisa sozinha e em sigilo. A Drastikos constrói uma comunicação discreta, profissional e acolhedora — que faz a paciente certa encontrar sua clínica no Google sem que ela precise expor sua busca para ninguém.",
    image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&q=80",
    alt: "Estética íntima",
    ctaMsg: "Olá! Atuo com estética íntima e quero atrair pacientes com discrição.",
  },
  {
    id: "pos-operatorio",
    menu: "Pós-operatório",
    title: "Pós-operatório & Drenagem",
    headline:
      "Toda cirurgia plástica gera uma paciente que precisa de pós. Você está sendo encontrada no momento certo?",
    description:
      "Drenagem linfática manual, massagem modeladora, ultrassom para fibrose, carboxiterapia, terapias para cicatrização — a paciente que acabou de operar busca pós-operatório com urgência, geralmente na recomendação do cirurgião ou no Google. Quem aparece primeiro nessa busca fecha o pacote inteiro: 10, 15, 20 sessões com a mesma paciente. A Drastikos posiciona a sua clínica como a referência regional em pós-operatório — construindo autoridade junto a cirurgiões e visibilidade direta com a paciente em recuperação.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    alt: "Pós-operatório e drenagem",
    ctaMsg: "Olá! Atuo com pós-operatório e quero ser referência da região.",
  },
];

const TEAL_DARK = "#0d9e8a";
const TEAL = "#2DD4BF";
const INK = "#1a1510";
const CINZA_BG = "#faf8f4";
const TEXTO = "#7a7060";

const EspecialidadesEstetica = () => {
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  const change = (idx: number) => {
    if (idx === active) return;
    setFade(false);
    setTimeout(() => {
      setActive(((idx % especialidades.length) + especialidades.length) % especialidades.length);
      setFade(true);
    }, 200);
  };

  const prev = () => change(active - 1);
  const next = () => change(active + 1);

  useEffect(() => {
    const el = menuRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const item = especialidades[active];

  return (
    <section
      id="especialidades"
      className="w-full py-12 sm:py-16 lg:py-24 scroll-mt-24"
      style={{ backgroundColor: CINZA_BG }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 mb-10 sm:mb-14 lg:mb-20">
        <span
          className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: TEAL_DARK }}
        >
          7 Especialidades da Estética Premium
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7 text-center"
          style={{ color: INK, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          A paciente premium não compara preço. Ela compara reputação.
        </h2>
        <div
          className="space-y-4 text-center max-w-5xl mx-auto"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            A estética é hoje um dos mercados mais competitivos do Brasil. Em cada bairro, dezenas de clínicas
            oferecem o mesmo procedimento, com a mesma promessa, pelo mesmo preço. O que diferencia uma clínica
            referência de uma clínica comum não é o equipamento — é o posicionamento.
          </p>
          <p>
            A Drastikos entende que cada especialidade da estética atrai um perfil diferente de paciente e exige
            uma estratégia diferente de comunicação. Construímos a presença digital da sua clínica para atrair
            exatamente o perfil que paga, indica e volta.
          </p>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative">
          <button
            type="button"
            aria-label="Anterior"
            onClick={prev}
            className="hidden lg:flex absolute left-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: TEAL_DARK }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            onClick={next}
            className="hidden lg:flex absolute right-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: TEAL_DARK }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="grid lg:grid-cols-[40%_60%] gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <div
                className={`relative w-[250px] h-[250px] sm:w-[360px] sm:h-[360px] lg:w-[460px] lg:h-[460px] rounded-full overflow-hidden border transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
                style={{ borderColor: "rgba(0,0,0,0.08)" }}
              >
                <OptimizedImage
                  src={item.image}
                  alt={item.alt}
                  placeholderColor="#e8e8e8"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>

            <div className={`text-center lg:text-left transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
              <span
                className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
                style={{ color: TEAL_DARK }}
              >
                {item.title}
              </span>
              <h3
                className="font-serif font-bold leading-tight mb-5"
                style={{ color: INK, fontSize: "clamp(24px, 2.6vw, 36px)" }}
              >
                {item.headline}
              </h3>
              <p
                className="mb-7 mx-auto lg:mx-0 max-w-2xl"
                style={{ color: TEXTO, fontSize: "clamp(15px, 1.05vw, 17px)", lineHeight: 1.8 }}
              >
                {item.description}
              </p>
              <a
                href={wa(item.ctaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => window.trackWhatsAppConversion?.()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-white font-semibold transition-colors hover:opacity-90"
                style={{ backgroundColor: TEAL_DARK }}
              >
                <ArrowRight className="w-4 h-4" />
                Saiba mais
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-20 relative">
          <div className="lg:hidden flex items-center gap-2 mb-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Anterior"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
              style={{ color: TEAL_DARK }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
              style={{ color: TEAL_DARK }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div
            ref={menuRef}
            className="flex lg:justify-center overflow-x-auto rounded-xl bg-white border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {especialidades.map((e, i) => {
              const isActive = i === active;
              return (
                <button
                  key={e.id}
                  data-idx={i}
                  type="button"
                  onClick={() => change(i)}
                  className={`relative shrink-0 px-4 sm:px-5 lg:px-6 py-3.5 sm:py-4 text-[13px] sm:text-sm whitespace-nowrap transition-colors ${
                    i < especialidades.length - 1 ? "border-r border-black/5" : ""
                  }`}
                  style={{
                    color: isActive ? INK : TEXTO,
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {e.menu}
                  <span
                    className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full transition-opacity"
                    style={{ backgroundColor: TEAL_DARK, opacity: isActive ? 1 : 0 }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EspecialidadesEstetica;
