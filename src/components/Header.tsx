import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import logoBlack from "@/assets/logo-black.jpg";
import { openWhatsApp } from "@/lib/tracking";
import { useTheme } from "@/hooks/use-theme";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const { isDark, toggle } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleInicioClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleWhatsAppClick = () => {
    openWhatsApp("Olá! Quero solicitar um diagnóstico estratégico para o meu escritório.", "header_cta");
  };

  const navLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/privacidade", label: "Privacidade" },
  ];

  // Âncoras das seções da página inicial.
  const sectionLinks = [
    { id: "solucoes", label: "Soluções" },
    { id: "cases", label: "Cases" },
    { id: "metodologia", label: "Metodologia" },
    { id: "conteudos", label: "Conteúdos" },
    { id: "contato", label: "Contato" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  };

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    closeMenu();
    if (isHome) {
      scrollToSection(id);
      return;
    }
    // Vem de outra página: volta para a inicial e rola quando a seção montar.
    navigate("/");
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (scrollToSection(id) || tries > 25) window.clearInterval(timer);
    }, 120);
  };

  return (
    <header className="w-full fixed top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto sm:px-6 items-center justify-between px-[20px] flex flex-row py-[6px]">
        <Link to="/" className="flex items-center" onClick={handleLogoClick}>
          <img
            src={isDark ? logoWhite : logoBlack}
            alt="DRASTIKOS Logo"
            loading="eager"
            decoding="async"
            {...({ fetchpriority: "high" } as Record<string, string>)}
            width={140}
            height={56}
            className="h-10 sm:h-12 lg:h-14 object-contain"
            style={{ aspectRatio: "2.5/1" }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
          <Link
            to="/"
            className="text-foreground/70 hover:text-[#E8A23C] text-sm font-medium"
            onClick={handleInicioClick}
          >
            Início
          </Link>
          {sectionLinks.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-foreground/70 hover:text-[#E8A23C] text-sm font-medium"
              onClick={(e) => handleSectionClick(e, section.id)}
            >
              {section.label}
            </a>
          ))}
          <Link
            to="/sobre"
            className="text-foreground/70 hover:text-[#E8A23C] text-sm font-medium"
          >
            Sobre Nós
          </Link>
          <Link
            to="/privacidade"
            className="hidden xl:inline text-foreground/70 hover:text-[#E8A23C] text-sm font-medium"
          >
            Privacidade
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            className="p-2 rounded-lg border border-border text-foreground/70 hover:text-foreground"
            aria-label={isDark ? "Modo claro" : "Modo escuro"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Button className="bg-gold-stripe text-white border-0 font-semibold px-6" onClick={handleWhatsAppClick}>
            Solicitar diagnóstico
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
              <Button variant="ghost" className="p-2 text-foreground" size="sm" aria-label="Abrir menu de navegação">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[400px] bg-background border-l border-border">
              <div className="flex flex-col h-full py-8">
                <nav className="flex flex-col gap-2 mt-8">
                  {sectionLinks.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-foreground/80 hover:text-[#E8A23C] text-xl font-medium py-4 px-4 rounded-lg"
                      onClick={(e) => handleSectionClick(e, section.id)}
                    >
                      {section.label}
                    </a>
                  ))}
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="text-foreground/80 hover:text-[#E8A23C] text-xl font-medium py-4 px-4 rounded-lg"
                      onClick={(e) => {
                        if (link.label === "Início" && !isHome) {
                          e.preventDefault();
                        }
                        closeMenu();
                        if (link.label === "Início" && !isHome) {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                  <Button className="w-full bg-gold-stripe text-white border-0 py-6 text-lg font-semibold" onClick={() => { handleWhatsAppClick(); closeMenu(); }}>
                    Solicitar diagnóstico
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
