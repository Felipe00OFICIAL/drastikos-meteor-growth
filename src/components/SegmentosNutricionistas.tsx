import { Dumbbell, HeartPulse, Sparkles, Baby, Brain, Hospital, Users } from "lucide-react";
import SegmentosAtuamos, { type SegmentoItem } from "@/components/SegmentosAtuamos";
import { especialidades } from "@/components/EspecialidadesNutricao";

import imgEsportiva from "@/assets/segmentos/nutricionistas/esportiva.jpg";
import imgClinica from "@/assets/segmentos/nutricionistas/clinica.jpg";
import imgEstetica from "@/assets/segmentos/nutricionistas/estetica.jpg";
import imgMaterno from "@/assets/segmentos/nutricionistas/materno-infantil.jpg";
import imgComportamental from "@/assets/segmentos/nutricionistas/comportamental.jpg";
import imgHospitalar from "@/assets/segmentos/nutricionistas/hospitalar.jpg";
import imgGeriatrica from "@/assets/segmentos/nutricionistas/geriatrica.jpg";

const META: Record<string, { icon: SegmentoItem["icon"]; image: string }> = {
  esportiva: { icon: Dumbbell, image: imgEsportiva },
  clinica: { icon: HeartPulse, image: imgClinica },
  estetica: { icon: Sparkles, image: imgEstetica },
  "materno-infantil": { icon: Baby, image: imgMaterno },
  comportamental: { icon: Brain, image: imgComportamental },
  hospitalar: { icon: Hospital, image: imgHospitalar },
  geriatrica: { icon: Users, image: imgGeriatrica },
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

const SegmentosNutricionistas = () => (
  <SegmentosAtuamos eyebrow="Especialidades de nutrição" items={items} />
);

export default SegmentosNutricionistas;
