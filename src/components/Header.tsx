import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import logoBlack from "@/assets/logo-black.jpg";
import { openWhatsApp } from "@/lib/tracking";
import { useTheme } from "@/hooks/use-theme";
import { ScrambleHover } from "@/components/ui/scramble-hover";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const { isDark, toggle } = useTheme();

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
    <header className="w-full fixed top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto sm:px-6 items-center justify-between px-[20px] flex flex-row py-[6px]">
        <Link to="/" className="flex items-center">
          <img
            src={isDark ? logoWhite : logoBlack}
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
            <Link key={link.to} to={link.to} className="text-foreground/70 hover:text-accent text-sm font-medium">
              <ScrambleHover>{link.label}</ScrambleHover>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            className="p-2 rounded-lg border border-border text-foreground/70 hover:text-foreground"
            aria-label={isDark ? "Modo claro" : "Modo escuro"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Button className="gradient-cta text-white border-0 font-semibold px-6" onClick={handleWhatsAppClick}>
            Começar Agora
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggle}
            className="p-2 rounded-lg border border-border text-foreground/70 hover:text-foreground"
            aria-label={isDark ? "Modo claro" : "Modo escuro"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="p-2 text-foreground" size="sm">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[400px] bg-background border-l border-border">
              <div className="flex flex-col h-full py-8">
                <nav className="flex flex-col gap-2 mt-8">
                  {navLinks.map((link) => (
                    <Link key={link.to} to={link.to} className="text-foreground/80 hover:text-accent text-xl font-medium py-4 px-4 rounded-lg" onClick={closeMenu}>
                      <ScrambleHover>{link.label}</ScrambleHover>
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                  <Button className="w-full gradient-cta text-white border-0 py-6 text-lg font-semibold" onClick={() => { handleWhatsAppClick(); closeMenu(); }}>
                    Começar Agora
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
