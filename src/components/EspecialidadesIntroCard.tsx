import { useState, useEffect, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  badge: string;
  badgeColor: string;
  title: string;
  titleColor: string;
  children: ReactNode;
};

const EspecialidadesIntroCard = ({ badge, badgeColor, title, titleColor, children }: Props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 60) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <div className="lg:hidden w-full px-4 sm:px-6 mt-10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full bg-white rounded-xl border border-black/5 shadow-sm p-5 text-left flex items-start justify-between gap-3"
      >
        <div className="flex-1">
          <span
            className="block text-[11px] font-semibold uppercase tracking-[0.2em] mb-2"
            style={{ color: badgeColor }}
          >
            {badge}
          </span>
          <h2
            className="font-serif font-bold leading-tight"
            style={{ color: titleColor, fontSize: "clamp(20px,5vw,26px)" }}
          >
            {title}
          </h2>
        </div>
        <ChevronDown
          className={`w-5 h-5 shrink-0 mt-1 transition-transform ${open ? "rotate-180" : ""}`}
          style={{ color: titleColor }}
        />
      </button>
      {open && (
        <div
          className="mt-3 bg-white rounded-xl border border-black/5 shadow-sm p-5 space-y-3"
          style={{ color: "#555555", fontSize: "15px", lineHeight: 1.8 }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default EspecialidadesIntroCard;
