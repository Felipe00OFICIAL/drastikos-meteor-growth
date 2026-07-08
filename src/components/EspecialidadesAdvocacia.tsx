import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";

import imgTrabalhista from "@/assets/advogados/especialidades/trabalhista.jpg";
import imgCivel from "@/assets/advogados/especialidades/civel.jpg";
import imgTributario from "@/assets/advogados/especialidades/tributario.jpg";
import imgFamilia from "@/assets/advogados/especialidades/familia.jpg";
import imgImobiliario from "@/assets/advogados/especialidades/imobiliario.jpg";
import imgPrevidenciario from "@/assets/advogados/especialidades/previdenciario.jpg";
import imgCriminal from "@/assets/advogados/especialidades/criminal.jpg";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Especialidades de Advocacia",
  title: "O cliente pesquisa no Google antes de procurar um advogado.",
  paragraphs: [
    "Divórcio, inventário, revisão contratual, ação trabalhista, aposentadoria, defesa criminal — a necessidade jurídica surge de forma urgente, mas a escolha do advogado acontece muito antes da primeira ligação. O problema não é a falta de pessoas precisando de ajuda: é que a maioria dos escritórios ainda depende apenas de indicação, enquanto os clientes pesquisam, comparam e decidem online.",
    "A Drastikos entende que o advogado não precisa apenas de mais visibilidade — precisa ser encontrado pelas pessoas certas, no momento exato em que elas procuram uma solução jurídica. Nós posicionamos o seu escritório para atrair clientes que valorizam atendimento especializado, autoridade profissional e segurança na tomada de decisão.",
  ],
};

const especialidades: Especialidade[] = [
  {
    id: "trabalhista",
    menu: "Trabalhista",
    title: "Direito Trabalhista",
    headline: "Pós-reforma, sucumbência virou risco real — e casos ruins custam caro.",
    description:
      "Pós-reforma, sucumbência virou risco real — e casos ruins custam caro. O que separa escritórios que sobrevivem dos que enchem a pauta à toa é a triagem: clientes qualificados, empresas com demanda preventiva, causas viáveis. A Drastikos constrói esse fluxo, dentro do Provimento 205/2021.",
    image: imgTrabalhista,
    alt: "Direito Trabalhista",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Trabalhista.",
  },
  {
    id: "civel",
    menu: "Cível",
    title: "Direito Cível",
    headline: "31% dos advogados do Brasil disputam essa área. Quem não aparece no Google, não existe para o cliente.",
    description:
      "31% dos advogados do Brasil disputam essa área. Quem não aparece no Google, não existe para o cliente. A Drastikos constrói a presença digital que faz \"advogado cível em [cidade]\" te encontrar primeiro — com consistência, não sorte.",
    image: imgCivel,
    alt: "Direito Cível",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Cível.",
  },
  {
    id: "tributario",
    menu: "Tributário",
    title: "Direito Tributário",
    headline: "Reforma Tributária, CARF ativo, teses de exclusão em alta: nunca houve tanta demanda por tributarista.",
    description:
      "Reforma Tributária, CARF ativo, teses de exclusão em alta: nunca houve tanta demanda por tributarista. Mas esse cliente — CFO, controller, sócio — decide por autoridade técnica, não por anúncio. A Drastikos constrói o conteúdo que fala a língua de quem assina o contrato.",
    image: imgTributario,
    alt: "Direito Tributário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Tributário.",
  },
  {
    id: "familia",
    menu: "Família & Sucessões",
    title: "Família & Sucessões",
    headline: "Ninguém pesquisa advogado de família num dia tranquilo.",
    description:
      "Ninguém pesquisa advogado de família num dia tranquilo. Pesquisa no meio do divórcio, do inventário travado, da guarda em disputa. É um momento só — e ele acontece no Google antes de qualquer indicação. A Drastikos posiciona seu nome exatamente nesse instante de decisão.",
    image: imgFamilia,
    alt: "Direito de Família e Sucessões",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Família e Sucessões.",
  },
  {
    id: "imobiliario",
    menu: "Imobiliário",
    title: "Direito Imobiliário",
    headline: "Mercado aquecido, distratos, usucapião, novas incorporadoras todo mês.",
    description:
      "Mercado aquecido, distratos, usucapião, novas incorporadoras todo mês. O problema: o cliente busca o corretor antes do advogado. A Drastikos muda essa ordem — posiciona seu nome antes da decisão de compra, não depois do problema.",
    image: imgImobiliario,
    alt: "Direito Imobiliário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Imobiliário.",
  },
  {
    id: "previdenciario",
    menu: "Previdenciário",
    title: "Direito Previdenciário",
    headline: "INSS nega, fila da JEF cresce, e cada benefício tem um cliente com uma dor diferente pesquisando termos diferentes.",
    description:
      "INSS nega, fila da JEF cresce, e cada benefício — invalidez, BPC, revisão da vida toda — tem um cliente com uma dor diferente pesquisando termos diferentes. A Drastikos segmenta essa demanda para gerar leads qualificados sem diluir a qualidade dos casos.",
    image: imgPrevidenciario,
    alt: "Direito Previdenciário",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Previdenciário.",
  },
  {
    id: "criminal",
    menu: "Criminal",
    title: "Direito Criminal",
    headline: "Prisão em flagrante não espera indicação. O cliente abre o celular de madrugada e pesquisa.",
    description:
      "Prisão em flagrante não espera indicação. O cliente abre o celular de madrugada e pesquisa. A primeira impressão do seu nome pode ser o pior momento da vida dele — e ela precisa transmitir credibilidade imediata. A Drastikos constrói essa presença para o momento em que ela mais importa.",

    image: imgCriminal,
    alt: "Direito Criminal",
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Criminal.",
  },
];

const EspecialidadesAdvocacia = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesAdvocacia;
