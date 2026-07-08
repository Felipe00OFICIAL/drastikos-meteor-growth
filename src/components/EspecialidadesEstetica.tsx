import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";
import harmonizacaoAsset from "@/assets/estetica/harmonizacao-facial.png.asset.json";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Especialidades de Estética",
  title:
    "O Brasil é um dos maiores mercados de estética do mundo — mas isso não significa que os melhores profissionais sejam os mais encontrados.",
  paragraphs: [
    "Harmonização facial, estética corporal, tricologia, drenagem pós-operatória, depilação a laser e rejuvenescimento íntimo movimentam um mercado que cresce todos os anos. O desafio é que a concorrência cresce na mesma velocidade, tornando cada vez mais difícil se destacar apenas pela técnica.",
    "A Drastikos entende que a cliente pesquisa, compara e cria confiança antes mesmo do primeiro contato. Por isso, posicionamos o seu espaço para atrair clientes que valorizam resultado, segurança e profissionalismo — não apenas preço.",
  ],
};

const especialidades: Especialidade[] = [
  {
    id: "harmonizacao",
    menu: "Harmonização Facial",
    title: "Harmonização Facial",
    headline:
      "Nessa área, a imagem é o currículo. A cliente não contrata diploma — contrata resultado e confiança à primeira vista.",
    description:
      "Nessa área, a imagem é o currículo. A cliente não contrata diploma — contrata resultado e confiança à primeira vista. Brasil é o 2º país que mais faz procedimentos estéticos do mundo, e harmonização lidera essa demanda. A Drastikos posiciona seu portfólio para ser a primeira coisa que ela vê — e a que ela não ignora.",
    image: harmonizacaoAsset.url,
    alt: "Rosto feminino com linhas de harmonização facial",
    ctaMsg: "Olá! Faço harmonização facial e quero atrair pacientes premium.",
  },
  {
    id: "facial",
    menu: "Estética Facial",
    title: "Estética Facial",
    headline:
      "Cliente satisfeita com a própria pele não troca de profissional — vira retorno mensal e indicação garantida.",
    description:
      "Cliente satisfeita com a própria pele não troca de profissional — vira retorno mensal e indicação garantida. É o ativo mais valioso de qualquer clínica. A Drastikos constrói sua presença para que ela chegue já decidida a iniciar protocolo completo, não uma sessão avulsa.",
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
      "Maior ticket médio da área, cliente que já pesquisou e sabe o que quer.",
    description:
      "Maior ticket médio da área, cliente que já pesquisou e sabe o que quer. Ela não busca procedimento — busca resultado, e está comparando quem entrega de verdade. A Drastikos posiciona seu espaço com cases reais e autoridade técnica, convertendo pesquisa em agendamento.",
    image:
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1200&q=80",
    alt: "Tratamento de estética corporal em clínica",
    ctaMsg: "Olá! Tenho clínica de estética corporal e quero agenda previsível o ano todo.",
  },
  {
    id: "drenagem",
    menu: "Drenagem & Pós-op",
    title: "Drenagem Linfática & Massagem Modeladora",
    headline: "A maior taxa de recorrência da estética: aqui não existe cliente avulsa, existe protocolo com retorno garantido.",
    description:
      "A maior taxa de recorrência da estética: aqui não existe cliente avulsa, existe protocolo com retorno garantido. O caminho mais lucrativo é a parceria com cirurgiões plásticos. A Drastikos posiciona você para ser encontrada tanto pela paciente quanto pelo cirurgião que precisa de uma indicação de confiança.",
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
      "Protocolo de 8 a 12 sessões cria vínculo de meses — e quem faz, indica.",
    description:
      "Protocolo de 8 a 12 sessões cria vínculo de meses — e quem faz, indica. A cliente já decidiu fazer, só está escolhendo onde. A Drastikos posiciona seu nome com credibilidade e cases reais, para convencer antes mesmo da avaliação gratuita.",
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
      "Queda de cabelo é dor emocional, não só física — e quem descobre um profissional que resolve de verdade, não vai embora.",
    description:
      "Queda de cabelo é dor emocional, não só física — e quem descobre um profissional que resolve de verdade, não vai embora. O xampu da farmácia já falhou; ela quer conhecimento real. A Drastikos posiciona você como a referência técnica que ela procura quando decide parar de tentar sozinha.",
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
      "Esse público não pesquisa em voz alta — pesquisa em silêncio, lê tudo, só agenda quando sente segurança total.",
    description:
      "Esse público não pesquisa em voz alta — pesquisa em silêncio, lê tudo, só agenda quando sente segurança total. Mercado em forte crescimento, com poucos profissionais bem posicionados. A Drastikos constrói a comunicação certa — técnica, acolhedora, discreta — para ser a escolha de confiança dessa cliente.",

    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    alt: "Ambiente de clínica de estética íntima discreto e acolhedor",
    ctaMsg: "Olá! Atuo com estética íntima e quero atrair pacientes com discrição.",
  },
];

const EspecialidadesEstetica = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.warm} intro={intro} items={especialidades} />
);

export default EspecialidadesEstetica;
