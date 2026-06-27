import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import EspecialidadesIntroCard from "@/components/EspecialidadesIntroCard";
import harmonizacaoAsset from "@/assets/estetica/harmonizacao-facial.png.asset.json";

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
      'A cliente pesquisa "harmonização facial" no Instagram antes de pesquisar qualquer coisa no Google. Você aparece nos dois?',
    description:
      "Toxina botulínica, preenchimento com ácido hialurônico, bioestimuladores de colágeno, rinomodelação, lip flip — a harmonização facial é hoje a área da estética que mais cresce, mais fatura e mais atrai clientes dispostos a investir em resultado. O Brasil é o segundo país que mais realiza procedimentos estéticos no mundo — e a harmonização é o carro-chefe dessa demanda. A Drastikos entende que nessa área, a imagem é o currículo. A cliente não contrata diploma — ela contrata resultado, confiança e a sensação de que está em boas mãos. Construímos a sua presença digital para que quando ela pesquisar harmonização na sua cidade, o seu portfólio seja a primeira coisa que ela veja — e a que ela não consiga ignorar.",
    image: harmonizacaoAsset.url,
    alt: "Rosto feminino com linhas de harmonização facial",
    ctaMsg: "Olá! Faço harmonização facial e quero atrair pacientes premium.",
  },
  {
    id: "facial",
    menu: "Estética Facial",
    title: "Estética Facial",
    headline:
      "A cliente que tem acne, mancha ou flacidez pesquisa solução antes de pesquisar profissional. Você é a solução que ela encontra?",
    description:
      "Limpeza de pele profunda, peeling químico, microagulhamento, LED terapia, radiofrequência facial, tratamento para melasma, acne e manchas — a estética facial é a base da recorrência em qualquer clínica. A cliente que encontra um profissional de confiança para cuidar da pele não troca por nada — e volta todo mês, indica para as amigas e se torna o ativo mais valioso do seu negócio. A Drastikos entende que fidelização começa antes da primeira sessão. Construímos a sua presença digital para que a cliente que está insatisfeita com a própria pele chegue até você já com confiança — não como mais uma cliente de trial, mas como alguém pronta para iniciar um protocolo completo.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    alt: "Sessão de limpeza e tratamento facial",
    ctaMsg: "Olá! Atuo com estética facial e quero atrair pacientes recorrentes.",
  },
  {
    id: "corporal",
    menu: "Estética Corporal",
    title: "Estética Corporal",
    headline:
      "A cliente que quer reduzir medidas pesquisa resultado — não procedimento. Você aparece com a resposta certa?",
    description:
      "Criolipólise, ultrassom cavitacional, endermologia, HIFEM, radiofrequência corporal, carboxiterapia — a estética corporal tem hoje os equipamentos mais avançados e os resultados mais rápidos da área. É também onde está o maior ticket médio e o cliente mais disposto a pagar por protocolo completo — quando confia no profissional. A Drastikos posiciona o seu espaço para atrair esse perfil: cliente que já pesquisou, já sabe o que quer e está comparando quem vai entregar resultado de verdade. Construímos a sua presença digital com cases reais, autoridade técnica e a comunicação certa para converter pesquisa em agendamento.",
    image:
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1200&q=80",
    alt: "Tratamento de estética corporal em clínica",
    ctaMsg: "Olá! Tenho clínica de estética corporal e quero agenda previsível o ano todo.",
  },
  {
    id: "drenagem",
    menu: "Drenagem & Pós-op",
    title: "Drenagem Linfática & Massagem Modeladora",
    headline:
      "A cliente que acabou de operar busca drenagem antes mesmo de receber a alta do cirurgião.",
    description:
      "Drenagem linfática manual, massagem modeladora, pós-operatório de lipoaspiração, abdominoplastia, mamoplastia — a esteticista especializada em drenagem não atende cliente avulso. Ela atende paciente em protocolo, com sequência definida, resultado mensurável e retorno garantido. É a especialidade com maior taxa de recorrência de toda a área estética. A Drastikos entende que parceria com cirurgiões plásticos e clínicas de cirurgia é o caminho mais lucrativo dessa especialidade — e que construir essa rede de indicação exige presença digital profissional. Posicionamos o seu espaço para ser encontrado tanto pela cliente direta quanto pelo cirurgião que precisa de uma parceira de confiança para encaminhar seus pós-ops.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    alt: "Drenagem linfática e massagem modeladora pós-operatório",
    ctaMsg: "Olá! Atuo com drenagem e pós-operatório e quero ser referência da região.",
  },
  {
    id: "depilacao",
    menu: "Depilação a Laser",
    title: "Depilação a Laser & Definitiva",
    headline:
      "A cliente que quer se livrar da depilação mensal pesquisa laser antes de pesquisar preço. Você aparece primeiro?",
    description:
      "Laser Alexandrite, Nd:YAG, diodo, luz pulsada intensa — a depilação definitiva é um dos serviços com maior ticket recorrente da estética e um dos que mais geram indicação orgânica. Quem faz, indica. Quem indica, volta. E o protocolo completo — que dura de 8 a 12 sessões — cria um vínculo de meses entre profissional e cliente. A Drastikos posiciona o seu espaço para atrair a cliente que já está decidida a fazer, mas ainda está escolhendo onde. Construímos a presença digital certa para que quando ela pesquisar laser na sua cidade, o seu nome apareça com credibilidade, cases reais e os argumentos que convencem antes mesmo da avaliação gratuita.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    alt: "Sessão de depilação a laser em clínica de estética",
    ctaMsg: "Olá! Trabalho com depilação a laser e quero encher minha agenda.",
  },
  {
    id: "tricologia",
    menu: "Tricologia Capilar",
    title: "Estética Capilar & Tricologia",
    headline:
      "A cliente que está perdendo cabelo pesquisa solução com urgência — e está disposta a pagar por quem entende de verdade.",
    description:
      "Alopecia androgenética, eflúvio telógeno, dermatite seborreica, tricoscopia, laser capilar de baixa intensidade, plasma rico em plaquetas, microinfusão capilar — a tricologia e a estética capilar avançada resolvem o que o xampu medicado e o suplemento de biotina da farmácia nunca vão resolver. E o cliente que descobre isso não vai embora. A Drastikos entende que queda de cabelo é uma dor emocional, não só física — e que quem busca solução está disposto a investir em quem transmite conhecimento real. Posicionamos o seu consultório ou espaço para ser a referência técnica que esse cliente encontra quando finalmente decide parar de tentar sozinho e buscar um especialista.",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
    alt: "Avaliação capilar e tratamento de tricologia",
    ctaMsg: "Olá! Atuo com tricologia capilar e quero ser referência técnica da região.",
  },
  {
    id: "intima",
    menu: "Estética Íntima",
    title: "Estética Íntima",
    headline:
      "A cliente que busca estética íntima não comenta com ninguém — ela pesquisa sozinha, em silêncio, e escolhe quem transmite mais segurança.",
    description:
      "Rejuvenescimento vaginal, radiofrequência íntima, clareamento da região, laser íntimo, tratamento de incontinência urinária leve, estética pós-parto — a estética íntima é uma das áreas que mais cresce no Brasil e ainda tem poucos profissionais especializados e bem posicionados digitalmente. O mercado está aberto — mas exige comunicação impecável. A Drastikos entende que esse público não pesquisa em voz alta: ele pesquisa com cuidado, lê tudo antes de ligar e só agenda quando sente segurança total no profissional. Construímos a sua presença digital com a linguagem certa — técnica, acolhedora e discreta — para que a cliente que precisa desse serviço encontre em você a profissional de confiança que estava procurando.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    alt: "Ambiente de clínica de estética íntima discreto e acolhedor",
    ctaMsg: "Olá! Atuo com estética íntima e quero atrair pacientes com discrição.",
  },
];

const TEAL_DARK = "#0d9e8a";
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
      <div className="hidden lg:block w-full px-4 sm:px-6 lg:px-12 mb-10 sm:mb-14 lg:mb-20">
        <span
          className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: TEAL_DARK }}
        >
          7 Especialidades de Estética
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7 text-center"
          style={{ color: INK, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          O Brasil é um dos maiores mercados de estética do mundo — mas isso não significa que os melhores profissionais sejam os mais encontrados.
        </h2>
        <div
          className="space-y-4 text-center max-w-5xl mx-auto"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            Harmonização facial, estética corporal, tricologia, drenagem pós-operatória, depilação a laser e
            rejuvenescimento íntimo movimentam um mercado que cresce todos os anos. O desafio é que a concorrência
            cresce na mesma velocidade, tornando cada vez mais difícil se destacar apenas pela técnica.
          </p>
          <p>
            A Drastikos entende que a cliente pesquisa, compara e cria confiança antes mesmo do primeiro contato. Por
            isso, posicionamos o seu espaço para atrair clientes que valorizam resultado, segurança e profissionalismo
            — não apenas preço.
          </p>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative flex flex-col lg:block">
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

          <div className="contents lg:grid lg:grid-cols-[40%_60%] lg:gap-16 lg:items-center">
            <div className="order-1 lg:order-none flex justify-center lg:justify-start">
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

            <div className={`order-3 lg:order-none mt-8 lg:mt-0 text-center lg:text-left transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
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

        <div className="order-2 lg:order-none mt-8 lg:mt-20 relative">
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
      <EspecialidadesIntroCard
        badge="7 Especialidades de Estética"
        badgeColor={TEAL_DARK}
        title="O Brasil é um dos maiores mercados de estética do mundo — mas isso não significa que os melhores profissionais sejam os mais encontrados."
        titleColor={INK}
      >
        <p>
          Harmonização facial, estética corporal, tricologia, drenagem pós-operatória, depilação a laser e
          rejuvenescimento íntimo movimentam um mercado que cresce todos os anos. O desafio é que a concorrência
          cresce na mesma velocidade, tornando cada vez mais difícil se destacar apenas pela técnica.
        </p>
        <p>
          A Drastikos entende que a cliente pesquisa, compara e cria confiança antes mesmo do primeiro contato. Por
          isso, posicionamos o seu espaço para atrair clientes que valorizam resultado, segurança e profissionalismo
          — não apenas preço.
        </p>
      </EspecialidadesIntroCard>
    </section>
  );
};

declare global {
  interface Window {
    trackWhatsAppConversion?: () => void;
  }
}

export default EspecialidadesEstetica;
