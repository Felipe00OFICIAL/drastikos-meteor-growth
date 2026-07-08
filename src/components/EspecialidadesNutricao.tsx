import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Especialidades de Nutrição",
  title:
    "A nutrição brasileira tem milhares de profissionais — mas o paciente certo só encontra quem se posiciona como especialista.",
  paragraphs: [
    "Nutrição esportiva, clínica, estética, materno-infantil, comportamental, hospitalar e geriátrica movimentam um mercado em expansão. O problema é que a maioria dos nutricionistas continua sendo encontrada apenas por indicação — enquanto o paciente já pesquisa, compara e decide no digital.",
    "A Drastikos entende que o paciente da nutrição contrata transformação, não consulta avulsa. Posicionamos o seu consultório para atrair quem busca acompanhamento sério, valoriza ciência e está disposto a investir em quem realmente domina a sua especialidade.",
  ],
};

const especialidades: Especialidade[] = [
  {
    id: "esportiva",
    menu: "Nutrição Esportiva",
    title: "Nutrição Esportiva",
    headline: "Menos de 5% dos nutricionistas atuam nessa área — a demanda é grande, a concorrência especializada é pequena.",
    description:
      "Menos de 5% dos nutricionistas atuam nessa área — a demanda é grande, a concorrência especializada é pequena. O atleta sabe a diferença entre dieta genérica e protocolo de performance. A Drastikos posiciona seu consultório para esse público antes que ele feche com o concorrente errado.",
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
      "Diabetes, colesterol alto, obesidade — o paciente que deveria ter sido encaminhado antes da medicação raramente é.",
    description:
      "Diabetes, colesterol alto, obesidade — o paciente que deveria ter sido encaminhado antes da medicação raramente é. Ele chega sozinho, buscando solução definitiva, não mais uma dieta de três semanas. A Drastikos posiciona você no momento em que ele decide mudar de verdade.",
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
      "Celulite, queda de cabelo, composição corporal — a paciente já sabe que a nutrição resolve, e está disposta a pagar por resultado visível.",
    description:
      "Celulite, queda de cabelo, composição corporal — a paciente já sabe que a nutrição resolve, e está disposta a pagar por resultado visível. A Drastikos constrói a presença que faz essa paciente exigente escolher você antes de qualquer outra.",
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
      "A decisão começa no grupo de gestantes, no Instagram, antes da consulta.",
    description:
      "A decisão começa no grupo de gestantes, no Instagram, antes da consulta. Quem ganha a confiança da mãe nesse momento, não perde mais. A Drastikos posiciona seu consultório como a referência que ela encontra primeiro — com ciência, sem terrorismo nutricional.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
    alt: "Gestante e família em consulta nutricional",
    ctaMsg: "Olá! Atuo com nutrição materno-infantil e quero ser a referência da região.",
  },
  {
    id: "comportamental",
    menu: "Comportamento Alimentar",
    title: "Comportamento Alimentar",
    headline: "Ele não falhou nas dietas por falta de força de vontade — falhou porque ninguém tratou o comportamento por trás da comida.",
    description:
      "Ele não falhou nas dietas por falta de força de vontade — falhou porque ninguém tratou o comportamento por trás da comida. É o paciente mais engajado e mais fiel da nutrição. A Drastikos posiciona você no momento exato em que ele para de buscar \"a dieta certa\".",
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
      "Uma das formações mais técnicas da profissão — e uma das mais difíceis de encontrar fora do hospital.",
    description:
      "Uma das formações mais técnicas da profissão — e uma das mais difíceis de encontrar fora do hospital. Paciente oncológico, renal, pré-bariátrico não precisa de dieta genérica. A Drastikos leva seu conhecimento clínico até quem mais precisa dele.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    alt: "Profissional de saúde com prontuário hospitalar",
    ctaMsg: "Olá! Atuo com nutrição hospitalar e clínica especializada e quero ser encontrado.",
  },
  {
    id: "geriatrica",
    menu: "Nutrição Geriátrica",
    title: "Nutrição Geriátrica",
    headline: "Quem pesquisa primeiro não é o idoso — é o filho preocupado.",
    description:
      "Quem pesquisa primeiro não é o idoso — é o filho preocupado. Sarcopenia e desnutrição oculta custam autonomia que não volta fácil. A Drastikos posiciona seu consultório para ser encontrado por essas famílias, com cuidado e competência visíveis.",

    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
    alt: "Idoso recebendo orientação nutricional com a família",
    ctaMsg: "Olá! Atuo com nutrição geriátrica e quero atender mais famílias.",
  },
];

const EspecialidadesNutricao = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.warm} intro={intro} items={especialidades} />
);

export default EspecialidadesNutricao;
