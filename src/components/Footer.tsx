import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, MapPin, Building2 } from "lucide-react";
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
      className="h-9 w-full object-contain sm:h-16"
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

  return (
    <footer className="bg-foreground text-white dark:bg-white dark:text-black">
      {/* Faixa de marcas: fica acima do rodapé, sobre superfície clara para que todas as logos, nas cores originais, fiquem legíveis nos dois temas */}
      <div className="bg-[#FAFAFB] pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="container-premium max-w-container">
          <p className="text-center eyebrow-premium text-charcoal font-semibold mb-6 sm:mb-8">
            A mesma tecnologia das grandes empresas. No seu escritório.
          </p>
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
      <div className="container-premium max-w-container py-8 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" onClick={handleLinkClick}>
              <div className="text-h3 font-extrabold text-white dark:text-black inline-block mb-4 font-display">
                Drastikos
              </div>
            </Link>
            <p className="text-body text-white/80 dark:text-black/80 mb-3">DRASTIKOS — Automação, IA e tráfego para escritórios de advocacia.</p>
            <p className="text-body font-semibold text-white dark:text-black mb-6">O tráfego traz o cliente. A automação fecha.</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-lg bg-white/10 dark:bg-black/10 flex items-center justify-center border border-white/10 dark:border-black/10" aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>


          <div>
            <h3 className="eyebrow-premium text-white dark:text-black mb-6 font-display">
              Serviços
            </h3>
            <ul className="space-y-3 text-body text-white/80 dark:text-black/80">
              <li><Link to="/automacao-juridica" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Automação jurídica</Link></li>
              <li><Link to="/marketing-juridico" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Marketing jurídico</Link></li>
              <li><Link to="/google-ads-para-advogados" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Google Ads para advogados</Link></li>
              <li><Link to="/sites-para-advogados" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Sites para advogados</Link></li>
              <li><Link to="/seo-para-advogados" onClick={handleLinkClick} className="hover:text-[#E8A23C]">SEO para advogados</Link></li>
              <li><Link to="/branding-juridico" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Branding jurídico</Link></li>
            </ul>
          </div>


          <div>
            <h3 className="eyebrow-premium text-white dark:text-black mb-6 font-display">
              Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-body text-white/80 dark:text-black/80"><Mail className="w-5 h-5 text-[#E8A23C] flex-shrink-0" /><span className="break-all">contato@drastikos.com.br</span></li>
              <li className="flex items-start gap-3 text-body text-white/80 dark:text-black/80"><MapPin className="w-5 h-5 text-[#E8A23C] flex-shrink-0 mt-0.5" /><span>Av. Brig. Luís Antônio, 2367 - São Paulo, SP</span></li>
              <li className="flex items-center gap-3 text-body text-white/80 dark:text-black/80"><Building2 className="w-5 h-5 text-[#E8A23C] flex-shrink-0" /><span>CNPJ: 62.322.124/0001-40</span></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow-premium text-white dark:text-black mb-6 font-display">
              Horário de Atendimento
            </h3>
            <div className="space-y-3 text-body text-white/80 dark:text-black/80">
              <p>Segunda a Sexta</p>
              <p className="text-h3 font-extrabold text-white dark:text-black">09:00 - 18:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 dark:border-black/10">
        <div className="container-premium max-w-container pt-6 pb-24 sm:pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-aux text-white/75 dark:text-black/80 pr-28 sm:pr-28">
            <p>© 2024 Drastikos - CNPJ: 62.322.124/0001-40. Todos os direitos reservados.</p>
            <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-1 sm:gap-6 text-body">
              <Link to="/privacidade" onClick={handleLinkClick} className="hover:text-[#E8A23C]">Política de Privacidade</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
