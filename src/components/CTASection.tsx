interface CTASectionProps {
  className?: string;
}

type Logo = { name: string; domain: string };

const LOGOS: Logo[] = [
  { name: "Clicksign", domain: "clicksign.com" },
  { name: "Exact Sales", domain: "exactsales.com" },
  { name: "Apollo", domain: "apollo.io" },
  { name: "Anthropic", domain: "anthropic.com" },
  { name: "OpenAI", domain: "openai.com" },
  { name: "Adobe", domain: "adobe.com" },
  { name: "Google Partner", domain: "google.com" },
  { name: "Meta Business Partner", domain: "meta.com" },
  { name: "HostGator", domain: "hostgator.com.br" },
  { name: "Make", domain: "make.com" },
  { name: "Vercel", domain: "vercel.com" },
  { name: "Salesforce", domain: "salesforce.com" },
  { name: "Trello", domain: "trello.com" },
  { name: "Bling", domain: "bling.com.br" },
  { name: "n8n", domain: "n8n.io" },
  { name: "Slack", domain: "slack.com" },
  { name: "ClickSing", domain: "clicksing.com" },
  { name: "Exact Sales", domain: "exactsales.com.br" },
  { name: "RD Station", domain: "rdstation.com" },
];

const publishableKey = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY;

const LogoItem = ({ logo }: { logo: Logo }) => {
  const logoUrl = `https://img.logo.dev/${logo.domain}?token=${encodeURIComponent(publishableKey)}&size=160&format=png`;

  return (
    <div className="flex h-14 w-32 shrink-0 items-center justify-center sm:h-16 sm:w-40">
      <img
        src={logoUrl}
        alt={`Logo ${logo.name}`}
        loading="lazy"
        width="160"
        height="64"
        className="h-10 w-full object-contain sm:h-12"
      />
    </div>
  );
};

const CTASection = ({ className }: CTASectionProps) => {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section
      className={
        className || "py-10 sm:py-14 bg-white border-y border-neutral-200"
      }
    >
      <div className="w-full">
        <p className="text-center text-accent text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-8">
          Tecnologias e ferramentas utilizadas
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
                className="flex items-center justify-center px-5 sm:px-8"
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
