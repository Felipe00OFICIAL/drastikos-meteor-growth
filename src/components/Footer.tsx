
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin } from "lucide-react";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="text-primary-foreground bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {/* Links Úteis */}
          <div className="space-y-4 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-accent">Links Úteis</h3>
            <ul className="space-y-3">
              <li><Link to="/" onClick={handleLinkClick} className="hover:text-accent transition-colors text-sm sm:text-base">Início</Link></li>
              <li><Link to="/sobre" onClick={handleLinkClick} className="hover:text-accent transition-colors text-sm sm:text-base">Sobre Nós</Link></li>
              <li><Link to="/servicos" onClick={handleLinkClick} className="hover:text-accent transition-colors text-sm sm:text-base">Serviços</Link></li>
              <li><Link to="/precos" onClick={handleLinkClick} className="hover:text-accent transition-colors text-sm sm:text-base">Preços</Link></li>
              <li><Link to="/contato" onClick={handleLinkClick} className="hover:text-accent transition-colors text-sm sm:text-base">Contato</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-accent">Contato</h3>
            <div className="space-y-3">
              <p className="text-sm sm:text-base break-all">📧 contato@drastikos.com.br</p>
              <p className="text-sm sm:text-base">📱 +55 (11) 9.8543-9284</p>
              <p className="text-sm sm:text-base">📍 São Paulo, SP - Brasil</p>
              <p className="text-sm sm:text-base">🏢 CNPJ: 62.322.124/0001-40</p>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4 text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold text-accent">Redes Sociais</h3>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:gap-4 justify-center sm:justify-start lg:justify-start">
              <a href="https://www.instagram.com/drastikos/?next=%2F" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors text-sm sm:text-base justify-center sm:justify-start">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                Instagram
              </a>
              <a href="https://facebook.com/profile.php?id=61576940232710" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors text-sm sm:text-base justify-center sm:justify-start">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                Facebook
              </a>
              <a href="https://www.linkedin.com/company/drastikos/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors text-sm sm:text-base justify-center sm:justify-start">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="text-xl sm:text-2xl font-bold gradient-meteor bg-clip-text text-transparent">
            Drastikos
          </div>
          <div className="text-center lg:text-right">
            <p className="text-xs sm:text-sm opacity-90 mb-2">
              © 2024 Drastikos - CNPJ: 62.322.124/0001-40. Todos os direitos reservados.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs sm:text-sm justify-center lg:justify-end">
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
