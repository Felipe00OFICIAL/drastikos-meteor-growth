import { Sparkles, Droplet, Activity, Waves, Zap, Scissors, HeartHandshake } from "lucide-react";
import SegmentosAtuamos, { type SegmentoItem } from "@/components/SegmentosAtuamos";
import { especialidades } from "@/components/EspecialidadesEstetica";

import imgHarmonizacao from "@/assets/segmentos/estetica/harmonizacao.jpg";
import imgFacial from "@/assets/segmentos/estetica/facial.jpg";
import imgCorporal from "@/assets/segmentos/estetica/corporal.jpg";
import imgDrenagem from "@/assets/segmentos/estetica/drenagem.jpg";
import imgDepilacao from "@/assets/segmentos/estetica/depilacao.jpg";
import imgTricologia from "@/assets/segmentos/estetica/tricologia.jpg";
import imgIntima from "@/assets/segmentos/estetica/intima.jpg";

const META: Record<string, { icon: SegmentoItem["icon"]; image: string }> = {
  harmonizacao: { icon: Sparkles, image: imgHarmonizacao },
  facial: { icon: Droplet, image: imgFacial },
  corporal: { icon: Activity, image: imgCorporal },
  drenagem: { icon: Waves, image: imgDrenagem },
  depilacao: { icon: Zap, image: imgDepilacao },
  tricologia: { icon: Scissors, image: imgTricologia },
  intima: { icon: HeartHandshake, image: imgIntima },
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

const SegmentosEstetica = () => (
  <SegmentosAtuamos eyebrow="Especialidades de estética" items={items} />
);

export default SegmentosEstetica;
