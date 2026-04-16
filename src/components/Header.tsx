import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import { openWhatsApp } from "@/lib/tracking";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const handleWhatsAppClick = () => {
    openWhatsApp("Olá! Gostaria de saber mais sobre os serviços da Drastikos.", "header_cta");
  };

  const navLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/servicos", label: "Serviços" },
    { to: "/portfolio", label: "Portfólio" },
    { to: "/precos", label: "Preços" },
    { to: "/contato", label: "Contato" },
  ];

  return (
    <header className="w-full fixed top-0 z-50 bg-void-900 border-b border-white/5">
      <div className="container mx-auto sm:px-6 items-center justify-between px-[20px] flex flex-row py-[6px]">
        <Link to="/" className="flex items-center">
          <img
            src={logoWhite}
            alt="DRASTIKOS Logo"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            width={140}
            height={56}
            className="h-10 sm:h-12 lg:h-14 object-contain"
            style={{ aspectRatio: "2.5/1" }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-white/70 hover:text-accent text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          className="hidden lg:flex gradient-cta text-white border-0 font-semibold px-6"
          onClick={handleWhatsAppClick}
        >
          Começar Agora
        </Button>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="lg:hidden p-2 text-white hover:bg-white/10" size="sm">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-[400px] gradient-hero border-l border-white/10">
            <div className="flex flex-col h-full py-8">
              <nav className="flex flex-col gap-2 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-white/80 hover:text-accent text-xl font-medium py-4 px-4 rounded-lg"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto">
                <Button
                  className="w-full gradient-cta text-white border-0 py-6 text-lg font-semibold"
                  onClick={() => { handleWhatsAppClick(); closeMenu(); }}
                >
                  Começar Agora
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
