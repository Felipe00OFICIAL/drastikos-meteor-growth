import bairroNovoImg from "@/assets/estetica/blog/bairro-novo.jpg";
import highTicketImg from "@/assets/estetica/blog/emagrecimento-high-ticket.jpg";
import whatsappImg from "@/assets/estetica/blog/whatsapp-automacao.jpg";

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

export const esteticaPosts: BlogPost[] = [
  {
    slug: "como-atrair-clientes-clinica-estetica-bairro-novo",
    title: "Como Atrair Clientes para Clínica de Estética em Bairro Novo",
    h1: "Como Atrair Clientes para Clínica de Estética em Bairro Novo",
    metaTitle: "Como Atrair Clientes para Clínica de Estética em Bairro Novo | Drastikos",
    metaDescription:
      "Estratégias de SEO local, parcerias e tráfego pago para lotar a agenda da sua clínica de estética recém-inaugurada.",
    summary:
      "Quatro estratégias para transformar vizinhança em agenda cheia — do Google Meu Negócio às parcerias locais e tráfego pago geolocalizado.",
    image: bairroNovoImg,
    content: [
      { type: "p", text: "Inaugurar uma clínica de estética em um bairro novo é, ao mesmo tempo, uma oportunidade e um desafio. A oportunidade está na ausência de concorrência consolidada; o desafio está em construir reconhecimento e confiança do zero. A seguir, apresentamos quatro estratégias fundamentais para transformar vizinhança em agenda cheia." },
      { type: "h2", text: "1. Google Meu Negócio Impecável" },
      { type: "p", text: "Em bairros novos, é comum que os moradores pesquisem \"estética perto de mim\". Cadastrar a clínica imediatamente, com fotos reais da fachada e do interior, além de reunir avaliações dos primeiros clientes, é essencial. Aparecer entre os primeiros resultados do mapa costuma ser o principal canal de vendas nessa fase inicial." },
      { type: "h2", text: "2. Parcerias com o Ecossistema Local" },
      { type: "p", text: "Bairros novos costumam ter comércios que também estão começando sua trajetória. Estabelecer parcerias com salões de beleza, academias e cafeterias da região, oferecendo benefícios exclusivos e recíprocos, cria uma rede de indicação orgânica e de confiança mútua." },
      { type: "h2", text: "3. Tráfego Pago com Segmentação Geográfica" },
      { type: "p", text: "Anunciar com raio restrito — entre 2 e 5 km da clínica — nas redes sociais é uma forma eficiente de gerar reconhecimento imediato junto à comunidade local, com investimento proporcionalmente menor do que campanhas amplas." },
      { type: "h2", text: "4. Presença em Grupos de Moradores" },
      { type: "p", text: "A maioria dos bairros possui grupos de WhatsApp ou Facebook de vizinhança. A participação deve ser sempre baseada em conteúdo de valor — como dicas de cuidados com a pele adequadas ao clima local — evitando abordagens comerciais diretas, que tendem a gerar rejeição." },
      { type: "h2", text: "Da Vizinhança à Referência Regional" },
      { type: "p", text: "Dominar um bairro novo é uma das formas mais inteligentes de crescer com baixo custo de aquisição de clientes. Enquanto a clínica entrega resultados estéticos consistentes e constrói relacionamento com os moradores, cabe à estratégia de marketing consolidar essa presença como a referência oficial de beleza da região." },
      { type: "p", text: "É nesse ponto que a Drastikos atua, desenvolvendo estratégias de posicionamento local que aceleram esse reconhecimento de forma ética e sustentável." },
    ],
  },
  {
    slug: "protocolos-emagrecimento-alto-valor-high-ticket",
    title: "Como Vender Protocolos de Emagrecimento de Alto Valor (High Ticket)",
    h1: "Como Vender Protocolos de Emagrecimento de Alto Valor (High Ticket)",
    metaTitle: "Como Vender Protocolos de Emagrecimento High Ticket | Drastikos",
    metaDescription:
      "Aprenda a estruturar e vender protocolos de emagrecimento de alto valor, com previsibilidade de faturamento e clientes fiéis.",
    summary:
      "Os pilares para migrar da sessão avulsa ao protocolo de alto valor — com previsibilidade de faturamento e clientes fiéis.",
    image: highTicketImg,
    content: [
      { type: "p", text: "Um dos maiores desafios de clínicas de estética consolidadas é migrar da venda de sessões avulsas — de baixa previsibilidade — para protocolos estruturados de alto valor, capazes de gerar faturamento recorrente e maior fidelização. A seguir, apresentamos os pilares dessa transição." },
      { type: "h2", text: "1. A Promessa de Transformação Total" },
      { type: "p", text: "A venda deixa de ser por sessão e passa a ser por resultado. Um protocolo bem estruturado — como um programa de 90 dias com meta clara de emagrecimento ou redução de medidas — comunica ao cliente que ele está adquirindo um destino, não apenas uma etapa isolada do caminho." },
      { type: "h2", text: "2. Multimodalidade como Diferencial" },
      { type: "p", text: "Protocolos de alto valor costumam combinar diferentes frentes de atuação — orientação nutricional, tecnologia estética e acompanhamento contínuo. Quanto mais completa e integrada for a proposta, maior a percepção de valor por parte do cliente." },
      { type: "h2", text: "3. Acompanhamento Diferenciado" },
      { type: "p", text: "O suporte contínuo — reuniões periódicas de ajuste, canal direto de comunicação e atenção personalizada — é o que justifica o investimento mais elevado. O cliente de alto ticket busca, além do resultado, uma experiência de cuidado próxima e constante." },
      { type: "h2", text: "4. Diagnóstico como Etapa de Qualificação" },
      { type: "p", text: "Uma sessão de avaliação inicial, paga e posteriormente revertida em desconto no fechamento, ajuda a identificar clientes com real perfil e comprometimento para o protocolo, elevando a taxa de sucesso e a satisfação de ambas as partes." },
      { type: "h2", text: "Da Sessão Avulsa à Previsibilidade de Faturamento" },
      { type: "p", text: "Vender protocolos de alto valor é o caminho para trabalhar com mais qualidade e menos volume, atendendo clientes que reconhecem e valorizam o trabalho entregue. Enquanto a clínica desenvolve a excelência técnica de seus protocolos, cabe à estratégia de marketing construir a narrativa de autoridade que sustenta esse posicionamento." },
      { type: "p", text: "A Drastikos atua exatamente nesse ponto, ajudando clínicas a estruturar e comunicar seus protocolos de forma que o valor cobrado nunca seja questionado." },
    ],
  },
  {
    slug: "automacao-vendas-whatsapp-clinica-estetica",
    title: "Automação de Vendas no WhatsApp para Clínicas de Estética",
    h1: "Automação de Vendas no WhatsApp para Clínicas de Estética",
    metaTitle: "Automação de Vendas no WhatsApp para Clínicas de Estética | Drastikos",
    metaDescription:
      "Descubra como automatizar o atendimento e as vendas no WhatsApp da sua clínica, aumentando conversão e agilidade no agendamento.",
    summary:
      "Do primeiro contato ao agendamento confirmado — os níveis de automação que uma clínica pode adotar de forma progressiva no WhatsApp.",
    image: whatsappImg,
    content: [
      { type: "p", text: "O WhatsApp se consolidou como o principal canal de comunicação entre clínicas de estética e seus clientes. No entanto, depender exclusivamente de atendimento manual limita a capacidade de resposta e pode significar a perda de agendamentos por demora. A seguir, apresentamos os níveis de automação que uma clínica pode adotar de forma progressiva." },
      { type: "h2", text: "1. Respostas Rápidas e Saudação" },
      { type: "p", text: "O primeiro passo é configurar mensagens de saudação automáticas que já direcionam a conversa, identificando o interesse do cliente. O uso de atalhos de resposta rápida para dúvidas frequentes — como valores, protocolos e preparo pré-procedimento — agiliza consideravelmente o atendimento inicial." },
      { type: "h2", text: "2. Chatbots de Triagem" },
      { type: "p", text: "Quando o cliente chega até a clínica por meio de um anúncio, um fluxo automatizado de perguntas pode qualificar esse contato antes mesmo da intervenção humana, identificando se já é cliente, qual procedimento deseja e qual unidade prefere." },
      { type: "h2", text: "3. Integração com Agenda e CRM" },
      { type: "p", text: "O estágio mais avançado de automação permite que o próprio sistema consulte a disponibilidade em tempo real, ofereça horários e finalize o agendamento, incluindo o envio do link de pagamento da taxa de avaliação, sem qualquer intervenção manual." },
      { type: "h2", text: "Do Primeiro Contato ao Agendamento Confirmado" },
      { type: "p", text: "Automatizar o atendimento no WhatsApp permite que a clínica continue captando e organizando leads mesmo fora do horário comercial, sem perder oportunidades por falta de resposta imediata. Enquanto a tecnologia cuida da qualificação inicial, cabe à estratégia de marketing garantir o volume de novos contatos que alimentam esse fluxo." },
      { type: "p", text: "A Drastikos atua nesse ponto, unindo automação e estratégia de aquisição para que a clínica opere com eficiência em todas as etapas do relacionamento com o cliente." },
    ],
  },
];

export const getEsteticaPostBySlug = (slug: string) =>
  esteticaPosts.find((p) => p.slug === slug);
