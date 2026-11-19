import fundadoresBg from "@/assets/fundadores/fundadores-bg.png.asset.json";

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const toAbsoluteUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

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
        <div className="text-center">
          <p className="eyebrow-premium text-white mb-4">
            Quem faz acontecer
          </p>
          <h2 className="text-h2 font-extrabold tracking-tight" style={{ color: "#FFFFFF" }}>
            Estratégia tem pessoas por trás.
          </h2>
          <p className="mt-4 text-lead max-w-2xl mx-auto" style={{ color: "#FFFFFF" }}>
            Profissionais de marketing, tecnologia e gestão conectados aos objetivos do seu escritório.
          </p>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#C6A86A] to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default FundadoresSection;
