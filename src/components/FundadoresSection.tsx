import fundadoresBg from "@/assets/fundadores/fundadores-bg.png.asset.json";
import { advogadosFaqs } from "@/components/FAQSection";

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const toAbsoluteUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

const questions = advogadosFaqs.map((f) => f.q);
const columns = [questions.slice(0, 6), questions.slice(6, 12), questions.slice(12)];

const FundadoresSection = () => {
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
          <p className="eyebrow-premium text-white mb-3">
            FAQ
          </p>
          <h2 className="text-h2 font-bold" style={{ color: "#FFFFFF" }}>
            Ainda tem dúvidas?{" "}
            <span className="font-editorial">Vamos direto ao ponto.</span>
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#C6A86A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-3">
          {columns.map((column, colIndex) => (
            <ul key={colIndex} className="flex flex-col gap-3">
              {column.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-3 text-body font-medium leading-relaxed"
                  style={{ color: "#FFFFFF" }}
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C6A86A]"
                  />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FundadoresSection;
