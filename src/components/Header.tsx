import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284";
    const message = encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da Drastikos.");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const navLinks = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "Sobre Nós" },
    { to: "/servicos", label: "Serviços" },
    { to: "/precos", label: "Preços" },
    { to: "/contato", label: "Contato" },
  ];

  return (
    <header 
      className={`w-full fixed top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-void-900/95 backdrop-blur-xl border-b border-white/5 shadow-elegant" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src={isHomePage ? logoWhite : "/lovable-uploads/754a94df-b521-4e15-8050-03c5c3091785.png"} 
            alt="DRASTIKOS Logo" 
            className="h-10 sm:h-12 lg:h-14 object-contain hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.to}
              to={link.to} 
              className="text-white/70 hover:text-accent transition-colors text-sm font-medium relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Button 
          className="hidden lg:flex gradient-cta text-white border-0 shadow-glow hover:shadow-ignition transition-all duration-300 font-semibold px-6"
          onClick={handleWhatsAppClick}
        >
          Começar Agora
        </Button>

        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="lg:hidden p-2 text-white hover:bg-white/10" size="sm">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-[400px] gradient-hero border-l border-white/10">
            <div className="flex flex-col h-full py-8">
              <nav className="flex flex-col gap-2 mt-8">
                {navLinks.map((link, index) => (
                  <Link 
                    key={link.to}
                    to={link.to} 
                    className="text-white/80 hover:text-accent transition-colors text-xl font-medium py-4 px-4 rounded-lg hover:bg-white/5"
                    onClick={closeMenu}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              <div className="mt-auto">
                <Button 
                  className="w-full gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 py-6 text-lg font-semibold"
                  onClick={() => {
                    handleWhatsAppClick();
                    closeMenu();
                  }}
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