import pacientesParticularesImg from "@/assets/medicos/blog/pacientes-particulares.jpg";
import autoridadeInstagramImg from "@/assets/medicos/blog/autoridade-instagram.jpg";
import prontuarioEletronicoImg from "@/assets/medicos/blog/prontuario-eletronico.jpg";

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

export const medicosPosts: BlogPost[] = [
  {
    slug: "como-atrair-pacientes-particulares-consultorio",
    title: "Como Atrair Pacientes Particulares para o Consultório",
    h1: "Como Atrair Pacientes Particulares para o Consultório",
    metaTitle: "Como Atrair Pacientes Particulares para o Consultório | Drastikos",
    metaDescription:
      "Estratégias éticas e eficazes para médicos atraírem pacientes particulares, reduzindo a dependência de convênios.",
    summary:
      "Quatro pilares para migrar da rotina de convênios ao consultório particular consolidado — com autoridade, previsibilidade e ética.",
    image: pacientesParticularesImg,
    content: [
      { type: "p", text: "Um dos principais desafios enfrentados por médicos consolidados é migrar de uma rotina dependente de convênios para um modelo de atendimento particular, com maior qualidade de tempo e remuneração mais justa. A seguir, apresentamos quatro pilares fundamentais dessa transição." },
      { type: "h2", text: "1. Posicionamento de Especialista" },
      { type: "p", text: "Comunicar-se para \"todo mundo\" dilui a percepção de autoridade. O médico que define claramente sua área de atuação e o problema específico que resolve é reconhecido com mais facilidade como referência dentro do seu nicho." },
      { type: "h2", text: "2. Presença Qualificada no Google" },
      { type: "p", text: "O paciente que busca \"especialista em [área] na minha cidade\" já tomou a decisão de agendar uma consulta. Estar bem posicionado nesse momento de busca ativa é determinante para captar esse público." },
      { type: "h2", text: "3. Autoridade Construída no Instagram" },
      { type: "p", text: "As redes sociais funcionam como o espaço onde o paciente valida o profissional antes da primeira consulta. Conteúdo didático e consistente cria confiança e familiaridade, reduzindo a barreira do primeiro agendamento." },
      { type: "h2", text: "4. Experiência do Paciente no Consultório" },
      { type: "p", text: "O marketing é responsável por trazer o paciente uma vez; um atendimento diferenciado e humanizado é o que garante que ele retorne e, principalmente, indique outros pacientes." },
      { type: "h2", text: "Do Consultório Dependente à Agenda Particular Consolidada" },
      { type: "p", text: "A diferença entre um consultório que depende exclusivamente de convênios e um com agenda particular consistente está, na maioria dos casos, na qualidade da estratégia de posicionamento adotada. Enquanto o médico se dedica à excelência clínica, cabe ao marketing construir a autoridade que sustenta essa transição." },
      { type: "p", text: "A Drastikos atua exatamente nesse ponto, desenvolvendo estratégias de posicionamento digital específicas para o universo médico, sempre em conformidade com as normas éticas do CFM e do CODAME." },
    ],
  },
  {
    slug: "como-ser-autoridade-instagram-tiktok-medico",
    title: "Como Ser Autoridade no Instagram e TikTok na Medicina",
    h1: "Como Ser Autoridade no Instagram e TikTok na Medicina",
    metaTitle: "Como Ser Autoridade Médica no Instagram e TikTok | Drastikos",
    metaDescription:
      "Aprenda a construir presença digital de autoridade nas redes sociais, respeitando as normas do CFM e CODAME.",
    summary:
      "Do perfil pessoal à autoridade que converte — os pilares para transformar redes sociais em fonte real de agendamentos.",
    image: autoridadeInstagramImg,
    content: [
      { type: "p", text: "Para que um médico seja respeitado nas redes sociais e converta seguidores em pacientes, é necessário mais do que presença constante — é preciso construir uma comunicação estratégica e consistente. A seguir, apresentamos os pilares dessa construção de autoridade." },
      { type: "h2", text: "1. Diferenciação por Nicho" },
      { type: "p", text: "Comunicar-se como \"mais um clínico geral\" dificulta a diferenciação. O médico que se posiciona como especialista em resolver um problema específico, para um público específico, tem muito mais chances de ser lembrado e procurado." },
      { type: "h2", text: "2. Conteúdo de Valor, Não Apenas Divulgação" },
      { type: "p", text: "Ensinar algo que o paciente possa compreender e aplicar no dia a dia é o que constrói autoridade genuína. Conteúdo puramente promocional tende a ser percebido como propaganda, reduzindo o engajamento e a confiança gerada." },
      { type: "h2", text: "3. Consistência e Humanização" },
      { type: "p", text: "As pessoas se conectam com o CRM, mas agendam consultas com o profissional que conhecem. Mostrar bastidores, valores e a rotina do consultório, sempre dentro dos limites éticos, aproxima o paciente do médico antes mesmo do primeiro contato." },
      { type: "h2", text: "Do Perfil Pessoal à Autoridade que Converte" },
      { type: "p", text: "O mercado está repleto de perfis médicos que entretêm, mas não geram agendamentos. A diferença está na estratégia por trás do conteúdo: educar de forma consistente, dentro do nicho certo, com uma narrativa que reforça a autoridade do profissional." },
      { type: "p", text: "A Drastikos atua exatamente nesse ponto, cuidando da narrativa, da estética e da estratégia de conteúdo para que a presença digital do médico se converta em pedidos reais de consulta." },
    ],
  },
  {
    slug: "software-gestao-clinica-prontuario-eletronico",
    title: "Software de Gestão de Clínica com Prontuário Eletrônico",
    h1: "Software de Gestão de Clínica com Prontuário Eletrônico",
    metaTitle: "Software de Gestão de Clínica com Prontuário Eletrônico | Drastikos",
    metaDescription:
      "Conheça os principais critérios e plataformas para escolher o melhor prontuário eletrônico para o seu consultório.",
    summary:
      "Critérios essenciais para escolher um PEP que garanta segurança jurídica, eficiência operacional e inteligência de marketing.",
    image: prontuarioEletronicoImg,
    content: [
      { type: "p", text: "A escolha do software de gestão vai muito além de organizar agendamentos — um Prontuário Eletrônico do Paciente (PEP) bem estruturado impacta diretamente a segurança jurídica, a eficiência operacional e até o marketing do consultório. A seguir, os critérios essenciais para essa escolha." },
      { type: "h2", text: "1. Certificação Digital" },
      { type: "p", text: "O suporte à assinatura digital com certificação ICP-Brasil garante validade jurídica plena aos documentos emitidos, evitando questionamentos futuros sobre a autenticidade de prontuários e receitas." },
      { type: "h2", text: "2. Segurança de Dados e Conformidade com a LGPD" },
      { type: "p", text: "Criptografia de ponta a ponta e armazenamento seguro em nuvem são requisitos indispensáveis para proteger informações sensíveis dos pacientes e manter o consultório em conformidade com a legislação." },
      { type: "h2", text: "3. Agenda Inteligente com Confirmação Automática" },
      { type: "p", text: "Sistemas que enviam confirmações automáticas via WhatsApp reduzem significativamente o índice de faltas, otimizando a ocupação da agenda e a previsibilidade de receita do consultório." },
      { type: "h2", text: "4. Integração com Dados de Marketing" },
      { type: "p", text: "Softwares que permitem extrair relatórios sobre a origem dos pacientes ajudam o consultório a entender quais canais de captação realmente geram agendamentos, permitindo decisões mais estratégicas." },
      { type: "h2", text: "Da Gestão Manual à Base de Dados Estratégica" },
      { type: "p", text: "Um software de gestão não serve apenas para registrar informações — ele se torna a base de dados que sustenta decisões estratégicas de crescimento. Enquanto o consultório opera com um sistema robusto, cabe à estratégia de marketing transformar esses dados em mais pacientes particulares." },
      { type: "p", text: "A Drastikos atua nesse ponto, integrando a inteligência de dados do consultório às campanhas de captação, garantindo decisões baseadas em resultados reais." },
    ],
  },
];

export const getMedicosPostBySlug = (slug: string) =>
  medicosPosts.find((p) => p.slug === slug);
