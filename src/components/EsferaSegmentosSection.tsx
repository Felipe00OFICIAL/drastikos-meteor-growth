import { useEffect, useState } from "react";
import SphereImageGrid, { type ImageData } from "@/components/ui/img-sphere";

import imgTrabalhista from "@/assets/advogados/especialidades/trabalhista.jpg";
import imgCivel from "@/assets/advogados/especialidades/civel.jpg";
import imgTributario from "@/assets/advogados/especialidades/tributario.jpg";
import imgFamilia from "@/assets/advogados/especialidades/familia.jpg";
import imgImobiliario from "@/assets/advogados/especialidades/imobiliario.jpg";
import imgPrevidenciario from "@/assets/advogados/especialidades/previdenciario.jpg";
import imgCriminal from "@/assets/advogados/especialidades/criminal.jpg";

const GOLD = "#C89B3C";

const BASE = [
  { src: imgTrabalhista, alt: "Direito Trabalhista", title: "Direito Trabalhista" },
  { src: imgCivel, alt: "Direito Cível", title: "Direito Cível" },
  { src: imgTributario, alt: "Direito Tributário", title: "Direito Tributário" },
  { src: imgFamilia, alt: "Família & Sucessões", title: "Família & Sucessões" },
  { src: imgImobiliario, alt: "Direito Imobiliário", title: "Direito Imobiliário" },
  { src: imgPrevidenciario, alt: "Direito Previdenciário", title: "Direito Previdenciário" },
  { src: imgCriminal, alt: "Direito Criminal", title: "Direito Criminal" },
];

const IMAGES: ImageData[] = Array.from({ length: 42 }, (_, i) => {
  const base = BASE[i % BASE.length];
  return { id: `sphere-${i}`, ...base };
});

const useSphereSize = () => {
  const [size, setSize] = useState(560);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setSize(w < 480 ? 320 : w < 768 ? 400 : w < 1024 ? 500 : 600);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
};

const EsferaSegmentosSection = () => {
  const size = useSphereSize();

  return (
    <section aria-labelledby="esfera-segmentos" className="w-full bg-white text-[#111111]">
      <div className="w-full px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span
              className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: GOLD }}
            >
              Universo Drastikos
            </span>
            <h2
              id="esfera-segmentos"
              className="mt-2 font-serif font-bold leading-tight text-black text-2xl sm:text-3xl lg:text-[34px]"
            >
              Todas as áreas em que já atuamos
            </h2>
            <div className="w-16 h-px mx-auto mt-4" style={{ backgroundColor: GOLD }} />
            <p className="mt-4 text-sm sm:text-base text-[#6B6B6B]">
              Arraste a esfera para explorar as especialidades jurídicas atendidas pela Drastikos.
            </p>
          </div>

          <div className="mt-6 flex justify-center overflow-hidden">
            <SphereImageGrid
              images={IMAGES}
              containerSize={size}
              sphereRadius={size * 0.36}
              baseImageScale={0.17}
              dragSensitivity={0.6}
              momentumDecay={0.96}
              maxRotationSpeed={6}
              hoverScale={1.25}
              perspective={1200}
              autoRotate
              autoRotateSpeed={0.15}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EsferaSegmentosSection;
