import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import EspecialidadesIntroCard from "@/components/EspecialidadesIntroCard";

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
    id: "esportiva",
    menu: "Nutrição Esportiva",
    title: "Nutrição Esportiva",
    headline:
      "O atleta pesquisa nutricionista esportivo antes de pesquisar o personal. O seu nome aparece nessa busca?",
    description:
      "Periodização nutricional, janela anabólica, cutting, bulking, suplementação estratégica — o paciente da nutrição esportiva não quer uma dieta genérica. Ele quer um protocolo personalizado para o seu treino, o seu objetivo e o seu corpo. E sabe a diferença entre um nutricionista generalista e um especialista em performance. A Drastikos entende que menos de 5% dos nutricionistas brasileiros atuam na área esportiva — o que significa que a demanda é enorme e a concorrência especializada ainda é pequena. Nós posicionamos o seu consultório para capturar esse público antes que ele encontre um concorrente: atletas amadores, crossfiteiros, corredores e praticantes que levam o treino a sério e pagam pelo profissional certo.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
    alt: "Atleta preparando refeição rica em proteínas",
    ctaMsg: "Olá! Atuo com nutrição esportiva e quero atrair atletas e praticantes sérios.",
  },
  {
    id: "clinica",
    menu: "Nutrição Clínica",
    title: "Nutrição Clínica",
    headline:
      "O paciente com diabetes, colesterol alto ou sobrepeso pesquisa nutricionista antes de esperar o encaminhamento médico.",
    description:
      "Diabetes tipo 2, dislipidemia, síndrome metabólica, obesidade, hipotireoidismo, SOP — o nutricionista clínico é o profissional que o médico deveria ter encaminhado antes da medicação, mas raramente encaminhou. O paciente chega ao consultório com exames alterados, polifarmácia e hábitos que precisam mudar. E precisa de alguém que traduza tudo isso em um plano alimentar que ele consiga seguir na vida real. A Drastikos posiciona o seu consultório para esse paciente que está procurando uma solução definitiva — não mais uma dieta que dura três semanas. Construímos a sua presença digital com autoridade clínica e linguagem acessível, para que você seja encontrado no momento em que o paciente finalmente decide mudar.",
    image:
      "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=1200&q=80",
    alt: "Consulta nutricional clínica com exames e plano alimentar",
    ctaMsg: "Olá! Atuo com nutrição clínica e quero ser encontrado pelos pacientes certos.",
  },
  {
    id: "estetica",
    menu: "Nutrição Estética",
    title: "Nutrição Estética",
    headline:
      "A paciente que quer reduzir gordura localizada, melhorar a pele e o cabelo já sabe que a nutrição faz parte da solução.",
    description:
      "Nutrição ortomolecular, modulação hormonal, nutrologia estética, protocolo anti-inflamatório, suplementação para cabelo e pele — a nutrição estética vai muito além do emagrecimento. É a especialidade que une saúde e beleza com embasamento científico, num mercado que cresce ano após ano e ainda tem poucos profissionais realmente especializados. A Drastikos entende que a paciente da nutrição estética é exigente, pesquisa antes de escolher e está disposta a pagar por resultado visível. Nós posicionamos o seu consultório para ser encontrado por esse perfil — mulheres que querem tratar celulite, queda de cabelo, inchaço e composição corporal com quem realmente entende do assunto.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
    alt: "Mesa com alimentos saudáveis e suplementação para estética",
    ctaMsg: "Olá! Atuo com nutrição estética e quero atrair pacientes premium.",
  },
  {
    id: "materno-infantil",
    menu: "Materno-Infantil",
    title: "Nutrição Materno-Infantil",
    headline:
      "A gestante pesquisa nutricionista no primeiro trimestre. A mãe pesquisa para o filho antes mesmo do desmame.",
    description:
      "Ganho de peso gestacional, náuseas do primeiro trimestre, introdução alimentar, seletividade alimentar, déficit de ferro na criança, amamentação e alimentação complementar — a nutricionista materno-infantil acompanha uma das fases mais delicadas e mais importantes da vida de uma família. Quem conquista a confiança da mãe nesse momento não perde mais. A Drastikos sabe que essa decisão começa nos grupos de gestantes, no Instagram e no Google — muito antes da consulta. Posicionamos o seu consultório como a referência de confiança para gestantes e mães que querem fazer certo desde o início: com ciência, sem terrorismo nutricional e com uma profissional que entende que cada criança come no seu tempo.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
    alt: "Gestante e família em consulta nutricional",
    ctaMsg: "Olá! Atuo com nutrição materno-infantil e quero ser a referência da região.",
  },
  {
    id: "comportamental",
    menu: "Comportamento Alimentar",
    title: "Comportamento Alimentar",
    headline:
      "O paciente que já fez todas as dietas e nenhuma funcionou não precisa de mais uma dieta. Ele precisa de você.",
    description:
      "Compulsão alimentar, comer emocional, restrição cognitiva, relação disfuncional com a balança, ciclo de dieta e abandono — o paciente do comportamento alimentar não falhou nas dietas porque não tinha força de vontade. Ele falhou porque nenhum profissional tratou o comportamento por trás da comida. A Drastikos entende que nutrição comportamental é uma especialidade que resolve o que a dieta restritiva nunca resolveu — e que atrai um dos perfis mais engajados e fiéis da nutrição. Posicionamos o seu consultório para chegar até esse paciente no momento em que ele finalmente para de buscar \"a dieta certa\" e começa a buscar \"entender minha relação com a comida\".",
    image:
      "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1200&q=80",
    alt: "Consulta de nutrição comportamental e escuta atenta",
    ctaMsg: "Olá! Atuo com comportamento alimentar e quero atrair pacientes engajados.",
  },
  {
    id: "hospitalar",
    menu: "Hospitalar & Especializada",
    title: "Nutrição Hospitalar & Clínica Especializada",
    headline:
      "O nutricionista que atende pacientes oncológicos, renais ou em pós-operatório é um especialista que precisa ser encontrado.",
    description:
      "Terapia nutricional enteral, suporte nutricional em oncologia, dieta renal, pré e pós-operatório bariátrico, síndrome do intestino irritável, doenças inflamatórias intestinais — o nutricionista hospitalar tem uma das formações mais completas e mais técnicas da profissão. E também um dos maiores problemas: ninguém sabe como encontrá-lo fora do hospital. A Drastikos posiciona o seu conhecimento clínico no digital — para que pacientes em tratamento oncológico, pré-bariátrico ou com doenças crônicas complexas encontrem em você o especialista que precisam. Porque esse paciente não precisa de dieta genérica: precisa de um profissional que entenda a intersecção entre nutrição e doença.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    alt: "Profissional de saúde com prontuário hospitalar",
    ctaMsg: "Olá! Atuo com nutrição hospitalar e clínica especializada e quero ser encontrado.",
  },
  {
    id: "geriatrica",
    menu: "Nutrição Geriátrica",
    title: "Nutrição Geriátrica",
    headline:
      "O filho adulto pesquisa nutricionista para o pai idoso antes do pai pesquisar para si mesmo.",
    description:
      "Sarcopenia, desnutrição oculta, polifarmácia e interações com alimentos, osteoporose, disfagia, perda de apetite — o paciente idoso tem necessidades nutricionais completamente diferentes do adulto jovem, e um nutricionista generalista raramente tem o preparo para atendê-las. Cada quilo de massa muscular perdida é funcionalidade, autonomia e qualidade de vida que não voltam facilmente. A Drastikos entende que a decisão de contratar um nutricionista geriátrico quase sempre começa com um familiar preocupado — um filho, uma filha, um cônjuge. Posicionamos o seu consultório para ser encontrado por essas famílias, com uma comunicação que transmite cuidado, competência e real compreensão das demandas do envelhecimento saudável.",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
    alt: "Idoso recebendo orientação nutricional com a família",
    ctaMsg: "Olá! Atuo com nutrição geriátrica e quero atender mais famílias.",
  },
];

const TEAL_DARK = "#0d9e8a";
const INK = "#1a1510";
const CINZA_BG = "#faf8f4";
const TEXTO = "#7a7060";

const EspecialidadesNutricao = () => {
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
          7 Especialidades de Nutrição
        </span>
        <h2
          className="font-serif font-bold leading-tight mb-5 sm:mb-7 text-center"
          style={{ color: INK, fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          A nutrição brasileira tem milhares de profissionais — mas o paciente certo só encontra quem se posiciona como especialista.
        </h2>
        <div
          className="space-y-4 text-center max-w-5xl mx-auto"
          style={{ color: TEXTO, fontSize: "clamp(15px, 1.1vw, 18px)", lineHeight: 1.8 }}
        >
          <p>
            Nutrição esportiva, clínica, estética, materno-infantil, comportamental, hospitalar e geriátrica
            movimentam um mercado em expansão. O problema é que a maioria dos nutricionistas continua sendo
            encontrada apenas por indicação — enquanto o paciente já pesquisa, compara e decide no digital.
          </p>
          <p>
            A Drastikos entende que o paciente da nutrição contrata transformação, não consulta avulsa.
            Posicionamos o seu consultório para atrair quem busca acompanhamento sério, valoriza ciência e
            está disposto a investir em quem realmente domina a sua especialidade.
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
        badge="7 Especialidades de Nutrição"
        badgeColor={TEAL_DARK}
        title="A nutrição brasileira tem milhares de profissionais — mas o paciente certo só encontra quem se posiciona como especialista."
        titleColor={INK}
      >
        <p>
          Nutrição esportiva, clínica, estética, materno-infantil, comportamental, hospitalar e geriátrica
          movimentam um mercado em expansão. O problema é que a maioria dos nutricionistas continua sendo
          encontrada apenas por indicação — enquanto o paciente já pesquisa, compara e decide no digital.
        </p>
        <p>
          A Drastikos entende que o paciente da nutrição contrata transformação, não consulta avulsa.
          Posicionamos o seu consultório para atrair quem busca acompanhamento sério, valoriza ciência e
          está disposto a investir em quem realmente domina a sua especialidade.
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

export default EspecialidadesNutricao;
