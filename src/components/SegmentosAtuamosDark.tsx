import {
  Scale,
  FileText,
  Landmark,
  Users,
  Building2,
  ShieldCheck,
  Gavel,
} from "lucide-react";
import SegmentosAtuamos, { type SegmentoItem } from "@/components/SegmentosAtuamos";
import { SPECIALTY_ROTATION_MS } from "@/lib/specialty-rotation";

import imgTrabalhista from "@/assets/advogados/especialidades/trabalhista.jpg";
import imgCivel from "@/assets/advogados/especialidades/civel.jpg";
import imgTributario from "@/assets/advogados/especialidades/tributario.jpg";
import imgFamilia from "@/assets/advogados/especialidades/familia.jpg";
import imgImobiliario from "@/assets/advogados/especialidades/imobiliario.jpg";
import imgPrevidenciario from "@/assets/advogados/especialidades/previdenciario.jpg";
import imgCriminal from "@/assets/advogados/especialidades/criminal.jpg";

const segmentos: SegmentoItem[] = [
  {
    id: "trabalhista",
    menu: "Trabalhista",
    label: "Direito Trabalhista",
    headline: "Pós-reforma, sucumbência virou risco real — e casos ruins custam caro.",
    subtitle:
      "Triagem de demandas, conteúdo técnico e presença estruturada — dentro do Provimento 205/2021.",
    image: imgTrabalhista,
    alt: "Direito Trabalhista",
    icon: Scale,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Trabalhista.",
  },
  {
    id: "civel",
    menu: "Cível",
    label: "Direito Cível",
    headline: "31% dos advogados do Brasil disputam essa área.",
    subtitle:
      "Presença digital que faz \"advogado cível em [cidade]\" encontrar você primeiro — com consistência, não sorte.",
    image: imgCivel,
    alt: "Direito Cível",
    icon: FileText,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Cível.",
  },
  {
    id: "tributario",
    menu: "Tributário",
    label: "Direito Tributário",
    headline: "Nunca houve tanta demanda por tributarista.",
    subtitle:
      "Conteúdo com autoridade técnica que fala a língua de CFO, controller e sócio — quem assina o contrato.",
    image: imgTributario,
    alt: "Direito Tributário",
    icon: Landmark,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Tributário.",
  },
  {
    id: "familia",
    menu: "Família & Sucessões",
    label: "Família & Sucessões",
    headline: "Ninguém pesquisa advogado de família num dia tranquilo.",
    subtitle:
      "Seu nome posicionado exatamente no instante da decisão: divórcio, inventário travado, guarda em disputa.",
    image: imgFamilia,
    alt: "Direito de Família e Sucessões",
    icon: Users,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Família e Sucessões.",
  },
  {
    id: "imobiliario",
    menu: "Imobiliário",
    label: "Direito Imobiliário",
    headline: "O cliente busca o corretor antes do advogado.",
    subtitle:
      "Invertemos essa ordem: seu nome aparece antes da decisão de compra, não depois do problema.",
    image: imgImobiliario,
    alt: "Direito Imobiliário",
    icon: Building2,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Imobiliário.",
  },
  {
    id: "previdenciario",
    menu: "Previdenciário",
    label: "Direito Previdenciário",
    headline: "Cada benefício tem um cliente pesquisando termos diferentes.",
    subtitle:
      "Segmentação de demanda para gerar leads qualificados sem diluir a qualidade dos casos.",
    image: imgPrevidenciario,
    alt: "Direito Previdenciário",
    icon: ShieldCheck,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Previdenciário.",
  },
  {
    id: "criminal",
    menu: "Criminal",
    label: "Direito Criminal",
    headline: "Prisão em flagrante não espera indicação.",
    subtitle:
      "Presença que transmite credibilidade imediata no momento em que ela mais importa.",
    image: imgCriminal,
    alt: "Direito Criminal",
    icon: Gavel,
    ctaMsg: "Olá! Quero fortalecer a presença digital da minha atuação em Direito Criminal.",
  },
];

const SegmentosAtuamosDark = () => (
  <SegmentosAtuamos
    eyebrow="Exclusivamente para advogados"
    title={
      <>
        Cada especialidade
        <br />
        exige uma estratégia.
      </>
    }
    description="O que funciona para uma área jurídica pode não funcionar para outra. Mantemos campanhas alinhadas à realidade, ao público e aos objetivos do seu escritório. Seu escritório não é genérico. Seu marketing também não deveria ser."
    items={segmentos}
    autoAdvanceMs={SPECIALTY_ROTATION_MS}
  />
);

export default SegmentosAtuamosDark;
