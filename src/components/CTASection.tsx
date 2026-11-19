import { LOGOS, logoDevUrl, type Logo } from "@/lib/partnerLogos";

interface CTASectionProps {
  className?: string;
}

const LogoItem = ({ logo }: { logo: Logo }) => {
  const logoUrl = logoDevUrl(logo.domain, false);

  return (
    <div className="flex h-20 w-44 shrink-0 items-center justify-center sm:h-24 sm:w-52">
      <img
        src={logoUrl}
        alt={`Logo ${logo.name}`}
        loading="lazy"
        width="160"
        height="64"
        className="h-14 w-full object-contain sm:h-16"
      />
    </div>
  );
};

const CTASection = ({ className }: CTASectionProps) => {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section
      className={
        className || "section-pad bg-white border-y border-neutral-200"
      }
    >
      <div className="w-full">
        <p className="text-center eyebrow-premium text-charcoal font-semibold mb-10">
          Tecnologia a favor da performance
        </p>

        <div
          className="relative overflow-hidden group"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {loop.map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="flex items-center justify-center px-6 sm:px-10"
              >
                <LogoItem logo={logo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
