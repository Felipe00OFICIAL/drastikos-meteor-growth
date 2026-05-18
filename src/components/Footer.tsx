import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin, Building2 } from "lucide-react";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0 });
  };

  const quickLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/servicos", label: "Serviços" },
    { to: "/portfolio", label: "Portfólio" },
    { to: "/precos", label: "Investimento" },
    { to: "/contato", label: "Contato" },
    { to: "/privacidade", label: "Privacidade" },
  ];

  const socialLinks = [
    { href: "https://www.instagram.com/drastikos/?next=%2F", icon: Instagram, label: "Instagram" },
    { href: "https://facebook.com/profile.php?id=61576940232710", icon: Facebook, label: "Facebook" },
    { href: "https://www.linkedin.com/company/drastikos/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-white dark:bg-white dark:text-black">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" onClick={handleLinkClick}>
              <div className="text-3xl font-bold text-white dark:text-black inline-block mb-4 font-display">
                Drastikos
              </div>
            </Link>
            <p className="text-white/80 dark:text-black/80 leading-relaxed mb-6 text-sm">Transformando negócios através do marketing digital. Sua marca merece decolar.</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 dark:bg-black/10 flex items-center justify-center border border-white/10 dark:border-black/10" aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white dark:text-black mb-6 font-display">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={handleLinkClick} className="text-white/80 dark:text-black/80 hover:text-accent text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white dark:text-black mb-6 font-display">
              Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/80 dark:text-black/80 text-sm"><Mail className="w-5 h-5 text-accent flex-shrink-0" /><span className="break-all">contato@drastikos.com.br</span></li>
              <li className="flex items-center gap-3 text-white/80 dark:text-black/80 text-sm"><Phone className="w-5 h-5 text-accent flex-shrink-0" /><span>+55 (11) 9.6543-9284</span></li>
              <li className="flex items-start gap-3 text-white/80 dark:text-black/80 text-sm"><MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" /><span>Av. Brig. Luís Antônio, 2367 - São Paulo, SP</span></li>
              <li className="flex items-center gap-3 text-white/80 dark:text-black/80 text-sm"><Building2 className="w-5 h-5 text-accent flex-shrink-0" /><span>CNPJ: 62.322.124/0001-40</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white dark:text-black mb-6 font-display">
              Horário de Atendimento
            </h3>
            <div className="space-y-3 text-white/80 dark:text-black/80 text-sm">
              <p>Segunda a Sexta</p>
              <p className="text-2xl font-bold text-accent">09:00 - 18:00</p>
              <p>Atendimento via WhatsApp 24h</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 dark:border-black/10">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/75 dark:text-black/80">
            <p>© 2024 Drastikos - CNPJ: 62.322.124/0001-40. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link to="/privacidade" onClick={handleLinkClick} className="hover:text-accent">Política de Privacidade</Link>
              <a href="#">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
