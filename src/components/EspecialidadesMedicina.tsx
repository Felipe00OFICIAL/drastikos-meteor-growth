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
    headline: 'O seu paciente pesquisa "cardiologista perto de mim" antes de ligar para o seu consultório.',
    description:
      "HAS, FA, insuficiência cardíaca, check-up pré-operatório — a agenda do cardiologista nunca falta demanda. O problema não é a falta de pacientes: é que a maioria deles vem pelo convênio, com tabela tabelada, consulta cronometrada e repasse que não cobre o custo real do atendimento. A Drastikos entende que o cardiologista quer crescer no particular, sem depender do TUSS e das glosas que chegam no fim do mês. Nós posicionamos o seu consultório para atrair pacientes que valorizam o tempo do especialista — e que chegam já sabendo que o atendimento diferenciado tem um preço justo.",
    image: imgCardio,
    alt: "Cardiologia",
    ctaMsg: "Olá! Sou cardiologista e quero atrair mais pacientes particulares.",
  },
  {
    id: "pediatria",
    menu: "Pediatria",
    title: "Pediatria",
    headline: "Os pais buscam pediatra no Google antes mesmo do bebê nascer. O seu nome aparece?",
    description:
      "A primeira consulta do recém-nascido, o acompanhamento do calendário vacinal, a febre que assusta a mãe de madrugada — a relação entre a família e o pediatra começa antes do nascimento e dura anos. Quem ganha essa confiança no início não perde mais. O desafio é que hoje essa confiança começa no Google, no Instagram e nas indicações de grupos de mães no WhatsApp. A Drastikos posiciona o seu consultório exatamente nesses canais — para que quando a gestante pesquisar “pediatra para recém-nascido em [cidade]”, o seu nome apareça como a resposta mais confiável da região.",
    image: imgPediatria,
    alt: "Pediatria",
    ctaMsg: "Olá! Sou pediatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "psiquiatria",
    menu: "Psiquiatria",
    title: "Psiquiatria",
    headline: "A fila de espera do CAPS tem meses. O seu consultório pode ser a alternativa que o paciente procura hoje.",
    description:
      "Ansiedade, depressão, TDAH, burnout — a demanda por psiquiatria nunca foi tão alta no Brasil. A Psiquiatria foi a especialidade com maior crescimento proporcional dos últimos 5 anos, e ainda assim faltam profissionais. O paciente que precisa de atendimento não consegue pelo SUS e não sabe onde encontrar um particular de confiança. A Drastikos entende a delicadeza de comunicar saúde mental com respeito e sem sensacionalismo. Construímos a presença digital do seu consultório de forma ética e acolhedora — para que o paciente que está pronto para pedir ajuda chegue até você com segurança e sem estigma.",
    image: imgPsiquiatria,
    alt: "Psiquiatria",
    ctaMsg: "Olá! Sou psiquiatra e quero atrair mais pacientes particulares.",
  },
  {
    id: "ortopedia",
    menu: "Ortopedia",
    title: "Ortopedia & Traumatologia",
    headline: "Joelho, coluna, ombro — o paciente pesquisa o problema antes de pesquisar o médico.",
    description:
      "Artroscopia, prótese de quadril, lesão do LCA, hérnia de disco — o paciente ortopédico já chega na consulta com diagnóstico pesquisado no Google e vídeo do YouTube assistido. O que ele ainda não sabe é qual médico confiar para operar ou tratar. A Drastikos posiciona o ortopedista como a autoridade que o paciente vai encontrar nessa pesquisa — antes de escolher o concorrente. Construímos uma presença digital que combina credibilidade técnica com linguagem acessível, para que o paciente que precisa de uma artroscopia ou de um tratamento conservador do joelho chegue até o seu consultório já convicto da escolha.",
    image: imgOrtopedia,
    alt: "Ortopedia e Traumatologia",
    ctaMsg: "Olá! Sou ortopedista e quero atrair mais pacientes particulares.",
  },
  {
    id: "gineco",
    menu: "Ginecologia",
    title: "Ginecologia & Obstetrícia",
    headline: "A relação da paciente com a ginecologista dura décadas. O primeiro contato começa no digital.",
    description:
      "Consulta de rotina, preventivo, pré-natal, acompanhamento da menopausa — a ginecologista é a médica que a paciente não troca sem motivo sério. Quando essa relação de confiança é construída, ela dura por 20, 30 anos. O desafio é conquistar as novas pacientes antes que elas se fidelizem com outra profissional. A Drastikos entende que ginecologia e obstetrícia exigem uma comunicação ao mesmo tempo técnica e acolhedora — sem parecer distante demais nem informal demais. Posicionamos o seu consultório para atrair pacientes que buscam uma relação de cuidado contínuo, não apenas uma consulta avulsa de convênio.",
    image: imgGineco,
    alt: "Ginecologia e Obstetrícia",
    ctaMsg: "Olá! Sou ginecologista/obstetra e quero atrair mais pacientes particulares.",
  },
  {
    id: "clinica",
    menu: "Clínica Médica",
    title: "Clínica Médica",
    headline: "O clínico é a porta de entrada. Quem controla essa porta, controla o fluxo de pacientes.",
    description:
      "O clínico geral é o médico que o paciente procura primeiro — quando a queixa ainda não tem diagnóstico, quando os exames voltaram alterados e ninguém explicou nada, quando o paciente crônico precisa de alguém que enxergue o todo, não apenas o órgão. É a especialidade mais procurada do Brasil, com quase 49 mil especialistas. E ainda assim, o paciente sente falta de um bom clínico de referência. A Drastikos posiciona o seu consultório como essa referência — para que o paciente que está sem diagnóstico, sem direcionamento ou simplesmente precisando de uma avaliação completa chegue até você com confiança.",
    image: imgClinica,
    alt: "Clínica Médica",
    ctaMsg: "Olá! Sou clínico geral e quero atrair mais pacientes particulares.",
  },
  {
    id: "cirurgia",
    menu: "Cirurgia Geral",
    title: "Cirurgia Geral",
    headline: "O paciente que vai operar pesquisa o cirurgião antes de assinar o consentimento.",
    description:
      "Colecistectomia laparoscópica, herniorrafia, apendicectomia — procedimentos rotineiros para o cirurgião, mas decisões enormes para o paciente. Antes de concordar em ser operado, ele pesquisa o nome do médico, lê avaliações, olha o currículo e busca qualquer sinal de confiança que confirme que está fazendo a escolha certa. A Drastikos constrói essa presença digital para o cirurgião — com autoridade, histórico clínico bem comunicado e reputação online consolidada. Para que quando o paciente precisar de uma cirurgia, o seu nome seja a resposta que ele encontra — e a que ele escolhe.",
    image: imgCirurgia,
    alt: "Cirurgia Geral",
    ctaMsg: "Olá! Sou cirurgião(ã) geral e quero atrair mais pacientes particulares.",
  },
];

const EspecialidadesMedicina = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesMedicina;
