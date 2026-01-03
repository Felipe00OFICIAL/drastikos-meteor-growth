import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin, Building2 } from "lucide-react";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/servicos", label: "Serviços" },
    { to: "/precos", label: "Preços" },
    { to: "/contato", label: "Contato" },
  ];

  const socialLinks = [
    { href: "https://www.instagram.com/drastikos/?next=%2F", icon: Instagram, label: "Instagram" },
    { href: "https://facebook.com/profile.php?id=61576940232710", icon: Facebook, label: "Facebook" },
    { href: "https://www.linkedin.com/company/drastikos/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" onClick={handleLinkClick}>
              <div className="text-3xl font-bold gradient-text inline-block mb-4">
                Drastikos
              </div>
            </Link>
            <p className="text-background/60 leading-relaxed mb-6">
              Transformando negócios através do marketing digital. Sua marca merece decolar.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-background mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    onClick={handleLinkClick} 
                    className="text-background/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-background mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-background/60">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="break-all">contato@drastikos.com.br</span>
              </li>
              <li className="flex items-center gap-3 text-background/60">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span>+55 (11) 9.8543-9284</span>
              </li>
              <li className="flex items-center gap-3 text-background/60">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <span>São Paulo, SP - Brasil</span>
              </li>
              <li className="flex items-center gap-3 text-background/60">
                <Building2 className="w-5 h-5 text-accent flex-shrink-0" />
                <span>CNPJ: 62.322.124/0001-40</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Extra */}
          <div>
            <h3 className="text-lg font-bold text-background mb-6">Horário de Atendimento</h3>
            <div className="space-y-3 text-background/60">
              <p>Segunda a Sexta</p>
              <p className="text-2xl font-bold text-accent">09:00 - 18:00</p>
              <p className="text-sm">Atendimento via WhatsApp 24h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/50">
            <p>© 2024 Drastikos - CNPJ: 62.322.124/0001-40. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-accent transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
