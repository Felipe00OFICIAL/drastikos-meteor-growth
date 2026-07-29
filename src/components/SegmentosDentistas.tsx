import { Smile, Anchor, Syringe, Activity, Sparkles, Baby, Layers } from "lucide-react";
import SegmentosAtuamos, { type SegmentoItem } from "@/components/SegmentosAtuamos";
import { especialidades } from "@/components/EspecialidadesOdontologia";

import imgOrtodontia from "@/assets/segmentos/dentistas/ortodontia.jpg";
import imgImplantodontia from "@/assets/segmentos/dentistas/implantodontia.jpg";
import imgEndodontia from "@/assets/segmentos/dentistas/endodontia.jpg";
import imgPeriodontia from "@/assets/segmentos/dentistas/periodontia.jpg";
import imgEstetica from "@/assets/segmentos/dentistas/estetica.jpg";
import imgOdontopediatria from "@/assets/segmentos/dentistas/odontopediatria.jpg";
import imgProtese from "@/assets/segmentos/dentistas/protese.jpg";

const META: Record<string, { icon: SegmentoItem["icon"]; image: string }> = {
  ortodontia: { icon: Smile, image: imgOrtodontia },
  implantodontia: { icon: Anchor, image: imgImplantodontia },
  endodontia: { icon: Syringe, image: imgEndodontia },
  periodontia: { icon: Activity, image: imgPeriodontia },
  estetica: { icon: Sparkles, image: imgEstetica },
  odontopediatria: { icon: Baby, image: imgOdontopediatria },
  protese: { icon: Layers, image: imgProtese },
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

const SegmentosDentistas = () => (
  <SegmentosAtuamos eyebrow="Especialidades odontológicas" items={items} />
);

export default SegmentosDentistas;
