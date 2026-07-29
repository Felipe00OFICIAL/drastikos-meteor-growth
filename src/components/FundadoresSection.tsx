import { Briefcase, ClipboardList, Cpu, Wallet, Users } from "lucide-react";
import felipeAsset from "@/assets/fundadores/felipe.webp.asset.json";
import catherineAsset from "@/assets/fundadores/catherine.webp.asset.json";
import raphaelAsset from "@/assets/fundadores/raphael.webp.asset.json";
import fabricioAsset from "@/assets/fundadores/fabricio.webp.asset.json";
import deboraAsset from "@/assets/fundadores/debora.webp.asset.json";

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const toAbsoluteUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

const founders = [
  {
    photo: felipeAsset.url,
    role: "Diretor Business Development",
    area: "Comercial",
    Icon: Briefcase,
    photoZoom: "scale-[1.32] -translate-y-1",
    photoPosition: "center 22%",
  },
  {
    photo: catherineAsset.url,
    role: "Diretora de Gestão e Processos",
    area: "Administrativo",
    Icon: ClipboardList,
    photoZoom: "scale-[1.22] translate-y-1",
    photoPosition: "center 18%",
  },
  {
    photo: raphaelAsset.url,
    role: "Diretor T.I",
    area: "Tecnologia da Informação",
    Icon: Cpu,
    photoZoom: "scale-[1.20] -translate-y-0.5",
    photoPosition: "center 20%",
  },
  {
    photo: fabricioAsset.url,
    role: "Diretor Financeiro",
    area: "Contas a Pagar e Receber",
    Icon: Wallet,
    photoZoom: "scale-[1.22] translate-y-1",
    photoPosition: "center 16%",
  },
  {
    photo: deboraAsset.url,
    role: "Diretora RH",
    area: "Recursos Humanos",
    Icon: Users,
    photoZoom: "scale-[1.35] -translate-y-1",
    photoPosition: "center 20%",
  },
];

const FundadoresSection = () => {
  return (
    <section className="relative py-20 sm:py-28 bg-background overflow-hidden">
      {/* subtle gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 50% 0%, rgba(198,168,106,0.08), transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 sm:mb-16">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#C6A86A] mb-4">
            Liderança
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold text-foreground tracking-tight">
            Fundadores
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            O time que construiu a Drastikos — direção estratégica em cada área
            que sustenta a agência.
          </p>
          <div className="mt-6 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-[#C6A86A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {founders.map((f, i) => {
            const [firstWord, ...restWords] = f.role.split(" ");
            return (
              <div
                key={i}
                className="group relative overflow-hidden flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background:
                    "linear-gradient(180deg, #0d0d0d 0%, #141414 60%, #1a1512 100%)",
                  clipPath:
                    "polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)",
                  boxShadow: "0 18px 40px -18px rgba(0,0,0,0.7)",
                }}
              >
                {/* outer gold hairline following the chamfer */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: "rgba(198,168,106,0.75)",
                    clipPath:
                      "polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)",
                    WebkitMask:
                      "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "1px",
                  }}
                />
                {/* inner gold frame */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-[7px] opacity-70"
                  style={{
                    border: "1px solid rgba(198,168,106,0.45)",
                    clipPath:
                      "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
                  }}
                />

                {/* photo arch */}
                <div className="relative w-full h-32 overflow-hidden">
                  <img
                    src={toAbsoluteUrl(f.photo)}
                    alt={f.area}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500
                    ${f.photoZoom || ""}`}
                    style={{
                      clipPath: "ellipse(72% 100% at 50% 0%)",
                      objectPosition: f.photoPosition || "center 20%",
                    }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(13,13,13,0.85) 78%, #0d0d0d 100%)",
                    }}
                  />
                </div>

                {/* gold medallion */}
                <div className="relative -mt-8 mb-4">
                  <div
                    className="h-16 w-16 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(180deg, #12100d 0%, #0d0d0d 100%)",
                      border: "2px solid #C6A86A",
                      boxShadow: "0 0 0 4px rgba(13,13,13,1)",
                    }}
                  >
                    <f.Icon className="h-7 w-7 text-[#C6A86A]" strokeWidth={1.6} />
                  </div>
                </div>

                <div className="relative px-5 pb-7">
                  <h3 className="text-[1.05rem] sm:text-[1.15rem] font-bold leading-snug text-white">
                    <span className="text-[#C6A86A]">{firstWord}</span>{" "}
                    {restWords.join(" ")}
                  </h3>
                  <div className="mt-4 mx-auto h-px w-10 bg-[#C6A86A]/70" />
                  <p className="mt-4 text-xs sm:text-sm text-white/60 leading-relaxed">
                    {f.area}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FundadoresSection;
