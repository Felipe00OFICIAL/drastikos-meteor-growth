import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import EspecialidadesIntroCard from "@/components/EspecialidadesIntroCard";

import imgCardio from "@/assets/medicos/consultorio.webp";
import imgPediatria from "@/assets/medicos/fidelizacao-pacientes.jpg";
import imgPsiquiatria from "@/assets/medicos/burnout-medico.jpg";
import imgOrtopedia from "@/assets/medicos/cirurgia.webp";
import imgGineco from "@/assets/medicos/pacientes-particulares.jpg";
import imgClinica from "@/assets/medicos/jaleco.webp";
import imgCirurgia from "@/assets/medicos/cirurgia.png";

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
    id: "cardiologia",
    menu: "Cardiologia",
    title: "Cardiologia",
    headline: 'O seu paciente pesquisa "cardiologista perto de mim" antes de ligar para o seu consultório.',
    description:
      "HAS, FA, insuficiência cardíaca, check-up pré-operatório — a agenda do cardiologista nunca falta demanda. O problema não é a falta de pacientes: é que a maioria deles vem pelo convênio, com tabela tabelada, consulta cronometrada e repasse que não cobre o custo real do atendimento. A Drastikos entende que o cardiologista quer crescer no particular, sem depender do TUSS e das glosas que chegam no fim do mês. Nós posicionamos o seu consultório para atrair pacientes que valorizam o tempo do especialista — e que chegam já sabendo que o atendimento diferenciado tem um preço justo.",
    image: imgCardio,
    alt: "Cardiologia",
    ctaMsg: "Olá! Sou cardiologista e quero atrair mais pacientes particulares.",
  },
  {
    id: "pediatria",
    menu: "Pediatria",
    title: "Pediatria",
    headline: "Os pais buscam pediatra no Google antes mesmo do bebê nascer. O seu nome aparece?",
    description:
      "A primeira consulta do recém-nascido, o acompanhamento do calendário vacinal, a febre que assusta a mãe de madrugada — a relação entre a família e o pediatra começa antes do nascimento e dura anos. Quem ganha essa confiança no início não perde mais. O desafio é que hoje essa confiança começa no Google, no Instagram e nas indicações de grupos de mães no WhatsApp. A Drastikos posiciona o seu consultório exatamente nesses canais — para que quando a gestante pesquisar “pediatra para recém-nascido em [cidade]”, o seu nome apareça como a resposta mais confiável da região.",
    image: imgPediatria,
    alt: "Pediatria",
    ctaMsg: "Olá! Sou pediatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "psiquiatria",
    menu: "Psiquiatria",
    title: "Psiquiatria",
    headline: "A fila de espera do CAPS tem meses. O seu consultório pode ser a alternativa que o paciente procura hoje.",
    description:
      "Ansiedade, depressão, TDAH, burnout — a demanda por psiquiatria nunca foi tão alta no Brasil. A Psiquiatria foi a especialidade com maior crescimento proporcional dos últimos 5 anos, e ainda assim faltam profissionais. O paciente que precisa de atendimento não consegue pelo SUS e não sabe onde encontrar um particular de confiança. A Drastikos entende a delicadeza de comunicar saúde mental com respeito e sem sensacionalismo. Construímos a presença digital do seu consultório de forma ética e acolhedora — para que o paciente que está pronto para pedir ajuda chegue até você com segurança e sem estigma.",
    image: imgPsiquiatria,
    alt: "Psiquiatria",
    ctaMsg: "Olá! Sou psiquiatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "ortopedia",
    menu: "Ortopedia",
    title: "Ortopedia & Traumatologia",
    headline: "Joelho, coluna, ombro — o paciente pesquisa o problema antes de pesquisar o médico.",
    description:
      "Artroscopia, prótese de quadril, lesão do LCA, hérnia de disco — o paciente ortopédico já chega na consulta com diagnóstico pesquisado no Google e vídeo do YouTube assistido. O que ele ainda não sabe é qual médico confiar para operar ou tratar. A Drastikos posiciona o ortopedista como a autoridade que o paciente vai encontrar nessa pesquisa — antes de escolher o concorrente. Construímos uma presença digital que combina credibilidade técnica com linguagem acessível, para que o paciente que precisa de uma artroscopia ou de um tratamento conservador do joelho chegue até o seu consultório já convicto da escolha.",
    image: imgOrtopedia,
    alt: "Ortopedia e Traumatologia",
    ctaMsg: "Olá! Sou ortopedista e quero atrair mais pacientes particulares.",
  },
  {
    id: "gineco",
    menu: "Ginecologia",
    title: "Ginecologia & Obstetrícia",
    headline: "A relação da paciente com a ginecologista dura décadas. O primeiro contato começa no digital.",
    description:
      "Consulta de rotina, preventivo, pré-natal, acompanhamento da menopausa — a ginecologista é a médica que a paciente não troca sem motivo sério. Quando essa relação de confiança é construída, ela dura por 20, 30 anos. O desafio é conquistar as novas pacientes antes que elas se fidelizem com outra profissional. A Drastikos entende que ginecologia e obstetrícia exigem uma comunicação ao mesmo tempo técnica e acolhedora — sem parecer distante demais nem informal demais. Posicionamos o seu consultório para atrair pacientes que buscam uma relação de cuidado contínuo, não apenas uma consulta avulsa de convênio.",
    image: imgGineco,
    alt: "Ginecologia e Obstetrícia",
    ctaMsg: "Olá! Sou ginecologista/obstetra e quero atrair mais pacientes particulares.",
  },
  {
    id: "clinica",
    menu: "Clínica Médica",
    title: "Clínica Médica",
    headline: "O clínico é a porta de entrada. Quem controla essa porta, controla o fluxo de pacientes.",
    description:
      "O clínico geral é o médico que o paciente procura primeiro — quando a queixa ainda não tem diagnóstico, quando os exames voltaram alterados e ninguém explicou nada, quando o paciente crônico precisa de alguém que enxergue o todo, não apenas o órgão. É a especialidade mais procurada do Brasil, com quase 49 mil especialistas. E ainda assim, o paciente sente falta de um bom clínico de referência. A Drastikos posiciona o seu consultório como essa referência — para que o paciente que está sem diagnóstico, sem direcionamento ou simplesmente precisando de uma avaliação completa chegue até você com confiança.",
    image: imgClinica,
    alt: "Clínica Médica",
    ctaMsg: "Olá! Sou clínico geral e quero atrair mais pacientes particulares.",
  },
  {
    id: "cirurgia",
    menu: "Cirurgia Geral",
    title: "Cirurgia Geral",
    headline: "O paciente que vai operar pesquisa o cirurgião antes de assinar o consentimento.",
    description:
      "Colecistectomia laparoscópica, herniorrafia, apendicectomia — procedimentos rotineiros para o cirurgião, mas decisões enormes para o paciente. Antes de concordar em ser operado, ele pesquisa o nome do médico, lê avaliações, olha o currículo e busca qualquer sinal de confiança que confirme que está fazendo a escolha certa. A Drastikos constrói essa presença digital para o cirurgião — com autoridade, histórico clínico bem comunicado e reputação online consolidada. Para que quando o paciente precisar de uma cirurgia, o seu nome seja a resposta que ele encontra — e a que ele escolhe.",
    image: imgCirurgia,
    alt: "Cirurgia Geral",
    ctaMsg: "Olá! Sou cirurgião(ã) geral e quero atrair mais pacientes particulares.",
  },
];

const VERDE = "#123B2F";
const DOURADO = "#C9A45C";
const CINZA_BG = "#F4F4F4";
const TEXTO = "#555555";

const EspecialidadesMedicina = () => {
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
      {/* Intro */}
      <div className="hidden lg:block w-full px-4 sm:px-6 lg:px-12 mb-10 sm:mb-14 lg:mb-20">
        <span
          className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: DOURADO }}
        >
          7 Especialidades Médicas
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7 text-center"
          style={{ color: VERDE, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          O seu paciente pesquisa "cardiologista perto de mim" antes de ligar para o seu consultório.
        </h2>
        <div
          className="space-y-4 text-center max-w-5xl mx-auto"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            HAS, FA, insuficiência cardíaca, check-up pré-operatório — a agenda do cardiologista nunca falta demanda.
            O problema não é a falta de pacientes: é que a maioria deles vem pelo convênio, com tabela tabelada,
            consulta cronometrada e repasse que não cobre o custo real do atendimento.
          </p>
          <p>
            A Drastikos entende que o médico quer crescer no particular, sem depender do TUSS e das glosas que chegam
            no fim do mês. Nós posicionamos o seu consultório para atrair pacientes que valorizam o tempo do
            especialista — e que chegam já sabendo que o atendimento diferenciado tem um preço justo.
          </p>
        </div>
      </div>

      {/* Switcher */}
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative flex flex-col lg:block">
          <button
            type="button"
            aria-label="Anterior"
            onClick={prev}
            className="hidden lg:flex absolute left-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: VERDE }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            onClick={next}
            className="hidden lg:flex absolute right-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: VERDE }}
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
                style={{ color: DOURADO }}
              >
                {item.title}
              </span>
              <h3
                className="font-serif font-bold leading-tight mb-5"
                style={{ color: VERDE, fontSize: "clamp(24px, 2.6vw, 36px)" }}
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
                style={{ backgroundColor: VERDE }}
              >
                <ArrowRight className="w-4 h-4" />
                Saiba mais
              </a>
            </div>
          </div>
        </div>

        {/* Bottom menu */}
        <div className="order-2 lg:order-none mt-8 lg:mt-20 relative">
          <div className="lg:hidden flex items-center gap-2 mb-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Anterior"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
              style={{ color: VERDE }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
              style={{ color: VERDE }}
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
                    color: isActive ? VERDE : TEXTO,
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {e.menu}
                  <span
                    className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full transition-opacity"
                    style={{ backgroundColor: VERDE, opacity: isActive ? 1 : 0 }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <EspecialidadesIntroCard
        badge="7 Especialidades Médicas"
        badgeColor={DOURADO}
        title={'O seu paciente pesquisa "cardiologista perto de mim" antes de ligar para o seu consultório.'}
        titleColor={VERDE}
      >
        <p>
          HAS, FA, insuficiência cardíaca, check-up pré-operatório — a agenda do cardiologista nunca falta demanda.
          O problema não é a falta de pacientes: é que a maioria deles vem pelo convênio, com tabela tabelada,
          consulta cronometrada e repasse que não cobre o custo real do atendimento.
        </p>
        <p>
          A Drastikos entende que o médico quer crescer no particular, sem depender do TUSS e das glosas que chegam
          no fim do mês. Nós posicionamos o seu consultório para atrair pacientes que valorizam o tempo do
          especialista — e que chegam já sabendo que o atendimento diferenciado tem um preço justo.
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

export default EspecialidadesMedicina;
