interface CTASectionProps {
  className?: string;
}

type Logo = { name: string; domain: string };

const LOGOS: Logo[] = [
  { name: "Anthropic", domain: "anthropic.com" },
  { name: "OpenAI", domain: "openai.com" },
  { name: "Adobe", domain: "adobe.com" },
  { name: "Google Partner", domain: "google.com" },
  { name: "Meta Business Partner", domain: "meta.com" },
  { name: "HostGator", domain: "hostgator.com" },
  { name: "Make", domain: "make.com" },
  { name: "Vercel", domain: "vercel.com" },
  { name: "Salesforce", domain: "salesforce.com" },
  { name: "Trello", domain: "trello.com" },
  { name: "Bling", domain: "bling.com.br" },
  { name: "n8n", domain: "n8n.io" },
  { name: "Google Meet", domain: "meet.google.com" },
  { name: "Slack", domain: "slack.com" },
  { name: "Clicksign", domain: "clicksign.com" },
  { name: "Exact Sales", domain: "exactsales.com.br" },
  { name: "Apollo", domain: "apollo.io" },
];

const LogoItem = ({ logo }: { logo: Logo }) => (
  <div className="flex items-center justify-center h-16 w-40 shrink-0">
    <img
      src={`https://logo.clearbit.com/${logo.domain}?size=200`}
      alt={`${logo.name} logo`}
      loading="lazy"
      className="max-h-14 max-w-full w-auto object-contain"
      onError={(e) => {
        const el = e.currentTarget;
        const span = document.createElement("span");
        span.className =
          "text-neutral-800 font-semibold text-lg whitespace-nowrap tracking-tight";
        span.textContent = logo.name;
        el.replaceWith(span);
      }}
    />
  </div>
);

const CTASection = ({ className }: CTASectionProps) => {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section
      className={
        className || "py-10 sm:py-14 bg-white border-y border-neutral-200"
      }
    >
      <div className="w-full">
        <p className="text-center text-neutral-500 text-xs sm:text-sm uppercase tracking-[0.25em] mb-8">
          Parceiros e Ferramentas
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
                className="flex items-center justify-center px-8 sm:px-10"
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
