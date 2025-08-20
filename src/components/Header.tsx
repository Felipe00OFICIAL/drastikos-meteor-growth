

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/754a94df-b521-4e15-8050-03c5c3091785.png" 
            alt="DRASTIKOS Logo" 
            className="h-12 md:h-16 object-contain hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-foreground hover:text-primary transition-colors">
            Início
          </Link>
          <Link to="/sobre" className="text-foreground hover:text-primary transition-colors">
            Sobre Nós
          </Link>
          <Link to="/servicos" className="text-foreground hover:text-primary transition-colors">
            Serviços
          </Link>
          <Link to="/precos" className="text-foreground hover:text-primary transition-colors">
            Preços
          </Link>
          <Link to="/contato" className="text-foreground hover:text-primary transition-colors">
            Contato
          </Link>
        </nav>

        {/* CTA Button */}
        <Button variant="default" className="hidden md:block gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300">
          Começar Agora
        </Button>

        {/* Mobile menu button */}
        <Button variant="ghost" className="md:hidden" size="sm">
          ☰
        </Button>
      </div>
    </header>
  );
};

export default Header;

