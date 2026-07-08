import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Segmentos de Arquitetura",
  title:
    "A arquitetura brasileira tem milhares de escritórios — mas o cliente premium só encontra quem se posiciona como autoridade.",
  paragraphs: [],
};

const especialidades: Especialidade[] = [
  {
    id: "residencial",
    menu: "Residencial de Alto Padrão",
    title: "Arquitetura Residencial de Alto Padrão",
    headline:
      "O cliente de alto padrão não escolhe pelo preço. Escolhe por quem entrega experiência, exclusividade e assinatura autoral.",
    description:
      "O cliente de alto padrão não escolhe pelo preço. Escolhe por quem entrega experiência, exclusividade e assinatura autoral. A Drastikos posiciona seu escritório para aparecer no momento certo — quando ele decide contratar um projeto que reflete o padrão de vida que já conquistou.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Sala de estar de casa residencial de alto padrão",
    ctaMsg: "Olá! Atuo com arquitetura residencial de alto padrão e quero atrair clientes premium.",
  },
  {
    id: "interiores",
    menu: "Design de Interiores",
    title: "Design de Interiores",
    headline:
      "A cliente já viu inspiração no Pinterest. Ela contrata quem transforma o gosto dela em projeto autoral.",
    description:
      "A cliente já viu inspiração no Pinterest. Ela contrata quem transforma o gosto dela em projeto autoral. A Drastikos posiciona seu escritório como referência editorial — para que ela pare de rolar o feed e entre em contato com você.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    alt: "Ambiente de interiores assinado com decoração sofisticada",
    ctaMsg: "Olá! Atuo com design de interiores e quero atrair clientes que valorizam projeto autoral.",
  },
  {
    id: "corporativa",
    menu: "Arquitetura Corporativa",
    title: "Arquitetura Corporativa",
    headline:
      "Escritórios, clínicas e franquias contratam quem entende operação — não quem só desenha bonito.",
    description:
      "Escritórios, clínicas e franquias contratam quem entende operação — não quem só desenha bonito. A Drastikos leva o seu escritório até tomadores de decisão B2B que precisam de projeto funcional, cronograma real e ROI claro.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    alt: "Escritório corporativo moderno projetado por arquiteto",
    ctaMsg: "Olá! Atuo com arquitetura corporativa e quero fechar projetos B2B recorrentes.",
  },
  {
    id: "comercial",
    menu: "Comercial & Retail",
    title: "Arquitetura Comercial & Retail",
    headline:
      "Loja, restaurante, clínica estética — o ponto vende antes do produto. E o projeto certo multiplica ticket médio.",
    description:
      "Loja, restaurante, clínica estética — o ponto vende antes do produto. E o projeto certo multiplica ticket médio. A Drastikos posiciona você para empresários que já entenderam que arquitetura é investimento, não custo.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    alt: "Loja com projeto comercial assinado por arquiteto",
    ctaMsg: "Olá! Atuo com arquitetura comercial e retail e quero atrair empresários e franqueadores.",
  },
  {
    id: "reforma",
    menu: "Reforma & Retrofit",
    title: "Reforma & Retrofit Premium",
    headline:
      "A cliente já mora no imóvel dos sonhos. Só precisa de quem transforme o espaço sem transformar a rotina em obra.",
    description:
      "A cliente já mora no imóvel dos sonhos. Só precisa de quem transforme o espaço sem transformar a rotina em obra. A Drastikos posiciona seu escritório como o profissional que resolve reforma de padrão — do gerenciamento à entrega chave na mão.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    alt: "Reforma de apartamento de alto padrão em execução",
    ctaMsg: "Olá! Atuo com reforma e retrofit premium e quero atrair clientes de alto padrão.",
  },
  {
    id: "paisagismo",
    menu: "Paisagismo & Externo",
    title: "Paisagismo & Áreas Externas",
    headline:
      "Área gourmet, piscina, jardim assinado — o cliente já sabe que quer. Só falta encontrar quem entrega com autoria.",
    description:
      "Área gourmet, piscina, jardim assinado — o cliente já sabe que quer. Só falta encontrar quem entrega com autoria. A Drastikos coloca seu portfólio na frente de quem está pronto para investir em experiência ao ar livre.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    alt: "Área externa com paisagismo assinado e piscina",
    ctaMsg: "Olá! Atuo com paisagismo e áreas externas e quero atrair clientes de alto padrão.",
  },
  {
    id: "sustentavel",
    menu: "Sustentável & Bioclimática",
    title: "Arquitetura Sustentável & Bioclimática",
    headline:
      "O cliente consciente não quer greenwashing. Contrata quem prova, no projeto, o que promete no discurso.",
    description:
      "O cliente consciente não quer greenwashing. Contrata quem prova, no projeto, o que promete no discurso. A Drastikos posiciona sua expertise em conforto térmico, eficiência energética e materiais responsáveis para o público que valoriza — e paga por — esse diferencial.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    alt: "Casa sustentável com arquitetura bioclimática",
    ctaMsg: "Olá! Atuo com arquitetura sustentável e bioclimática e quero atrair clientes conscientes.",
  },
];

const EspecialidadesArquitetura = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.warm} intro={intro} items={especialidades} />
);

export default EspecialidadesArquitetura;
