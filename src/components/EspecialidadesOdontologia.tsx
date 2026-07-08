import EspecialidadesShowcase, {
  especialidadesThemes,
  type Especialidade,
  type EspecialidadesIntro,
} from "@/components/especialidades/EspecialidadesShowcase";

import imgOrto from "@/assets/dentistas/alinhador-invisivel.png";
import imgImplante from "@/assets/dentistas/protocolos.jpg";
import imgEndo from "@/assets/dentistas/prescricao.jpg";
import imgPerio from "@/assets/dentistas/consulta.webp";
import imgEstetica from "@/assets/dentistas/sorriso-perfeito.png";
import imgOdontoped from "@/assets/dentistas/clinica.webp";
import imgProtese from "@/assets/dentistas/tecnologia.webp";

const intro: EspecialidadesIntro = {
  eyebrow: "7 Especialidades Odontológicas",
  title: "O maior número de especialistas do Brasil — e ainda assim, o paciente certo não encontra o seu consultório.",
  paragraphs: [
    "Aparelho fixo, alinhador, contenção, retentor — o tratamento ortodôntico dura em média dois anos. É o tipo de serviço que fideliza o paciente, gera indicação natural e tem o maior LTV da odontologia. O problema é que a Ortodontia também é a especialidade com mais profissionais registrados no Brasil, e se destacar nesse mar de opções exige muito mais do que um bom bracket.",
    "A Drastikos entende que o dentista não precisa de mais volume — precisa dos pacientes certos: adultos que querem alinhador, casos multidisciplinares com bom honorário e famílias que colocam os filhos e depois ficam para se tratar também. Nós posicionamos o seu consultório para atrair exatamente esse perfil.",
  ],
};

const especialidades: Especialidade[] = [
  {
    id: "ortodontia",
    menu: "Ortodontia",
    title: "Ortodontia",
    headline:
      "A especialidade com maior LTV da odontologia — e a mais lotada de concorrentes.",
    description:
      "A especialidade com maior LTV da odontologia — e a mais lotada de concorrentes. Ter um bom bracket não te diferencia mais. Ter o paciente certo, sim: adulto que quer alinhador, caso multi com bom honorário, família que fideliza. É isso que a Drastikos traz até você.",
    image: imgOrto,
    alt: "Ortodontia",
    ctaMsg: "Olá! Sou ortodontista e quero atrair os pacientes certos.",
  },
  {
    id: "implantodontia",
    menu: "Implantodontia",
    title: "Implantodontia",
    headline:
      "Protocolo de implante é o ticket mais alto da sua agenda — e o que mais some para o concorrente com melhor marketing.",
    description:
      "Protocolo de implante é o ticket mais alto da sua agenda — e o que mais some para o concorrente com melhor marketing. Não é sobre fazer mais implantes. É sobre ser encontrado antes que o paciente pesquise \"dentista implante perto de mim\" e caia na página de outro.",
    image: imgImplante,
    alt: "Implantodontia",
    ctaMsg: "Olá! Sou implantodontista e quero atrair pacientes de alto valor.",
  },
  {
    id: "endodontia",
    menu: "Endodontia",
    title: "Endodontia",
    headline: "Ninguém pesquisa canal com calma. Quem aparece primeiro na dor, fecha a consulta.",
    description:
      "Ninguém pesquisa canal com calma. Quem aparece primeiro na dor, fecha a consulta. Quem não aparece, perde o paciente para sempre. A Drastikos posiciona seu consultório nos dois momentos que importam: a urgência de madrugada e a referência técnica para o caso que os outros desistiram.",
    image: imgEndo,
    alt: "Endodontia",
    ctaMsg: "Olá! Sou endodontista e quero ser encontrado no momento da urgência.",
  },
  {
    id: "periodontia",
    menu: "Periodontia",
    title: "Periodontia",
    headline: "Paciente com periodontite não sabe que tem periodontite. Ele acha que é \"sensibilidade\" e adia.",
    description:
      "Paciente com periodontite não sabe que tem periodontite. Ele acha que é \"sensibilidade\" e adia. Enquanto isso, o quadro piora — e o caso que seria simples vira cirúrgico. Nós criamos a comunicação que faz esse paciente reconhecer a dor antes que ela se torne urgência.",
    image: imgPerio,
    alt: "Periodontia",
    ctaMsg: "Olá! Sou periodontista e quero atrair pacientes diretos.",
  },
  {
    id: "estetica",
    menu: "Dentística & Estética",
    title: "Dentística & Estética",
    headline: "Faceta e clareamento não vendem tratamento. Vendem autoestima, casamento, entrevista de emprego, foto de formatura.",
    description:
      "Faceta e clareamento não vendem tratamento. Vendem autoestima, casamento, entrevista de emprego, foto de formatura. Quem entende isso vende R$ 15 mil sem esforço. Quem trata como \"procedimento\" compete por preço. A Drastikos posiciona sua estética pelo desejo, não pela tabela.",
    image: imgEstetica,
    alt: "Dentística e Estética",
    ctaMsg: "Olá! Atuo com estética dental e quero atrair pacientes de alto ticket.",
  },
  {
    id: "odontopediatria",
    menu: "Odontopediatria",
    title: "Odontopediatria",
    headline: "A criança que você atende hoje é o paciente que vai te indicar a família inteira por 20 anos.",
    description:
      "A criança que você atende hoje é o paciente que vai te indicar a família inteira por 20 anos. Mas se o primeiro consultório dela for o de outro dentista, você perdeu não um paciente — perdeu uma geração. Fidelização começa na primeira infância, não na propaganda.",
    image: imgOdontoped,
    alt: "Odontopediatria",
    ctaMsg: "Olá! Sou odontopediatra e quero atrair famílias para o consultório.",
  },
  {
    id: "protese",
    menu: "Prótese Dentária",
    title: "Prótese Dentária",
    headline:
      "Reabilitação total é o caso que muda o faturamento do mês — e o que mais fica \"pensando\" antes de fechar.",
    description:
      "Reabilitação total é o caso que muda o faturamento do mês — e o que mais fica \"pensando\" antes de fechar. Esse paciente não precisa de mais informação técnica, precisa de confiança. A Drastikos constrói a autoridade que faz ele decidir com você, e não pesquisar mais três orçamentos.",
    image: imgProtese,
    alt: "Prótese Dentária",
    ctaMsg: "Olá! Sou protesista e quero atrair pacientes de reabilitação oral.",
  },

];

const EspecialidadesOdontologia = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesOdontologia;
