import { Heart, Baby, Brain, Bone, Stethoscope, Activity, Scissors } from "lucide-react";
import SegmentosAtuamos, { type SegmentoItem } from "@/components/SegmentosAtuamos";
import { especialidades } from "@/components/EspecialidadesMedicina";

import imgCardiologia from "@/assets/segmentos/medicos/cardiologia-real.jpg";
import imgPediatria from "@/assets/segmentos/medicos/pediatria-real.jpg";
import imgPsiquiatria from "@/assets/segmentos/medicos/psiquiatria-real.jpg";
import imgOrtopedia from "@/assets/segmentos/medicos/ortopedia-real.jpg";
import imgGineco from "@/assets/segmentos/medicos/gineco-real.jpg";
import imgClinica from "@/assets/segmentos/medicos/clinica-real.jpg";
import imgCirurgia from "@/assets/segmentos/medicos/cirurgia-real.jpg";

const META: Record<string, { icon: SegmentoItem["icon"]; image: string }> = {
  cardiologia: { icon: Heart, image: imgCardiologia },
  pediatria: { icon: Baby, image: imgPediatria },
  psiquiatria: { icon: Brain, image: imgPsiquiatria },
  ortopedia: { icon: Bone, image: imgOrtopedia },
  gineco: { icon: Stethoscope, image: imgGineco },
  clinica: { icon: Activity, image: imgClinica },
  cirurgia: { icon: Scissors, image: imgCirurgia },
};

const items: SegmentoItem[] = especialidades.map((e) => ({
  id: e.id,
  menu: e.menu,
  label: e.title,
  headline: e.headline,
  subtitle: e.description,
  image: META[e.id].image,
  alt: e.alt,
  icon: META[e.id].icon,
  ctaMsg: e.ctaMsg,
}));

const SegmentosMedicos = () => (
  <SegmentosAtuamos eyebrow="Especialidades médicas" items={items} />
);

export default SegmentosMedicos;
