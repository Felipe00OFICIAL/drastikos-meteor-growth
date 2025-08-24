
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284"; // Número sem formatação
    const message = encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da Drastikos.");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/754a94df-b521-4e15-8050-03c5c3091785.png" 
            alt="DRASTIKOS Logo" 
            className="h-14 md:h-18 object-contain hover:opacity-90 transition-opacity"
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
        <Button 
          variant="default" 
          className="hidden md:block gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300"
          onClick={handleWhatsAppClick}
        >
          Começar Agora
        </Button>

        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col space-y-4 mt-8">
              <Link 
                to="/" 
                className="text-foreground hover:text-primary transition-colors text-lg py-2"
                onClick={closeMenu}
              >
                Início
              </Link>
              <Link 
                to="/sobre" 
                className="text-foreground hover:text-primary transition-colors text-lg py-2"
                onClick={closeMenu}
              >
                Sobre Nós
              </Link>
              <Link 
                to="/servicos" 
                className="text-foreground hover:text-primary transition-colors text-lg py-2"
                onClick={closeMenu}
              >
                Serviços
              </Link>
              <Link 
                to="/precos" 
                className="text-foreground hover:text-primary transition-colors text-lg py-2"
                onClick={closeMenu}
              >
                Preços
              </Link>
              <Link 
                to="/contato" 
                className="text-foreground hover:text-primary transition-colors text-lg py-2"
                onClick={closeMenu}
              >
                Contato
              </Link>
              <Button 
                variant="default" 
                className="gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300 mt-6"
                onClick={() => {
                  handleWhatsAppClick();
                  closeMenu();
                }}
              >
                Começar Agora
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
