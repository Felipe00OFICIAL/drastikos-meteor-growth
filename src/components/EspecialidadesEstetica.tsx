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
    headline: "A cliente que acabou de operar busca drenagem antes mesmo de receber a alta do cirurgião.",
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

const EspecialidadesEstetica = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.warm} intro={intro} items={especialidades} />
);

export default EspecialidadesEstetica;
