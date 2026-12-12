import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import logoAsset from "@/assets/drastikos-logo.png.asset.json";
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
  const [scrolled, setScrolled] = useState(false);

  // Fundo branco + borda só depois que a página rola.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    { id: "resultados", label: "Resultados" },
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

  const navItem =
    "px-3 py-2 rounded-md font-mono text-[12.5px] uppercase tracking-[0.05em] text-foreground/80 hover:text-foreground hover:bg-foreground/[0.04] whitespace-nowrap transition-colors";
  const mobileItem =
    "font-mono text-[15px] uppercase tracking-[0.05em] text-foreground/80 hover:text-foreground py-4 px-4 rounded-md border-b border-border text-left";

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled
          ? "bg-background/90 supports-[backdrop-filter]:bg-background/75 backdrop-blur-xl border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] h-16 lg:h-[72px] px-5 sm:px-8 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Link to="/" className="flex items-center justify-self-start" onClick={handleLogoClick} aria-label="Drastikos — página inicial">
          <img
            src={logoAsset.url}
            alt="Drastikos"
            className="h-7 w-auto dark:invert"
          />
        </Link>

        {/* Pílula central: links + CTA */}
        <nav className="hidden lg:flex items-center gap-1 rounded-xl bg-background border border-border p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]">
          <Link to="/" className={navItem} onClick={handleInicioClick}>
            Início
          </Link>
          {sectionLinks.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={navItem}
              onClick={(e) => handleSectionClick(e, section.id)}
            >
              {section.label}
            </a>
          ))}
          <button type="button" onClick={handleDiagnosticoClick} className={navItem}>
            Diagnóstico
          </button>
          <Link to="/sobre" className={navItem}>
            Sobre
          </Link>
          <Link to="/privacidade" className={`hidden xl:inline ${navItem}`}>
            Privacidade
          </Link>
          <Button size="sm" className="ml-1 h-9 px-4" onClick={handleWhatsAppClick}>
            Fale conosco
          </Button>
        </nav>

        <div className="hidden lg:flex items-center justify-self-end">
          <button
            onClick={toggle}
            className="p-2 rounded-md text-foreground/60 hover:text-foreground hover:bg-foreground/[0.05] transition-colors"
            aria-label={isDark ? "Modo claro" : "Modo escuro"}
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-1 justify-self-end">
          <button
            onClick={toggle}
            className="p-2 rounded-md text-foreground/60 hover:text-foreground"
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
                <BrandLogo />
                <nav className="flex flex-col mt-8">
                  {sectionLinks.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={mobileItem}
                      onClick={(e) => handleSectionClick(e, section.id)}
                    >
                      {section.label}
                    </a>
                  ))}
                  <button type="button" onClick={handleDiagnosticoClick} className={mobileItem}>
                    Diagnóstico
                  </button>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={mobileItem}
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
                  <Button className="w-full group" onClick={() => { handleWhatsAppClick(); closeMenu(); }}>
                    Solicitar diagnóstico
                    <ArrowUpRight className="btn-arrow" />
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
