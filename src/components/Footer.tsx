import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Links Úteis */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Links Úteis</h3>
            <ul className="space-y-2">
              <li><a href="#inicio" className="hover:text-accent transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-accent transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-accent transition-colors">Serviços</a></li>
              <li><a href="#precos" className="hover:text-accent transition-colors">Preços</a></li>
              <li><a href="#contato" className="hover:text-accent transition-colors">Contato</a></li>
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
              <Input 
                placeholder="Seu e-mail" 
                className="bg-primary-foreground text-primary"
              />
              <Button variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Inscrever-se
              </Button>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-accent">Redes Sociais</h3>
            <div className="flex gap-4 mb-4">
              <a href="#" className="hover:text-accent transition-colors">📷 Instagram</a>
              <a href="#" className="hover:text-accent transition-colors">📘 Facebook</a>
              <a href="#" className="hover:text-accent transition-colors">💼 LinkedIn</a>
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