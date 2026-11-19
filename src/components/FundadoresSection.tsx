import { useState } from "react";
import { ChevronDown } from "lucide-react";
import fundadoresBg from "@/assets/fundadores/fundadores-bg.png.asset.json";
import { advogadosFaqs } from "@/components/FAQSection";

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const toAbsoluteUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

const columns = [
  advogadosFaqs.slice(0, 6),
  advogadosFaqs.slice(6, 12),
  advogadosFaqs.slice(12),
];

const FundadoresSection = () => {
  const [open, setOpen] = useState<string | null>(null);

  const renderCard = (item: (typeof advogadosFaqs)[number]) => {
    const isOpen = open === item.id;
    return (
      <div
        key={item.id}
        className="rounded-2xl border border-[#C6A86A]/25 bg-black/35 backdrop-blur-sm overflow-hidden transition-colors hover:border-[#C6A86A]/60"
      >
        <button
          type="button"
          onClick={() => setOpen(isOpen ? null : item.id)}
          aria-expanded={isOpen}
          className="w-full flex items-start justify-between gap-3 px-4 py-3.5 text-left"
        >
          <h3
            className="text-body font-bold leading-snug"
            style={{ color: "#FFFFFF" }}
          >
            {item.q}
          </h3>
          <ChevronDown
            className={`w-5 h-5 shrink-0 mt-0.5 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
            style={{ color: "#C6A86A" }}
          />
        </button>
        {isOpen && (
          <div className="px-4 pb-4 animate-accordion-down">
            <p
              className="rounded-xl border border-white/10 bg-black/45 px-4 py-3.5 text-body leading-relaxed whitespace-pre-line"
              style={{ color: "#FFFFFF" }}
            >
              {item.a}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="relative section-pad overflow-hidden">
      {/* geometric premium background */}
      <img
        src={toAbsoluteUrl(fundadoresBg.url)}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[#0B0C0E]/60 pointer-events-none"
      />

      <div className="relative container-premium max-w-container">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-h2 font-bold" style={{ color: "#FFFFFF" }}>
            Faq
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#C6A86A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-4 min-w-0">
              {column.map(renderCard)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FundadoresSection;
