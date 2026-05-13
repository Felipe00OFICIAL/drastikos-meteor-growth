import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { MessageCircle, Mail, Clock, Building2, Instagram, Facebook, Linkedin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import contatoBg from "@/assets/contato-bg.png";
import OptimizedImage from "@/components/OptimizedImage";
import { AuroraBackground } from "@/components/ui/aurora-background";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Contato Drastikos | Fale com Nossa Agência de Marketing" description="Fale com a Drastikos pelo WhatsApp ou e-mail e receba uma consultoria estratégica gratuita para o seu negócio." path="/contato" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />

        <main className="relative pt-32 pb-16 overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Entre em Contato</h1>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">Vamos conversar sobre seu projeto</h2>
                  <p className="text-lg text-muted-foreground mb-8">Nossa equipe está pronta para entender suas necessidades e criar a estratégia perfeita para sua empresa.</p>
                </div>

                <div className="space-y-6">
                  <Card className="border-l-4 border-l-green-500 bg-background/80">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full"><MessageCircle className="w-6 h-6 text-green-600" /></div>
                      <div><h3 className="font-semibold text-foreground">WhatsApp</h3><p className="text-muted-foreground">(11) 9.6543-9284</p></div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-blue-500 bg-background/80">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full"><Mail className="w-6 h-6 text-blue-600" /></div>
                      <div><h3 className="font-semibold text-foreground">E-mail</h3><p className="text-muted-foreground">contato@drastikos.com.br</p></div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-primary bg-background/80">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="bg-primary/10 p-3 rounded-full"><Clock className="w-6 h-6 text-primary" /></div>
                      <div><h3 className="font-semibold text-foreground">Horário</h3><p className="text-muted-foreground">Segunda à Sexta, 9h às 18h</p></div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-accent bg-background/80">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="bg-accent/10 p-3 rounded-full"><Building2 className="w-6 h-6 text-accent" /></div>
                      <div><h3 className="font-semibold text-foreground">CNPJ</h3><p className="text-muted-foreground">62.322.124/0001-40</p></div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-center gap-4 pt-2">
                    {[
                      { href: "https://www.instagram.com/drastikos/?next=%2F", icon: Instagram, label: "Instagram" },
                      { href: "https://facebook.com/profile.php?id=61576940232710", icon: Facebook, label: "Facebook" },
                      { href: "https://www.linkedin.com/company/drastikos/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
                    ].map((social) => (
                      <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center text-muted-foreground" aria-label={social.label}>
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Contact;
