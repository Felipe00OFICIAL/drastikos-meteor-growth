import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";

import imgTrabalhista from "@/assets/advogados/especialidades/trabalhista.jpg";
import imgCivel from "@/assets/advogados/especialidades/civel.jpg";
import imgTributario from "@/assets/advogados/especialidades/tributario.jpg";
import imgFamilia from "@/assets/advogados/especialidades/familia.jpg";
import imgImobiliario from "@/assets/advogados/especialidades/imobiliario.jpg";
import imgPrevidenciario from "@/assets/advogados/especialidades/previdenciario.jpg";
import imgCriminal from "@/assets/advogados/especialidades/criminal.jpg";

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
    id: "trabalhista",
    menu: "Trabalhista",
    title: "Direito Trabalhista",
    headline: "Seu escritório corre atrás de reclamantes — ou os reclamantes chegam até você?",
    description:
      "Depois da Reforma Trabalhista, o jogo mudou. Os processos ficaram mais complexos, a sucumbência virou realidade e a triagem dos clientes certos passou a ser questão de sobrevivência para o escritório. Você sabe melhor do que ninguém: não adianta lotar a pauta de audiências se metade dos casos não compensa o custo da causa. A Drastikos entende que o advogado trabalhista precisa de um fluxo constante de clientes qualificados — sejam empresas buscando consultoria preventiva ou trabalhadores com causas viáveis. Nós posicionamos o seu escritório para atrair exatamente esse perfil, dentro das normas do Provimento 205/2021 da OAB.",
    image: imgTrabalhista,
    alt: "Direito Trabalhista",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Trabalhista.",
  },
  {
    id: "civel",
    menu: "Cível",
    title: "Direito Cível",
    headline: "31% dos advogados atuam no cível. Como o seu nome aparece quando alguém pesquisa?",
    description:
      "O cível é a área mais disputada da advocacia brasileira. Contratos, responsabilidade civil, cobranças, ações possessórias, danos morais — a demanda existe, mas o mercado está saturado de nomes. No Google, quem não aparece, simplesmente não existe. Na prática, você pode ser o melhor civilista da sua cidade e perder clientes para concorrentes que investem em presença digital. A Drastikos posiciona o seu escritório com estratégia e consistência, para que quando o cliente digitar “advogado cível em [sua cidade]”, o seu nome seja a primeira resposta — e a mais confiável.",
    image: imgCivel,
    alt: "Direito Cível",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Cível.",
  },
  {
    id: "tributario",
    menu: "Tributário",
    title: "Direito Tributário",
    headline: "Empresas buscam tributaristas todo dia. A questão é: elas encontram você?",
    description:
      "Com a Reforma Tributária em andamento e o CARF voltando a julgar, nunca houve tanta demanda por tributaristas de qualidade. Empresas de todos os portes estão em alerta: planejamento tributário, teses de exclusão do ICMS da base do PIS/COFINS, créditos extemporâneos, compensações — o volume de oportunidades é imenso. Mas captar clientes nessa área exige uma presença digital que transmita autoridade técnica. A Drastikos constrói esse posicionamento para o seu escritório — conteúdo que demonstra expertise real e estratégias que atraem o decisor certo: o CFO, o controller ou o sócio que assina o contrato.",
    image: imgTributario,
    alt: "Direito Tributário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Tributário.",
  },
  {
    id: "familia",
    menu: "Família & Sucessões",
    title: "Família & Sucessões",
    headline: "Quem cuida de inventários e divórcios precisa ser encontrado no momento certo.",
    description:
      "O cliente de família não está pesquisando advogado no dia tranquilo. Ele pesquisa quando está passando pelo divórcio, pelo inventário que a família não consegue resolver extrajudicialmente, ou pela guarda que virou briga. O timing é tudo — e a busca online é o primeiro movimento que ele faz. A Drastikos posiciona o seu escritório exatamente nesses momentos de decisão: quando a pessoa digita “advogado de divórcio” ou “como fazer inventário sem briga” no Google, o seu nome aparece como a resposta de confiança. Sensibilidade e autoridade no momento certo.",
    image: imgFamilia,
    alt: "Direito de Família e Sucessões",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Família e Sucessões.",
  },
  {
    id: "imobiliario",
    menu: "Imobiliário",
    title: "Direito Imobiliário",
    headline: "O mercado imobiliário está aquecido. O seu escritório está capturando essa demanda?",
    description:
      "Distrato de contrato com incorporadora, regularização fundiária, ação de adjudicação compulsória, usucapião, review de contrato de compra e venda — a pauta do imobiliário nunca para. E com o mercado de lançamentos em alta, cada incorporadora nova no mercado é um cliente em potencial que precisa de assessoria. O problema é que a maioria dos clientes começa a busca pelo corretor, não pelo advogado. A Drastikos muda esse caminho: posicionamos o seu nome antes da decisão de compra, para que compradores, investidores e incorporadoras cheguem até você com a questão certa — e na hora certa.",
    image: imgImobiliario,
    alt: "Direito Imobiliário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Imobiliário.",
  },
  {
    id: "previdenciario",
    menu: "Previdenciário",
    title: "Direito Previdenciário",
    headline: "Aposentadorias, BPC, revisões — a demanda é gigante. Mas quem aparece quando o segurado pesquisa?",
    description:
      "O INSS nega, o segurado recorre, o processo vai para a JEF — e na fila de espera há milhares de pessoas que precisam de um advogado previdenciário de confiança. Aposentadoria por invalidez, revisão da vida toda, BPC/LOAS, auxílio-acidente: cada um desses produtos tem um perfil de cliente diferente, com uma dor diferente, e buscando uma resposta diferente no Google. A Drastikos conhece essa segmentação e cria campanhas que falam diretamente com quem busca cada benefício — aumentando o volume de leads qualificados sem você precisar renunciar à qualidade dos casos.",
    image: imgPrevidenciario,
    alt: "Direito Previdenciário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Previdenciário.",
  },
  {
    id: "criminal",
    menu: "Criminal",
    title: "Direito Criminal",
    headline: "Na hora da crise, o cliente não tem tempo de pedir indicação. Ele pesquisa.",
    description:
      "Flagrante, inquérito, TCO, prisão preventiva — quando o problema chega, chega de madrugada e sem aviso. O cliente não vai esperar uma indicação. Ele vai abrir o celular e pesquisar “advogado criminal” agora, de onde estiver. A questão é: quem ele vai encontrar? A Drastikos posiciona o seu escritório para ser a primeira resposta nos momentos de maior urgência. Construímos uma presença digital que transmite credibilidade imediata — porque no criminal, a primeira impressão que o cliente tem do seu nome pode ser exatamente no pior momento da vida dele.",
    image: imgCriminal,
    alt: "Direito Criminal",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Criminal.",
  },
];

const VERDE = "#123B2F";
const DOURADO = "#C9A45C";
const CINZA_BG = "#F4F4F4";
const TEXTO = "#555555";

const EspecialidadesAdvocacia = () => {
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

  // Auto-scroll active menu item into view (mobile)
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
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 max-w-6xl mb-10 sm:mb-14 lg:mb-20">
        <span
          className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: DOURADO }}
        >
          7 Especialidades de Advocacia
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7"
          style={{ color: VERDE, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          O cliente pesquisa no Google antes de procurar um advogado.
        </h2>
        <div
          className="space-y-4 max-w-3xl"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            Divórcio, inventário, revisão contratual, ação trabalhista, aposentadoria, defesa criminal — a necessidade
            jurídica surge de forma urgente, mas a escolha do advogado acontece muito antes da primeira ligação. O
            problema não é a falta de pessoas precisando de ajuda: é que a maioria dos escritórios ainda depende apenas
            de indicação, enquanto os clientes pesquisam, comparam e decidem online.
          </p>
          <p>
            A Drastikos entende que o advogado não precisa apenas de mais visibilidade — precisa ser encontrado pelas
            pessoas certas, no momento exato em que elas procuram uma solução jurídica. Nós posicionamos o seu
            escritório para atrair clientes que valorizam atendimento especializado, autoridade profissional e segurança
            na tomada de decisão.
          </p>
        </div>
      </div>

      {/* Switcher */}
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 max-w-6xl">
        <div className="relative">
          {/* Arrows desktop */}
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

          <div className="grid lg:grid-cols-[40%_60%] gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Image */}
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

            {/* Content */}
            <div
              className={`text-center lg:text-left transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
            >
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
        <div className="mt-10 sm:mt-14 lg:mt-20 relative">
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

      {/* ===== Consultoria Drastikos ===== */}
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 max-w-6xl mt-16 sm:mt-20 lg:mt-28">
        <div
          className="rounded-2xl p-6 sm:p-10 lg:p-14 border"
          style={{ backgroundColor: "#FFFFFF", borderColor: "rgba(0,0,0,0.06)" }}
        >
          <span
            className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: DOURADO }}
          >
            Consultoria Drastikos
          </span>
          <h2
            className="font-serif font-bold leading-tight mb-5 sm:mb-7"
            style={{ color: VERDE, fontSize: "clamp(24px, 3vw, 40px)" }}
          >
            Você estudou anos para se tornar um excelente profissional. Mas ninguém te ensinou a gerir um negócio.
          </h2>
          <div
            className="space-y-4 max-w-3xl"
            style={{ color: TEXTO, fontSize: "clamp(15px, 1.05vw, 17px)", lineHeight: 1.8 }}
          >
            <p>
              É por isso que tantos consultórios, clínicas e escritórios altamente competentes tecnicamente enfrentam
              os mesmos problemas: agenda cheia, mas faturamento abaixo do esperado. Processos que dependem de você
              para funcionar. Custos que crescem mais rápido que a receita. Decisões financeiras tomadas no feeling,
              sem dados.
            </p>
            <p>
              A Drastikos oferece consultoria especializada para profissionais que querem transformar sua prática em um
              negócio sólido — sem perder o foco no que realmente importa: os seus clientes e pacientes.
            </p>
          </div>

          <h3
            className="font-serif font-bold mt-10 mb-5"
            style={{ color: VERDE, fontSize: "clamp(20px, 2vw, 26px)" }}
          >
            O que fazemos pelo seu negócio
          </h3>

          <ul className="space-y-5">
            {[
              {
                t: "Mapeamento de processos",
                d: "Identificamos gargalos e riscos na operação do seu consultório ou clínica: desde o agendamento até o faturamento, passando pelo controle financeiro e a gestão da equipe. O resultado é mais transparência, menos erros e mais tempo para você.",
              },
              {
                t: "Performance e resultados",
                d: "Revisamos sua estrutura de custos, analisamos onde o dinheiro está sendo desperdiçado e apresentamos caminhos concretos para aumentar a rentabilidade — sem comprometer a qualidade do atendimento.",
              },
              {
                t: "Transformação digital",
                d: "Mapeamos as ferramentas certas para automatizar o que pode ser automatizado, integrar sistemas e reduzir o retrabalho que consome o tempo da sua equipe todos os dias.",
              },
              {
                t: "Estratégia de negócios",
                d: "Planejamento personalizado com metas claras, indicadores reais e acompanhamento próximo — para que as decisões do seu negócio sejam tomadas com dados, não com intuição.",
              },
            ].map((b) => (
              <li key={b.t} className="flex gap-3 sm:gap-4">
                <span
                  className="shrink-0 mt-2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: DOURADO }}
                  aria-hidden
                />
                <p style={{ color: TEXTO, fontSize: "clamp(15px, 1.05vw, 17px)", lineHeight: 1.8 }}>
                  <strong style={{ color: VERDE }}>{b.t} — </strong>
                  {b.d}
                </p>
              </li>
            ))}
          </ul>

          <p
            className="mt-8 max-w-3xl"
            style={{ color: TEXTO, fontSize: "clamp(15px, 1.05vw, 17px)", lineHeight: 1.8 }}
          >
            A consultoria Drastikos não entrega relatórios que ficam na gaveta. Trabalhamos lado a lado com você, do
            diagnóstico à implementação, medindo resultados em cada etapa. Se o seu negócio tem potencial, mas os
            números ainda não refletem isso — é hora de conversar.
          </p>

          <div className="mt-8">
            <a
              href={wa("Olá! Quero conversar sobre a Consultoria Drastikos para o meu escritório.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => window.trackWhatsAppConversion?.()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-white font-semibold transition-colors hover:opacity-90"
              style={{ backgroundColor: VERDE }}
            >
              <MessageCircle className="w-5 h-5" />
              Falar com a consultoria
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

declare global {
  interface Window {
    trackWhatsAppConversion?: () => void;
  }
}

export default EspecialidadesAdvocacia;
