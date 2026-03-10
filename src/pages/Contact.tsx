import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, Clock, Building2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import contatoBg from "@/assets/contato-bg.png";

const Contact = () => {
  return <div className="min-h-screen bg-background">
      <Header />
      
      <main className="relative pt-32 pb-16 overflow-hidden">
        {/* Background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${contatoBg})` }}
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
        
        <div className="container mx-auto px-4 relative z-10">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Entre em Contato
          </h1>
          
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Informações de contato centralizadas */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Vamos conversar sobre seu projeto
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Nossa equipe está pronta para entender suas necessidades e criar a estratégia perfeita para sua empresa.
              </p>
            </div>

            {/* Cards de contato */}
            <div className="space-y-6">
              {/* WhatsApp */}
              <Card className="border-l-4 border-l-green-500 hover:shadow-elegant transition-all duration-300">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">WhatsApp</h3>
                    <p className="text-muted-foreground">(11) 9.6543-9284</p>
                  </div>
                </CardContent>
              </Card>

              {/* E-mail */}
              <Card className="border-l-4 border-l-blue-500 hover:shadow-elegant transition-all duration-300">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">E-mail</h3>
                    <p className="text-muted-foreground">contato@drastikos.com</p>
                  </div>
                </CardContent>
              </Card>

              {/* Horário */}
              <Card className="border-l-4 border-l-primary hover:shadow-elegant transition-all duration-300">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Horário</h3>
                    <p className="text-muted-foreground">Segunda à Sexta, 9h às 18h</p>
                  </div>
                </CardContent>
              </Card>

              {/* CNPJ */}
              <Card className="border-l-4 border-l-accent hover:shadow-elegant transition-all duration-300">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">CNPJ</h3>
                    <p className="text-muted-foreground">62.322.124/0001-40</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CTA centralizado */}
            
          </div>
        </div>
        </div>
      </main>

      <Footer />
    </div>;
};

export default Contact;
