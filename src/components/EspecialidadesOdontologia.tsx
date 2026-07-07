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
      "O maior número de especialistas do Brasil — e ainda assim, o paciente certo não encontra o seu consultório.",
    description:
      "Aparelho fixo, alinhador, contenção, retentor — o tratamento ortodôntico dura em média dois anos. É o tipo de serviço que fideliza o paciente, gera indicação natural e tem o maior LTV da odontologia. O problema é que a Ortodontia também é a especialidade com mais profissionais registrados no Brasil, e se destacar nesse mar de opções exige muito mais do que um bom bracket. A Drastikos entende que o ortodontista não precisa de mais volume — precisa dos pacientes certos: adultos que querem alinhador, casos multidisciplinares com bom honorário e famílias que colocam os filhos e depois ficam para se tratar também. Nós posicionamos o seu consultório para atrair exatamente esse perfil.",
    image: imgOrto,
    alt: "Ortodontia",
    ctaMsg: "Olá! Sou ortodontista e quero atrair os pacientes certos.",
  },
  {
    id: "implantodontia",
    menu: "Implantodontia",
    title: "Implantodontia",
    headline:
      "Implante é a decisão de maior valor na odontologia. O paciente pesquisa por meses antes de escolher o dentista.",
    description:
      "Carga imediata, protocolo total, all-on-four, all-on-six — o paciente que busca implante já chegou na internet muito antes de ligar para o seu consultório. Ele comparou preços, assistiu vídeos, leu avaliações e formou uma opinião. A questão é: o seu nome apareceu nessa pesquisa, ou apareceu o do concorrente? A Drastikos entende que implantodontia não se vende com promoção de preço — se vende com autoridade, confiança e resultado demonstrado. Construímos a presença digital do seu consultório para que quando o paciente estiver pronto para decidir, a sua credibilidade já tenha sido construída antes mesmo do primeiro contato.",
    image: imgImplante,
    alt: "Implantodontia",
    ctaMsg: "Olá! Sou implantodontista e quero atrair pacientes de alto valor.",
  },
  {
    id: "endodontia",
    menu: "Endodontia",
    title: "Endodontia",
    headline: "Ninguém acorda querendo fazer canal. Mas quando a dor chega, o paciente precisa de você agora.",
    description:
      "Dor de dente de madrugada, pulpite irreversível, reintervenção de canal malfeito, retratamento de dente com lesão periapical — o paciente endodôntico não está pesquisando com calma. Ele está com dor, com medo e precisando de uma resposta agora. Quem aparece primeiro, fecha a consulta. Mas a Endodontia também tem seu lado nobre: retratamentos complexos, casos multirradiculares, dentes que outros dentistas desistiram de salvar. A Drastikos posiciona o seu consultório para ser encontrado tanto na urgência quanto como referência técnica para os casos que exigem um especialista de verdade.",
    image: imgEndo,
    alt: "Endodontia",
    ctaMsg: "Olá! Sou endodontista e quero ser encontrado no momento da urgência.",
  },
  {
    id: "periodontia",
    menu: "Periodontia",
    title: "Periodontia",
    headline: "O paciente não sente dor até perder o dente. O periodontista precisa chegar antes disso.",
    description:
      "Gengivite, periodontite crônica, recessão gengival, cirurgia mucogengival, aumento de coroa clínica — o periodontista lida com a base que sustenta tudo o mais na boca. Mas o paciente não sabe o que é periodontia, não sente dor até o estágio avançado e raramente busca o especialista por conta própria. Por isso, a maioria dos pacientes chega via encaminhamento — e quem controla o encaminhamento controla a agenda do periodontista. A Drastikos muda esse jogo: construímos uma presença digital que educa o paciente, gera busca direta pelo especialista e posiciona o seu consultório como referência da região em saúde gengival.",
    image: imgPerio,
    alt: "Periodontia",
    ctaMsg: "Olá! Sou periodontista e quero atrair pacientes diretos.",
  },
  {
    id: "estetica",
    menu: "Dentística & Estética",
    title: "Dentística & Estética",
    headline: "Faceta, lente de contato dental, clareamento — o paciente quer resultado antes de qualquer coisa.",
    description:
      "Lente de contato dental, faceta de porcelana, resina direta, clareamento a laser, design de sorriso — a Dentística Estética é hoje a especialidade que mais cresce nas redes sociais, mais gera busca ativa e mais atrai o perfil de paciente que paga bem e indica muito. O problema é que também é a mais saturada de antes e depois e de promoção de clareamento. A Drastikos entende que dentista esteta não se vende com desconto — se vende com resultado, confiança e autoridade visual. Construímos a sua presença digital para que o paciente que quer transformar o sorriso chegue até o seu consultório já convencido de que você é o profissional certo para isso.",
    image: imgEstetica,
    alt: "Dentística e Estética",
    ctaMsg: "Olá! Atuo com estética dental e quero atrair pacientes de alto ticket.",
  },
  {
    id: "odontopediatria",
    menu: "Odontopediatria",
    title: "Odontopediatria",
    headline: "Os pais escolhem o dentista do filho com mais cuidado do que o deles. Seja essa escolha óbvia.",
    description:
      "Primeira consulta do bebê, selante, extração de dente de leite, criança com medo, adolescente que nunca foi ao dentista — o odontopediatra não trata só o dente, trata o comportamento, a ansiedade e a relação da criança com a saúde bucal para o resto da vida. Quem ganha a confiança dos pais no início, acompanha a família por décadas. A Drastikos sabe que a decisão começa nos grupos de mães, no Instagram e no Google — muito antes da consulta. Posicionamos o seu consultório nesses canais com uma comunicação que transmite segurança, acolhimento e especialidade — para que os pais sintam que encontraram o lugar certo antes mesmo de entrar no consultório.",
    image: imgOdontoped,
    alt: "Odontopediatria",
    ctaMsg: "Olá! Sou odontopediatra e quero atrair famílias para o consultório.",
  },
  {
    id: "protese",
    menu: "Prótese Dentária",
    title: "Prótese Dentária",
    headline:
      "Reabilitação oral completa é uma das decisões mais importantes — e mais pesquisadas — da vida do paciente.",
    description:
      "Prótese total, protocolo sobre implante, coroa unitária, prótese parcial removível, overdenture — a reabilitação oral transforma não só a mastigação, mas a autoestima, a fala e a qualidade de vida do paciente. É o tipo de tratamento que muda vidas — e que o paciente leva meses pesquisando antes de decidir. O protesista que tem presença digital bem construída captura esse paciente no momento em que ele ainda está pesquisando — antes de ele chegar à clínica do concorrente. A Drastikos posiciona o seu consultório como a referência em reabilitação oral da sua região, com comunicação que demonstra expertise técnica e resultados reais.",
    image: imgProtese,
    alt: "Prótese Dentária",
    ctaMsg: "Olá! Sou protesista e quero atrair pacientes de reabilitação oral.",
  },
];

const EspecialidadesOdontologia = () => (
  <EspecialidadesShowcase theme={especialidadesThemes.classic} intro={intro} items={especialidades} />
);

export default EspecialidadesOdontologia;
