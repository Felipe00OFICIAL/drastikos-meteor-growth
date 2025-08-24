
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin } from "lucide-react";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="text-primary-foreground bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Links Úteis */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Links Úteis</h3>
            <ul className="space-y-2">
              <li><Link to="/" onClick={handleLinkClick} className="hover:text-accent transition-colors">Início</Link></li>
              <li><Link to="/sobre" onClick={handleLinkClick} className="hover:text-accent transition-colors">Sobre Nós</Link></li>
              <li><Link to="/servicos" onClick={handleLinkClick} className="hover:text-accent transition-colors">Serviços</Link></li>
              <li><Link to="/precos" onClick={handleLinkClick} className="hover:text-accent transition-colors">Preços</Link></li>
              <li><Link to="/contato" onClick={handleLinkClick} className="hover:text-accent transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Contato</h3>
            <div className="space-y-2">
              <p>📧 contato@drastikos.com.br</p>
              <p>📱 +55 (11) 9.8543-9284</p>
              <p>📍 São Paulo, SP - Brasil</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Newsletter</h3>
            <p className="text-sm opacity-90">Receba dicas de marketing direto no seu e-mail</p>
            <div className="flex gap-2">
              <Input placeholder="Seu e-mail" className="bg-primary-foreground text-primary" />
              <Button variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Inscrever-se
              </Button>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Redes Sociais</h3>
            <div className="flex gap-4 mb-4">
              <a 
                href="https://instagram.com/drastikos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
              <a 
                href="https://facebook.com/drastikos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Facebook className="w-5 h-5" />
                Facebook
              </a>
              <a 
                href="https://linkedin.com/company/drastikos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-accent rounded"></span>
                <span>Google Partner</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-accent rounded"></span>
                <span>Meta Business</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-2xl font-bold gradient-meteor bg-clip-text text-transparent mb-4 md:mb-0">
            Drastikos
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm opacity-90 mb-2">
              © 2024 Drastikos. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 text-sm">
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
