import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";

import imgCardio from "@/assets/medicos/consultorio.webp";
import imgPediatria from "@/assets/medicos/fidelizacao-pacientes.jpg";
import imgPsiquiatria from "@/assets/medicos/burnout-medico.jpg";
import imgOrtopedia from "@/assets/medicos/cirurgia.webp";
import imgGineco from "@/assets/medicos/pacientes-particulares.jpg";
import imgClinica from "@/assets/medicos/jaleco.webp";
import imgCirurgia from "@/assets/medicos/cirurgia.png";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Especialidades Médicas",
  title: 'O seu paciente pesquisa "cardiologista perto de mim" antes de ligar para o seu consultório.',
  paragraphs: [
    "HAS, FA, insuficiência cardíaca, check-up pré-operatório — a agenda do cardiologista nunca falta demanda. O problema não é a falta de pacientes: é que a maioria deles vem pelo convênio, com tabela tabelada, consulta cronometrada e repasse que não cobre o custo real do atendimento.",
    "A Drastikos entende que o médico quer crescer no particular, sem depender do TUSS e das glosas que chegam no fim do mês. Nós posicionamos o seu consultório para atrair pacientes que valorizam o tempo do especialista — e que chegam já sabendo que o atendimento diferenciado tem um preço justo.",
  ],
};

const especialidades: Especialidade[] = [
  {
    id: "cardiologia",
    menu: "Cardiologia",
    title: "Cardiologia",
    headline: "HAS, FA, insuficiência cardíaca — a demanda nunca falta. O que falta é o paciente certo.",
    description:
      "HAS, FA, insuficiência cardíaca — a demanda nunca falta. O que falta é o paciente certo: aquele que quer tempo de consulta, não tabela de convênio. A Drastikos posiciona seu consultório para atrair quem valoriza isso e já chega disposto a pagar por atendimento diferenciado.",
    image: imgCardio,
    alt: "Cardiologia",
    ctaMsg: "Olá! Sou cardiologista e quero atrair mais pacientes particulares.",
  },
  {
    id: "pediatria",
    menu: "Pediatria",
    title: "Pediatria",
    headline: "A confiança da família começa antes do parto — no Google, no Instagram, no grupo de mães.",
    description:
      "A confiança da família começa antes do parto — no Google, no Instagram, no grupo de mães. Quem ganha essa confiança primeiro, não perde mais por anos. A Drastikos posiciona seu nome exatamente onde a gestante pesquisa \"pediatra para recém-nascido\".",
    image: imgPediatria,
    alt: "Pediatria",
    ctaMsg: "Olá! Sou pediatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "psiquiatria",
    menu: "Psiquiatria",
    title: "Psiquiatria",
    headline: "A fila do CAPS tem meses. O paciente pronto para buscar ajuda particular não sabe onde procurar com segurança.",
    description:
      "A fila do CAPS tem meses. O paciente pronto para buscar ajuda particular não sabe onde procurar com segurança. A Drastikos comunica saúde mental com ética e acolhimento — dentro das normas do CFM — para que esse paciente chegue até você sem estigma.",
    image: imgPsiquiatria,
    alt: "Psiquiatria",
    ctaMsg: "Olá! Sou psiquiatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "ortopedia",
    menu: "Ortopedia",
    title: "Ortopedia & Traumatologia",
    headline: "O paciente já pesquisou o diagnóstico no Google antes de marcar consulta.",
    description:
      "O paciente já pesquisou o diagnóstico no Google antes de marcar consulta. O que falta é decidir em quem confiar para tratar. A Drastikos constrói a autoridade técnica que faz esse paciente escolher você antes do concorrente.",
    image: imgOrtopedia,
    alt: "Ortopedia e Traumatologia",
    ctaMsg: "Olá! Sou ortopedista e quero atrair mais pacientes particulares.",
  },
  {
    id: "gineco",
    menu: "Ginecologia",
    title: "Ginecologia & Obstetrícia",
    headline: "Essa é a médica que a paciente não troca sem motivo sério — o vínculo dura décadas.",
    description:
      "Essa é a médica que a paciente não troca sem motivo sério — o vínculo dura décadas. Mas antes da fidelização vem a primeira escolha, e ela acontece no digital. A Drastikos posiciona seu consultório para conquistar essa paciente antes que outra profissional o faça.",
    image: imgGineco,
    alt: "Ginecologia e Obstetrícia",
    ctaMsg: "Olá! Sou ginecologista/obstetra e quero atrair mais pacientes particulares.",
  },
  {
    id: "clinica",
    menu: "Clínica Médica",
    title: "Clínica Médica",
    headline: "É a porta de entrada do paciente sem diagnóstico, sem direcionamento, sem alguém que veja o todo.",
    description:
      "É a porta de entrada do paciente sem diagnóstico, sem direcionamento, sem alguém que veja o todo. Apesar de ser a especialidade mais numerosa do Brasil, falta clínico de referência. A Drastikos posiciona você como essa referência.",
    image: imgClinica,
    alt: "Clínica Médica",
    ctaMsg: "Olá! Sou clínico geral e quero atrair mais pacientes particulares.",
  },
  {
    id: "cirurgia",
    menu: "Cirurgia Geral",
    title: "Cirurgia Geral",
    headline: "Antes de assinar o consentimento, o paciente pesquisa o nome do cirurgião.",
    description:
      "Antes de assinar o consentimento, o paciente pesquisa o nome do cirurgião, lê avaliações, busca sinais de confiança. A Drastikos constrói essa reputação online — para que na hora da decisão, seu nome seja a resposta que ele encontra e escolhe.",

    image: imgCirurgia,
    alt: "Cirurgia Geral",
    ctaMsg: "Olá! Sou cirurgião(ã) geral e quero atrair mais pacientes particulares.",
  },
];

const EspecialidadesMedicina = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesMedicina;
