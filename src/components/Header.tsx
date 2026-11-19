import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import drastikosLogo from "@/assets/drastikos-logo.png.asset.json";
import { openWhatsApp } from "@/lib/tracking";
import { openLeadForm } from "@/lib/lead-form-modal";
import { trackCTAClick } from "@/lib/tracking";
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
    { id: "cases", label: "Resultados" },
  ];

  // "Diagnóstico" abre o pop-up do formulário (a seção própria foi retirada da Home).
  const handleDiagnosticoClick = () => {
    closeMenu();
    trackCTAClick("menu_diagnostico");
    openLeadForm();
  };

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
    <header className="w-full fixed top-0 z-50 px-3 sm:px-6 pt-3">
      <div className="mx-auto max-w-[1500px] h-16 lg:h-[72px] items-center justify-between flex flex-row gap-4 pl-5 lg:pl-7 pr-2 lg:pr-3 rounded-full border border-foreground/10 bg-background/95 supports-[backdrop-filter]:bg-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_40px_-20px_hsl(var(--charcoal)/0.35)]">
        <Link to="/" className="flex items-center" onClick={handleLogoClick}>
          <img
            src={drastikosLogo.url}
            alt="DRASTIKOS Logo"
            loading="eager"
            decoding="async"
            {...({ fetchpriority: "high" } as Record<string, string>)}
            width={190}
            height={89}
            className="h-10 sm:h-11 lg:h-14 w-auto object-contain dark:invert"
            style={{ aspectRatio: "1900/886" }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          <Link
            to="/"
            className="text-foreground/70 hover:text-gold text-[15px] xl:text-base font-semibold whitespace-nowrap"
            onClick={handleInicioClick}
          >
            Início
          </Link>
          {sectionLinks.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-foreground/70 hover:text-gold text-[15px] xl:text-base font-semibold whitespace-nowrap"
              onClick={(e) => handleSectionClick(e, section.id)}
            >
              {section.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleDiagnosticoClick}
            className="text-foreground/70 hover:text-gold text-[15px] xl:text-base font-semibold whitespace-nowrap"
          >
            Diagnóstico
          </button>
          <Link
            to="/sobre"
            className="text-foreground/70 hover:text-gold text-[15px] xl:text-base font-semibold whitespace-nowrap"
          >
            Sobre
          </Link>
          <Link
            to="/privacidade"
            className="hidden xl:inline text-foreground/70 hover:text-gold text-[15px] xl:text-base font-semibold whitespace-nowrap"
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

          <Button className="rounded-full bg-gold-stripe text-charcoal hover:brightness-110 border-0 font-bold h-[46px] px-6 text-[15px]" onClick={handleWhatsAppClick}>
            Fale com a Drastikos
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
                      className="text-foreground/80 hover:text-gold text-xl font-semibold py-4 px-4 rounded-lg"
                      onClick={(e) => handleSectionClick(e, section.id)}
                    >
                      {section.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={handleDiagnosticoClick}
                    className="text-foreground/80 hover:text-gold text-xl font-semibold py-4 px-4 rounded-lg text-left"
                  >
                    Diagnóstico
                  </button>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="text-foreground/80 hover:text-gold text-xl font-semibold py-4 px-4 rounded-lg"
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
                  <Button className="w-full bg-gold-stripe text-charcoal border-0 font-bold" onClick={() => { handleWhatsAppClick(); closeMenu(); }}>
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
