interface CTASectionProps {
  className?: string;
}

type Logo = { name: string; slug?: string };

const LOGOS: Logo[] = [
  { name: "Anthropic", slug: "anthropic" },
  { name: "OpenAI", slug: "openai" },
  { name: "Adobe", slug: "adobe" },
  { name: "Google Partner", slug: "google" },
  { name: "Meta Business Partner", slug: "meta" },
  { name: "HostGator" },
  { name: "Make", slug: "make" },
  { name: "Vercel", slug: "vercel" },
  { name: "Salesforce", slug: "salesforce" },
  { name: "Trello", slug: "trello" },
  { name: "Bling" },
  { name: "n8n", slug: "n8n" },
  { name: "Google Meet", slug: "googlemeet" },
  { name: "Slack", slug: "slack" },
  { name: "Clicksign" },
  { name: "Exact Sales" },
  { name: "Apollo", slug: "apollographql" },
];

const LogoItem = ({ logo }: { logo: Logo }) => {
  if (!logo.slug) {
    return (
      <span className="text-neutral-700 font-semibold text-lg sm:text-xl whitespace-nowrap tracking-tight">
        {logo.name}
      </span>
    );
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${logo.slug}/262626`}
      alt={logo.name}
      loading="lazy"
      className="h-8 sm:h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
      onError={(e) => {
        const el = e.currentTarget;
        const span = document.createElement("span");
        span.className = "text-neutral-700 font-semibold text-lg sm:text-xl whitespace-nowrap tracking-tight";
        span.textContent = logo.name;
        el.replaceWith(span);
      }}
    />
  );
};

const CTASection = ({ className }: CTASectionProps) => {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section className={className || "py-10 sm:py-14 bg-white border-y border-neutral-200"}>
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
                className="flex items-center justify-center px-8 sm:px-12 shrink-0"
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
