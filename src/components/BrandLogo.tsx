import { useId } from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /** "light" para fundos claros (texto preto), "dark" para fundos escuros (texto branco). */
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Ícone do meteoro de vidro (Redesign 03), em vetor para continuar nítido em 24–40px.
 * Mesma silhueta da imagem do hero: cabeça facetada + rastros na diagonal,
 * com contorno iridescente (violeta → azul-piscina → rosa).
 */
export const MeteorMark = ({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) => {
  const id = useId().replace(/:/g, "");
  const iri = `iri-${id}`;
  const fill = `fill-${id}`;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={iri} x1="4" y1="36" x2="36" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6E62E8" />
          <stop offset="0.5" stopColor="#3AA9C4" />
          <stop offset="1" stopColor="#C77DDB" />
        </linearGradient>
        <linearGradient id={fill} x1="8" y1="34" x2="26" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={tone === "dark" ? "#2A2550" : "#E9E5FF"} />
          <stop offset="1" stopColor={tone === "dark" ? "#14323A" : "#E6F7FB"} />
        </linearGradient>
      </defs>
      {/* rastros */}
      <path d="M21.5 15.5 33.5 5" stroke={`url(#${iri})`} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M25 20.5 35 12.5" stroke={`url(#${iri})`} strokeWidth="2" strokeLinecap="round" />
      <path d="M17.5 12.8 25 8" stroke={`url(#${iri})`} strokeWidth="1.6" strokeLinecap="round" />
      {/* cabeça facetada */}
      <path
        d="M5.5 27.5 9 19.5l7-4.6 4.6 1.4-1.8 3.3 5.2-.6-3.2 4.6 1.6 1.2-4.9 3.9-6.6 4.4-4.6-1.3Z"
        fill={`url(#${fill})`}
        stroke={`url(#${iri})`}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* gotas */}
      <circle cx="8.5" cy="11" r="1.3" fill={`url(#${iri})`} />
      <circle cx="30" cy="19.5" r="1" fill={`url(#${iri})`} />
    </svg>
  );
};

/** Logo completa: ícone + a palavra Drastikos em Figtree. */
const BrandLogo = ({ tone = "light", className }: BrandLogoProps) => (
  <span className={cn("inline-flex items-center gap-2", className)}>
    <MeteorMark tone={tone} className="h-9 w-9 shrink-0" />
    <span
      className={cn(
        "font-heading text-[21px] font-medium leading-none tracking-[-0.03em]",
        tone === "dark" ? "text-white" : "text-foreground"
      )}
    >
      Drastikos
    </span>
  </span>
);

export default BrandLogo;
