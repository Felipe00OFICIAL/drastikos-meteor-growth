import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, MapPin, Building2, Plug } from "lucide-react";
import logoRodape from "@/assets/drastikos-logo-rodape.png.asset.json";
import { LOGOS, logoDevUrl, type Logo } from "@/lib/partnerLogos";

const LogoItem = ({ logo }: { logo: Logo }) => (
  <div className="flex h-16 w-28 shrink-0 items-center justify-center sm:h-24 sm:w-52">
    <img
      src={logoDevUrl(logo.domain, false)}
      alt={`Logo ${logo.name}`}
      loading="eager"
      decoding="async"
      width="256"
      height="102"
      className="h-9 w-full object-contain sm:h-14 grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100"
    />
  </div>
);

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0 });
  };


  const socialLinks = [
    { href: "https://www.instagram.com/drastikos/?next=%2F", icon: Instagram, label: "Instagram" },
    { href: "https://facebook.com/profile.php?id=61576940232710", icon: Facebook, label: "Facebook" },
    { href: "https://www.linkedin.com/company/drastikos/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
  ];

  const linkCls = "text-[14px] text-white/55 hover:text-white transition-colors";
  const colTitle = "font-heading text-[15px] font-medium tracking-[-0.01em] text-white mb-5";

  return (
    <footer className="relative overflow-hidden bg-[#110E26] text-white">
      {/* Brilho iridescente da logo no fundo do rodapé */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 top-auto h-[70%]"
        style={{
          background:
            "radial-gradient(45% 60% at 12% 100%, rgba(91,79,224,.32) 0%, transparent 70%), radial-gradient(40% 55% at 60% 110%, rgba(58,169,196,.22) 0%, transparent 70%), radial-gradient(35% 50% at 95% 90%, rgba(183,107,214,.24) 0%, transparent 70%)",
        }}
      />
      {/* Faixa de integrações: superfície clara para as logos ficarem legíveis */}
      <div className="relative bg-[image:var(--gradient-iris-soft)] border-t border-border pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="container-premium max-w-container">
          <div className="flex flex-col items-center gap-3 text-center mb-8 sm:mb-10">
            <p className="eyebrow-premium">
              <Plug className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
              Integrações
            </p>
            <p className="font-heading text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-medium tracking-[-0.035em] text-foreground max-w-[22ch]">
              A mesma tecnologia das grandes empresas. No seu escritório.
            </p>
          </div>
          <div
            className="relative overflow-hidden group"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)",
            }}
          >
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
              {[...LOGOS, ...LOGOS].map((logo, i) => (
                <div
                  key={`${logo.name}-${i}`}
                  className="flex items-center justify-center px-3 sm:px-10"
                >
                  <LogoItem logo={logo} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative container-premium max-w-container py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-0">
          <div className="lg:pr-14 lg:border-r lg:border-white/10">
            <Link to="/" onClick={handleLinkClick} aria-label="Drastikos — página inicial" className="inline-block mb-5">
              <img
                src={logoRodape.url}
                alt="Drastikos"
                width="1860"
                height="435"
                className="h-9 w-auto sm:h-11"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-white/60 max-w-[44ch] mb-2">
              Automação, IA e tráfego pago para escritórios de advocacia.
            </p>
            <p className="text-[14px] font-medium text-white mb-7">O tráfego traz o cliente. A automação fecha.</p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:pl-14">
            <div>
              <h3 className={colTitle}>Serviços</h3>
              <ul className="space-y-3">
                <li><Link to="/automacao-juridica" onClick={handleLinkClick} className={linkCls}>Automação jurídica</Link></li>
                <li><Link to="/marketing-juridico" onClick={handleLinkClick} className={linkCls}>Marketing jurídico</Link></li>
                <li><Link to="/google-ads-para-advogados" onClick={handleLinkClick} className={linkCls}>Google Ads para advogados</Link></li>
                <li><Link to="/sites-para-advogados" onClick={handleLinkClick} className={linkCls}>Sites para advogados</Link></li>
                <li><Link to="/seo-para-advogados" onClick={handleLinkClick} className={linkCls}>SEO para advogados</Link></li>
                <li><Link to="/branding-juridico" onClick={handleLinkClick} className={linkCls}>Branding jurídico</Link></li>
              </ul>
            </div>

            <div>
              <h3 className={colTitle}>Contato</h3>
              <ul className="space-y-3 text-[14px] text-white/55">
                <li className="flex items-start gap-2.5"><Mail className="w-4 h-4 mt-0.5 shrink-0 text-white/40" /><span className="break-all">contato@drastikos.com.br</span></li>
                <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/40" /><span>Av. Brig. Luís Antônio, 2367 - São Paulo, SP</span></li>
                <li className="flex items-start gap-2.5"><Building2 className="w-4 h-4 mt-0.5 shrink-0 text-white/40" /><span>CNPJ: 62.322.124/0001-40</span></li>
              </ul>
            </div>

            <div>
              <h3 className={colTitle}>Atendimento</h3>
              <div className="space-y-2 text-[14px] text-white/55">
                <p>Segunda a sexta</p>
                <p className="font-mono text-[15px] text-white">09:00 — 18:00</p>
              </div>
              <h3 className={`${colTitle} mt-8`}>Legal</h3>
              <Link to="/privacidade" onClick={handleLinkClick} className={linkCls}>Política de Privacidade</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-premium max-w-container pt-6 pb-24 sm:pb-6">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.05em] text-white/45 sm:pr-28">
            © {new Date().getFullYear()} Drastikos · CNPJ 62.322.124/0001-40 · Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
