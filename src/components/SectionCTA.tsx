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
          "group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:px-6 sm:py-3",
          "text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em]",
          "text-black transition-all duration-300",
          "shadow-[0_6px_20px_-6px_rgba(200,155,60,0.55)]",
          "hover:shadow-[0_10px_28px_-6px_rgba(200,155,60,0.75)] hover:-translate-y-0.5",
          "focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/60 focus:ring-offset-2",
          variant === "dark" && "focus:ring-offset-black"
        )}
        style={{
          background:
            "linear-gradient(135deg, #F3D98A 0%, #D4A63E 45%, #C89B3C 100%)",
        }}
        aria-label={label}
      >
        <span className="whitespace-nowrap">{label}</span>
        <ArrowRight
          size={14}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
};

export default SectionCTA;
