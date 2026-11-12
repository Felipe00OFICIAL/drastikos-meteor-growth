import { ArrowRight } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";
import { cn } from "@/lib/utils";

interface SectionCTAProps {
  label: string;
  message: string;
  trackLabel?: string;
  className?: string;
  variant?: "light" | "dark";
}

/**
 * Minimalist gold pill CTA used at the end of every section.
 * Opens WhatsApp with a contextual message.
 */
const SectionCTA = ({
  label,
  message,
  trackLabel,
  className,
  variant = "light",
}: SectionCTAProps) => {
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
        <ArrowRight
          size={18}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
};

export default SectionCTA;
