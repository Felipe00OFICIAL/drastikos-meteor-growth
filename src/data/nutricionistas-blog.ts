import instagramImg from "@/assets/nutricionistas/blog/instagram-primeiros-pacientes.jpg";
import highTicketImg from "@/assets/nutricionistas/blog/high-ticket-programa.jpg";
import softwareImg from "@/assets/nutricionistas/blog/software-nutricao.jpg";

export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  image: string;
  content: BlogSection[];
}

export const nutricionistasPosts: BlogPost[] = [
  {
    slug: "como-conseguir-primeiros-pacientes-instagram-nutricao",
    title: "Como Conseguir os Primeiros Pacientes no Instagram (Nutrição)",
    h1: "Como Conseguir os Primeiros Pacientes no Instagram (Nutrição)",
    metaTitle: "Como Conseguir os Primeiros Pacientes no Instagram | Drastikos",
    metaDescription:
      "Estratégias práticas para nutricionistas iniciantes converterem seguidores em pacientes de forma ética e consistente.",
    summary:
      "Quatro pilares para transformar seguidores em pacientes reais — da bio de conversão à prova social ética dentro do CRN.",
    image: instagramImg,
    content: [
      { type: "p", text: "Para o nutricionista que está começando, o Instagram pode ser um dos canais mais eficazes de captação, desde que utilizado com estratégia. A seguir, apresentamos quatro pilares fundamentais para transformar seguidores em pacientes reais." },
      { type: "h2", text: "1. Bio de Alta Conversão" },
      { type: "p", text: "Uma biografia genérica dificilmente gera agendamentos. Comunicar claramente o nicho de atuação e o resultado que se ajuda a alcançar, junto de um caminho direto para o contato, é o que diferencia um perfil que converte de um que apenas informa." },
      { type: "h2", text: "2. Conteúdo Estruturado por Etapa do Funil" },
      { type: "p", text: "Conteúdos que quebram mitos comuns e mostram erros frequentes ajudam a atrair atenção de um público mais amplo. Já os bastidores do consultório e interações mais próximas com a audiência ajudam a aprofundar a confiança de quem já está mais próximo de agendar." },
      { type: "h2", text: "3. Prova Social Ética" },
      { type: "p", text: "Respeitando as normas do CRN, relatos de melhora em exames, disposição ou qualidade de vida são formas legítimas e eficazes de demonstrar resultados, sem recorrer a comparações estéticas proibidas." },
      { type: "h2", text: "4. Investimento em Anúncios Locais ou Segmentados" },
      { type: "p", text: "Não depender apenas do alcance orgânico é importante, especialmente no início. Um investimento modesto em anúncios segmentados por localização ou por nicho de atuação costuma acelerar consideravelmente o primeiro agendamento." },
      { type: "h2", text: "Do Perfil ao Primeiro Agendamento" },
      { type: "p", text: "O Instagram é apenas o início da jornada do paciente. A diferença entre um perfil que gera curiosidade e um que gera agendamentos está na qualidade da estratégia por trás de cada publicação. Enquanto o nutricionista cria conteúdo de valor, cabe à estratégia de marketing transformar esse conteúdo em um funil de conversão consistente." },
      { type: "p", text: "A Drastikos atua exatamente nesse ponto, ajudando nutricionistas a estruturar essa presença digital desde os primeiros passos da carreira." },
    ],
  },
  {
    slug: "programa-acompanhamento-high-ticket-nutricao",
    title: "Como Criar um Programa de Acompanhamento (High Ticket)",
    h1: "Como Criar um Programa de Acompanhamento (High Ticket)",
    metaTitle: "Como Criar um Programa de Acompanhamento High Ticket | Drastikos",
    metaDescription:
      "Aprenda a estruturar programas de acompanhamento nutricional de alto valor, com previsibilidade de faturamento e melhor adesão do paciente.",
    summary:
      "Da consulta avulsa ao programa estruturado — pilares para elevar ticket médio, adesão e previsibilidade financeira do consultório.",
    image: highTicketImg,
    content: [
      { type: "p", text: "Migrar da venda de consultas avulsas para programas de acompanhamento estruturados é um dos caminhos mais eficazes para aumentar o ticket médio e a adesão dos pacientes ao tratamento nutricional. A seguir, apresentamos os pilares dessa transição." },
      { type: "h2", text: "1. Uma Promessa Clara e Específica" },
      { type: "p", text: "Um programa genérico de \"nutrição\" tem menor apelo do que um programa com foco específico, como o manejo de uma condição metabólica ou um objetivo de performance bem definido. Quanto mais específico o posicionamento, maior tende a ser o valor percebido." },
      { type: "h2", text: "2. Proximidade e Suporte Contínuo" },
      { type: "p", text: "O diferencial de um programa de alto valor está no acompanhamento próximo — canal direto de comunicação, encontros periódicos de ajuste e disponibilidade para dúvidas ao longo do processo. Essa proximidade é o que justifica o investimento mais elevado." },
      { type: "h2", text: "3. Entregáveis Além do Plano Alimentar" },
      { type: "p", text: "Materiais complementares, como guias de suplementação, listas de compras ou conteúdo educativo em vídeo, aumentam a percepção de valor do programa e reforçam o compromisso com o resultado do paciente." },
      { type: "h2", text: "4. Processo de Seleção do Paciente" },
      { type: "p", text: "Uma etapa de avaliação inicial ajuda a identificar se o paciente tem o perfil e o comprometimento adequados para o programa, elevando as chances de sucesso e a satisfação de ambas as partes." },
      { type: "h2", text: "Da Consulta Avulsa à Previsibilidade de Faturamento" },
      { type: "p", text: "Programas de acompanhamento bem estruturados oferecem maior previsibilidade financeira e, geralmente, resultados clínicos mais consistentes, já que o suporte contínuo aumenta a adesão do paciente ao plano. Enquanto o nutricionista desenvolve a excelência técnica do programa, cabe à estratégia de marketing comunicar esse valor de forma clara." },
      { type: "p", text: "A Drastikos atua nesse ponto, ajudando nutricionistas a estruturar e posicionar seus programas de alto valor no mercado." },
    ],
  },
  {
    slug: "melhor-software-nutricao-dietbox-webdiet",
    title: "Melhor Software de Nutrição Custo-Benefício: Dietbox vs WebDiet",
    h1: "Melhor Software de Nutrição Custo-Benefício: Dietbox vs WebDiet",
    metaTitle: "Melhor Software de Nutrição: Dietbox vs WebDiet | Drastikos",
    metaDescription:
      "Compare as principais plataformas de gestão para consultórios de nutrição e escolha a que melhor se adapta ao seu estilo de trabalho.",
    summary:
      "Comparativo entre Dietbox e WebDiet — critérios de escolha, experiência do paciente e recursos que fazem diferença.",
    image: softwareImg,
    content: [
      { type: "p", text: "Escolher o software de gestão certo impacta diretamente a produtividade do nutricionista e a experiência do paciente ao longo do acompanhamento. A seguir, comparamos duas das principais opções disponíveis no mercado brasileiro." },
      { type: "h2", text: "1. WebDiet" },
      { type: "p", text: "Reconhecido pela interface visual e por um banco de dados de alimentos robusto, o WebDiet costuma ser indicado para nutricionistas que valorizam um aplicativo com design premium para o paciente e recursos de marketing integrados à plataforma." },
      { type: "h2", text: "2. Dietbox" },
      { type: "p", text: "Conhecido pela praticidade, o Dietbox oferece um fluxo intuitivo de agendamento e comunicação interna, sendo uma boa opção para quem busca uma curva de aprendizado rápida e suporte próximo ao cliente." },
      { type: "h2", text: "3. Critério de Escolha: A Experiência do Paciente" },
      { type: "p", text: "Independentemente da plataforma escolhida, é importante avaliar como o paciente vivenciará o aplicativo — a visualização do plano alimentar, o registro do diário alimentar e o acompanhamento de metas diárias são elementos centrais para a adesão ao tratamento." },
      { type: "h2", text: "4. Funcionalidades que Fazem Diferença" },
      { type: "p", text: "Cálculo automático de macronutrientes, notificações para manter o paciente engajado, banco de receitas personalizável e teleconsulta integrada são recursos que elevam a experiência tanto do profissional quanto do paciente." },
      { type: "h2", text: "Do Cadastro à Fidelização" },
      { type: "p", text: "Um bom software de gestão libera tempo do nutricionista para o que realmente importa: o cuidado com o paciente. Enquanto a tecnologia organiza o acompanhamento diário, cabe à estratégia de marketing garantir que a agenda continue sendo preenchida de forma consistente." },
      { type: "p", text: "A Drastikos atua nesse ponto, ajudando nutricionistas a integrar tecnologia e estratégia de captação para um consultório mais eficiente e lucrativo." },
    ],
  },
];

export const getNutricionistasPostBySlug = (slug: string) =>
  nutricionistasPosts.find((p) => p.slug === slug);
