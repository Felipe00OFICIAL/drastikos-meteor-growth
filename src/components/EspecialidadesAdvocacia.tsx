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

const EspecialidadesAdvocacia = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesAdvocacia;
