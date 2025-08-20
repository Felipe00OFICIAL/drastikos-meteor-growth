import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, Mail, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Entre em Contato
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pronto para revolucionar seu marketing? Fale conosco agora!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Informações de contato */}
          <div className="space-y-8">
            <div>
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
            </div>

            {/* CTA adicional */}
            <div className="bg-gradient-primary rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Consultoria Gratuita</h3>
              <p className="mb-4 opacity-90">
                Agende uma conversa sem compromisso e descubra como podemos impulsionar seu negócio.
              </p>
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Agendar Agora
              </Button>
            </div>
          </div>

          {/* Formulário de contato */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl">Envie sua Mensagem</CardTitle>
              <CardDescription>
                Preencha o formulário e entraremos em contato em até 2 horas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nome*</Label>
                  <Input id="firstName" placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Sobrenome*</Label>
                  <Input id="lastName" placeholder="Seu sobrenome" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">E-mail*</Label>
                <Input id="email" type="email" placeholder="seu@email.com" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone*</Label>
                <Input id="phone" placeholder="(11) 9.9999-9999" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company">Empresa</Label>
                <Input id="company" placeholder="Nome da sua empresa" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Mensagem*</Label>
                <Textarea 
                  id="message" 
                  placeholder="Conte-nos sobre seu projeto e objetivos..."
                  className="min-h-[120px]"
                />
              </div>
              
              <Button className="w-full bg-gradient-primary text-white hover:opacity-90" size="lg">
                Enviar Mensagem
              </Button>
              
              <p className="text-sm text-muted-foreground text-center">
                Seus dados estão protegidos e não serão compartilhados com terceiros.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;