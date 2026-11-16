import { Link } from "react-router-dom";
import { Briefcase, ClipboardList, Cpu, Wallet } from "lucide-react";
import felipeAsset from "@/assets/fundadores/felipe.webp.asset.json";
import catherineAsset from "@/assets/fundadores/catherine.webp.asset.json";
import raphaelAsset from "@/assets/fundadores/raphael.webp.asset.json";
import fabricioAsset from "@/assets/fundadores/fabricio.webp.asset.json";
import fundadoresBg from "@/assets/fundadores/fundadores-bg.png.asset.json";

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const toAbsoluteUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

const founders = [
  {
    photo: felipeAsset.url,
    role: "Diretor Business Development",
    area: "Comercial",
    Icon: Briefcase,
  },
  {
    photo: catherineAsset.url,
    role: "Diretora de Gestão e Processos",
    area: "Administrativo",
    Icon: ClipboardList,
  },
  {
    photo: raphaelAsset.url,
    role: "Diretor T.I",
    area: "Tecnologia da Informação",
    Icon: Cpu,
  },
  {
    photo: fabricioAsset.url,
    role: "Diretor Financeiro",
    area: "Contas a Pagar e Receber",
    Icon: Wallet,
  },
];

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
        className="absolute inset-0 bg-black/20 pointer-events-none"
      />

      <div className="relative container-premium max-w-container">
        <div className="text-center mb-14 sm:mb-16">
          <p className="eyebrow-premium text-[#C6A86A] mb-4">
            Quem está por trás da estratégia
          </p>
          <h2 className="text-h2 font-extrabold tracking-tight" style={{ color: "#FFFFFF" }}>
            Tecnologia, gestão e estratégia a serviço do seu escritório.
          </h2>
          <p className="mt-4 text-lead max-w-2xl mx-auto" style={{ color: "#FFFFFF" }}>
            A Drastikos reúne competências de marketing, tecnologia e gestão para desenvolver
            soluções alinhadas às necessidades do mercado jurídico. Nossa atuação combina
            planejamento, execução e acompanhamento, com atenção tanto à comunicação quanto à
            estrutura necessária para sustentar os projetos.
          </p>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#C6A86A] to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {founders.map((f, i) => (
            <div
              key={i}
              className="group relative rounded-2xl card-pad flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow:
                  "0 4px 20px -8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  border: "1px solid rgba(198,168,106,0.5)",
                  boxShadow: "0 10px 40px -12px rgba(198,168,106,0.25)",
                }}
              />

              <div className="relative mb-5">
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-40"
                  style={{ background: "rgba(198,168,106,0.25)" }}
                  aria-hidden
                />
                <div
                  className="relative h-36 w-36 rounded-full overflow-hidden"
                  style={{ border: "1px solid rgba(198,168,106,0.35)" }}
                >
                  <img
                    src={toAbsoluteUrl(f.photo)}
                    alt={f.area}
                    loading="lazy"
                    decoding="async"
                    width={112}
                    height={112}
                    className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>

              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full"
                style={{
                  background: "rgba(198,168,106,0.1)",
                  border: "1px solid rgba(198,168,106,0.25)",
                }}
              >
                <f.Icon className="h-5 w-5 text-[#C6A86A]" strokeWidth={1.75} />
              </div>

              <h3
                className="text-card-title font-bold leading-snug"
                style={{ color: "#FFFFFF" }}
              >
                {f.role}
              </h3>
              <div className="mt-2 h-px w-8 bg-[#C6A86A]/40" />
              <p
                className="mt-3 text-body leading-relaxed"
                style={{ color: "#FFFFFF" }}
              >
                {f.area}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link
            to="/sobre"
            className="inline-flex items-center gap-2 text-btn font-semibold uppercase tracking-[0.18em] text-[#C6A86A] hover:text-white transition-colors"
          >
            Conhecer a Drastikos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FundadoresSection;
