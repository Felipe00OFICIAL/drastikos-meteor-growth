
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
    <header className="w-full bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/754a94df-b521-4e15-8050-03c5c3091785.png" 
            alt="DRASTIKOS Logo" 
            className="h-10 sm:h-12 md:h-14 lg:h-18 object-contain hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          <Link to="/" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
            Início
          </Link>
          <Link to="/sobre" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
            Sobre Nós
          </Link>
          <Link to="/servicos" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
            Serviços
          </Link>
          <Link to="/precos" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
            Preços
          </Link>
          <Link to="/contato" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
            Contato
          </Link>
        </nav>

        {/* CTA Button */}
        <Button 
          variant="default" 
          className="hidden lg:block gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300 text-sm xl:text-base px-4 xl:px-6"
          onClick={handleWhatsAppClick}
        >
          Começar Agora
        </Button>

        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="lg:hidden p-2" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[350px]">
            <nav className="flex flex-col space-y-6 mt-8">
              <Link 
                to="/" 
                className="text-foreground hover:text-primary transition-colors text-lg py-3 border-b border-border"
                onClick={closeMenu}
              >
                Início
              </Link>
              <Link 
                to="/sobre" 
                className="text-foreground hover:text-primary transition-colors text-lg py-3 border-b border-border"
                onClick={closeMenu}
              >
                Sobre Nós
              </Link>
              <Link 
                to="/servicos" 
                className="text-foreground hover:text-primary transition-colors text-lg py-3 border-b border-border"
                onClick={closeMenu}
              >
                Serviços
              </Link>
              <Link 
                to="/precos" 
                className="text-foreground hover:text-primary transition-colors text-lg py-3 border-b border-border"
                onClick={closeMenu}
              >
                Preços
              </Link>
              <Link 
                to="/contato" 
                className="text-foreground hover:text-primary transition-colors text-lg py-3 border-b border-border"
                onClick={closeMenu}
              >
                Contato
              </Link>
              <Button 
                variant="default" 
                className="gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300 mt-8 py-4 text-lg font-semibold"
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
