import { openLeadForm } from "@/lib/lead-form-modal";
import { ArrowUpRight } from "lucide-react";
import { openWhatsApp, trackCTAClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";

interface SectionCTAProps {
  label: string;
  message: string;
  trackLabel?: string;
  className?: string;
  variant?: "light" | "dark";
  /**
   * Quando informado, o botão rola até a seção com este id em vez de abrir o
   * WhatsApp. Útil para CTAs de meio de funil (ex.: levar às Soluções).
   */
  anchor?: string;
}

/**
 * Minimalist black CTA (Redesign 03) used at the end of every section.
 * Opens WhatsApp with a contextual message, or scrolls to `anchor`.
 */
const SectionCTA = ({
  label,
  message,
  trackLabel,
  className,
  variant = "light",
  anchor,
}: SectionCTAProps) => {
  const handleAnchor = () => {
    trackCTAClick(trackLabel || label);
    openLeadForm();
  };

  if (anchor) {
    return (
      <div className={cn("w-full flex justify-center mt-8 sm:mt-12", className)}>
        <button
          type="button"
          onClick={handleAnchor}
          className={cn(
            "btn-premium group",
            variant === "dark" && "focus:ring-offset-black"
          )}
          aria-label={label}
        >
          <span className="whitespace-nowrap">{label}</span>
          <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <div className={cn("w-full flex justify-center mt-8 sm:mt-12", className)}>
      <button
        type="button"
        onClick={() => openWhatsApp(message, trackLabel || label)}
        className={cn(
          "btn-premium group",
          variant === "dark" && "focus:ring-offset-black"
        )}
        aria-label={label}
      >
        <span className="whitespace-nowrap">{label}</span>
        <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" aria-hidden />
      </button>
    </div>
  );
};

export default SectionCTA;
