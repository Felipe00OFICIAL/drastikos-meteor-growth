import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin, Building2 } from "lucide-react";
import { TextScramble } from "@/components/ui/text-scramble";
import { ScrambleHover } from "@/components/ui/scramble-hover";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0 });
  };

  const quickLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/servicos", label: "Serviços" },
    { to: "/portfolio", label: "Portfólio" },
    { to: "/precos", label: "Preços" },
    { to: "/contato", label: "Contato" },
  ];

  const socialLinks = [
    { href: "https://www.instagram.com/drastikos/?next=%2F", icon: Instagram, label: "Instagram" },
    { href: "https://facebook.com/profile.php?id=61576940232710", icon: Facebook, label: "Facebook" },
    { href: "https://www.linkedin.com/company/drastikos/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-white dark:bg-white dark:text-black">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" onClick={handleLinkClick}>
              <TextScramble as="div" className="text-3xl font-bold text-white dark:text-black inline-block mb-4 font-display" duration={1} speed={0.04}>
                Drastikos
              </TextScramble>
            </Link>
            <p className="text-white/50 dark:text-black/60 leading-relaxed mb-6 text-sm">Transformando negócios através do marketing digital. Sua marca merece decolar.</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 dark:bg-black/10 flex items-center justify-center border border-white/10 dark:border-black/10" aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <TextScramble as="h3" className="text-lg font-bold text-white dark:text-black mb-6 font-display" duration={0.8}>
              Links Rápidos
            </TextScramble>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={handleLinkClick} className="text-white/50 dark:text-black/60 hover:text-accent text-sm">
                    <ScrambleHover>{link.label}</ScrambleHover>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <TextScramble as="h3" className="text-lg font-bold text-white dark:text-black mb-6 font-display" duration={0.8}>
              Contato
            </TextScramble>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/50 dark:text-black/60 text-sm"><Mail className="w-5 h-5 text-accent flex-shrink-0" /><span className="break-all">contato@drastikos.com.br</span></li>
              <li className="flex items-center gap-3 text-white/50 dark:text-black/60 text-sm"><Phone className="w-5 h-5 text-accent flex-shrink-0" /><span>+55 (11) 9.8543-9284</span></li>
              <li className="flex items-start gap-3 text-white/50 dark:text-black/60 text-sm"><MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" /><span>Av. Brig. Luís Antônio, 2367 - São Paulo, SP</span></li>
              <li className="flex items-center gap-3 text-white/50 dark:text-black/60 text-sm"><Building2 className="w-5 h-5 text-accent flex-shrink-0" /><span>CNPJ: 62.322.124/0001-40</span></li>
            </ul>
          </div>

          <div>
            <TextScramble as="h3" className="text-lg font-bold text-white dark:text-black mb-6 font-display" duration={0.8}>
              Horário de Atendimento
            </TextScramble>
            <div className="space-y-3 text-white/50 dark:text-black/60 text-sm">
              <p>Segunda a Sexta</p>
              <p className="text-2xl font-bold text-accent">09:00 - 18:00</p>
              <p>Atendimento via WhatsApp 24h</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 dark:border-black/10">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/40 dark:text-black/60">
            <p>© 2024 Drastikos - CNPJ: 62.322.124/0001-40. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#">Política de Privacidade</a>
              <a href="#">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
