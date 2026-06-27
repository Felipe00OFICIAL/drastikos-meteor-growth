import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import EspecialidadesIntroCard from "@/components/EspecialidadesIntroCard";

import imgOrto from "@/assets/dentistas/alinhador-invisivel.png";
import imgImplante from "@/assets/dentistas/protocolos.jpg";
import imgEndo from "@/assets/dentistas/prescricao.jpg";
import imgPerio from "@/assets/dentistas/consulta.webp";
import imgEstetica from "@/assets/dentistas/sorriso-perfeito.png";
import imgOdontoped from "@/assets/dentistas/primeiros-pacientes.jpg";
import imgProtese from "@/assets/dentistas/tecnologia.webp";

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
    id: "ortodontia",
    menu: "Ortodontia",
    title: "Ortodontia",
    headline:
      "O maior número de especialistas do Brasil — e ainda assim, o paciente certo não encontra o seu consultório.",
    description:
      "Aparelho fixo, alinhador, contenção, retentor — o tratamento ortodôntico dura em média dois anos. É o tipo de serviço que fideliza o paciente, gera indicação natural e tem o maior LTV da odontologia. O problema é que a Ortodontia também é a especialidade com mais profissionais registrados no Brasil, e se destacar nesse mar de opções exige muito mais do que um bom bracket. A Drastikos entende que o ortodontista não precisa de mais volume — precisa dos pacientes certos: adultos que querem alinhador, casos multidisciplinares com bom honorário e famílias que colocam os filhos e depois ficam para se tratar também. Nós posicionamos o seu consultório para atrair exatamente esse perfil.",
    image: imgOrto,
    alt: "Ortodontia",
    ctaMsg: "Olá! Sou ortodontista e quero atrair os pacientes certos.",
  },
  {
    id: "implantodontia",
    menu: "Implantodontia",
    title: "Implantodontia",
    headline:
      "Implante é a decisão de maior valor na odontologia. O paciente pesquisa por meses antes de escolher o dentista.",
    description:
      "Carga imediata, protocolo total, all-on-four, all-on-six — o paciente que busca implante já chegou na internet muito antes de ligar para o seu consultório. Ele comparou preços, assistiu vídeos, leu avaliações e formou uma opinião. A questão é: o seu nome apareceu nessa pesquisa, ou apareceu o do concorrente? A Drastikos entende que implantodontia não se vende com promoção de preço — se vende com autoridade, confiança e resultado demonstrado. Construímos a presença digital do seu consultório para que quando o paciente estiver pronto para decidir, a sua credibilidade já tenha sido construída antes mesmo do primeiro contato.",
    image: imgImplante,
    alt: "Implantodontia",
    ctaMsg: "Olá! Sou implantodontista e quero atrair pacientes de alto valor.",
  },
  {
    id: "endodontia",
    menu: "Endodontia",
    title: "Endodontia",
    headline:
      "Ninguém acorda querendo fazer canal. Mas quando a dor chega, o paciente precisa de você agora.",
    description:
      "Dor de dente de madrugada, pulpite irreversível, reintervenção de canal malfeito, retratamento de dente com lesão periapical — o paciente endodôntico não está pesquisando com calma. Ele está com dor, com medo e precisando de uma resposta agora. Quem aparece primeiro, fecha a consulta. Mas a Endodontia também tem seu lado nobre: retratamentos complexos, casos multirradiculares, dentes que outros dentistas desistiram de salvar. A Drastikos posiciona o seu consultório para ser encontrado tanto na urgência quanto como referência técnica para os casos que exigem um especialista de verdade.",
    image: imgEndo,
    alt: "Endodontia",
    ctaMsg: "Olá! Sou endodontista e quero ser encontrado no momento da urgência.",
  },
  {
    id: "periodontia",
    menu: "Periodontia",
    title: "Periodontia",
    headline:
      "O paciente não sente dor até perder o dente. O periodontista precisa chegar antes disso.",
    description:
      "Gengivite, periodontite crônica, recessão gengival, cirurgia mucogengival, aumento de coroa clínica — o periodontista lida com a base que sustenta tudo o mais na boca. Mas o paciente não sabe o que é periodontia, não sente dor até o estágio avançado e raramente busca o especialista por conta própria. Por isso, a maioria dos pacientes chega via encaminhamento — e quem controla o encaminhamento controla a agenda do periodontista. A Drastikos muda esse jogo: construímos uma presença digital que educa o paciente, gera busca direta pelo especialista e posiciona o seu consultório como referência da região em saúde gengival.",
    image: imgPerio,
    alt: "Periodontia",
    ctaMsg: "Olá! Sou periodontista e quero atrair pacientes diretos.",
  },
  {
    id: "estetica",
    menu: "Dentística & Estética",
    title: "Dentística & Estética",
    headline:
      "Faceta, lente de contato dental, clareamento — o paciente quer resultado antes de qualquer coisa.",
    description:
      "Lente de contato dental, faceta de porcelana, resina direta, clareamento a laser, design de sorriso — a Dentística Estética é hoje a especialidade que mais cresce nas redes sociais, mais gera busca ativa e mais atrai o perfil de paciente que paga bem e indica muito. O problema é que também é a mais saturada de antes e depois e de promoção de clareamento. A Drastikos entende que dentista esteta não se vende com desconto — se vende com resultado, confiança e autoridade visual. Construímos a sua presença digital para que o paciente que quer transformar o sorriso chegue até o seu consultório já convencido de que você é o profissional certo para isso.",
    image: imgEstetica,
    alt: "Dentística e Estética",
    ctaMsg: "Olá! Atuo com estética dental e quero atrair pacientes de alto ticket.",
  },
  {
    id: "odontopediatria",
    menu: "Odontopediatria",
    title: "Odontopediatria",
    headline:
      "Os pais escolhem o dentista do filho com mais cuidado do que o deles. Seja essa escolha óbvia.",
    description:
      "Primeira consulta do bebê, selante, extração de dente de leite, criança com medo, adolescente que nunca foi ao dentista — o odontopediatra não trata só o dente, trata o comportamento, a ansiedade e a relação da criança com a saúde bucal para o resto da vida. Quem ganha a confiança dos pais no início, acompanha a família por décadas. A Drastikos sabe que a decisão começa nos grupos de mães, no Instagram e no Google — muito antes da consulta. Posicionamos o seu consultório nesses canais com uma comunicação que transmite segurança, acolhimento e especialidade — para que os pais sintam que encontraram o lugar certo antes mesmo de entrar no consultório.",
    image: imgOdontoped,
    alt: "Odontopediatria",
    ctaMsg: "Olá! Sou odontopediatra e quero atrair famílias para o consultório.",
  },
  {
    id: "protese",
    menu: "Prótese Dentária",
    title: "Prótese Dentária",
    headline:
      "Reabilitação oral completa é uma das decisões mais importantes — e mais pesquisadas — da vida do paciente.",
    description:
      "Prótese total, protocolo sobre implante, coroa unitária, prótese parcial removível, overdenture — a reabilitação oral transforma não só a mastigação, mas a autoestima, a fala e a qualidade de vida do paciente. É o tipo de tratamento que muda vidas — e que o paciente leva meses pesquisando antes de decidir. O protesista que tem presença digital bem construída captura esse paciente no momento em que ele ainda está pesquisando — antes de ele chegar à clínica do concorrente. A Drastikos posiciona o seu consultório como a referência em reabilitação oral da sua região, com comunicação que demonstra expertise técnica e resultados reais.",
    image: imgProtese,
    alt: "Prótese Dentária",
    ctaMsg: "Olá! Sou protesista e quero atrair pacientes de reabilitação oral.",
  },
];

const VERDE = "#123B2F";
const DOURADO = "#C9A45C";
const CINZA_BG = "#F4F4F4";
const TEXTO = "#555555";

const EspecialidadesOdontologia = () => {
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
          7 Especialidades Odontológicas
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7 text-center"
          style={{ color: VERDE, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          O maior número de especialistas do Brasil — e ainda assim, o paciente certo não encontra o seu consultório.
        </h2>
        <div
          className="space-y-4 text-center max-w-5xl mx-auto"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            Aparelho fixo, alinhador, contenção, retentor — o tratamento ortodôntico dura em média dois anos. É o tipo
            de serviço que fideliza o paciente, gera indicação natural e tem o maior LTV da odontologia. O problema é
            que a Ortodontia também é a especialidade com mais profissionais registrados no Brasil, e se destacar nesse
            mar de opções exige muito mais do que um bom bracket.
          </p>
          <p>
            A Drastikos entende que o dentista não precisa de mais volume — precisa dos pacientes certos: adultos que
            querem alinhador, casos multidisciplinares com bom honorário e famílias que colocam os filhos e depois ficam
            para se tratar também. Nós posicionamos o seu consultório para atrair exatamente esse perfil.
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
        badge="7 Especialidades Odontológicas"
        badgeColor={DOURADO}
        title="O maior número de especialistas do Brasil — e ainda assim, o paciente certo não encontra o seu consultório."
        titleColor={VERDE}
      >
        <p>
          Aparelho fixo, alinhador, contenção, retentor — o tratamento ortodôntico dura em média dois anos. É o tipo
          de serviço que fideliza o paciente, gera indicação natural e tem o maior LTV da odontologia. O problema é
          que a Ortodontia também é a especialidade com mais profissionais registrados no Brasil, e se destacar nesse
          mar de opções exige muito mais do que um bom bracket.
        </p>
        <p>
          A Drastikos entende que o dentista não precisa de mais volume — precisa dos pacientes certos: adultos que
          querem alinhador, casos multidisciplinares com bom honorário e famílias que colocam os filhos e depois ficam
          para se tratar também. Nós posicionamos o seu consultório para atrair exatamente esse perfil.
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

export default EspecialidadesOdontologia;
