import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { openWhatsApp } from "@/lib/tracking";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { 
  ShieldCheck, 
  CalendarCheck, 
  TrendingUp, 
  Search, 
  Target, 
  BarChart3, 
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Stethoscope
} from "lucide-react";
import logoWhite from "@/assets/logo-white.png";

const Medicos = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({ title: "Preencha todos os campos obrigatórios.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          specialty: formData.specialty.trim(),
          message: formData.message.trim(),
          source: "landing-medicos",
        },
      });

      if (error) throw error;

      toast({ title: "Mensagem enviada com sucesso!", description: "Entraremos em contato em breve." });
      setFormData({ name: "", email: "", phone: "", specialty: "", message: "" });
    } catch {
      toast({ title: "Erro ao enviar mensagem.", description: "Tente novamente ou entre em contato via WhatsApp.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    openWhatsApp(
      "Olá! Sou médico(a) e gostaria de saber mais sobre as estratégias de marketing digital da Drastikos.",
      "lp_medicos"
    );
  };

  const painPoints = [
    { icon: TrendingUp, title: "Fim da dependência de convênios", description: "Atraia pacientes particulares com estratégias digitais comprovadas." },
    { icon: CalendarCheck, title: "Agenda previsível", description: "Tenha controle sobre sua demanda mensal com fluxo constante de pacientes." },
    { icon: ShieldCheck, title: "Segurança jurídica", description: "Campanhas 100% alinhadas às resoluções do CFM." },
  ];

  const steps = [
    { icon: Search, number: "01", title: "Análise de Nicho", description: "Mapeamos seu mercado, concorrência e oportunidades na sua especialidade." },
    { icon: Target, number: "02", title: "Campanhas Segmentadas", description: "Criamos anúncios e conteúdo direcionados ao perfil ideal de paciente." },
    { icon: BarChart3, number: "03", title: "Dashboard de Resultados", description: "Acompanhe métricas de performance em tempo real com total transparência." },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal top bar */}
      <div className="w-full py-4 px-6 flex items-center justify-between bg-void-900">
        <img src={logoWhite} alt="Drastikos" className="h-8" />
        <Button 
          size="sm" 
          className="gradient-cta text-white border-0 shadow-glow font-semibold"
          onClick={handleWhatsApp}
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          Falar com Especialista
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-24 sm:py-32 lg:py-40">
        <div className="absolute inset-0 bg-grid-dark opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-accent text-sm font-medium mb-8">
              <Stethoscope className="w-4 h-4" />
              Marketing Digital Médico
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-display mb-6">
              Sua autoridade médica convertida em{" "}
              <span className="gradient-text-gold">pacientes particulares.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              Estratégias de tráfego e posicionamento 100% alinhadas ao novo código de ética do CFM.
            </p>
            <Button 
              size="lg" 
              className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 text-base sm:text-lg px-8 py-6 font-semibold"
              onClick={() => document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" })}
            >
              Solicitar Diagnóstico de Presença Digital
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {painPoints.map((point) => (
              <div key={point.title} className="text-center p-8 rounded-2xl border border-border hover:shadow-card transition-all duration-300 bg-card">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-5">
                  <point.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 font-display">{point.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Método Drastikos */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground font-display mb-4">
              Método <span className="text-accent">Drastikos</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Três etapas para transformar sua presença digital em resultados concretos.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="bg-card rounded-2xl p-8 border border-border hover:shadow-card transition-all duration-300 h-full">
                  <span className="text-5xl font-bold text-accent/15 font-display absolute top-4 right-6">{step.number}</span>
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                    <step.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 font-display">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden sm:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-accent/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Garantia */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center bg-card rounded-2xl p-10 sm:p-14 border border-border shadow-card">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display mb-4">Marketing Ético</h2>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              Nossa equipe monitora todas as resoluções do CFM para garantir que sua publicidade seja{" "}
              <span className="text-foreground font-semibold">informativa e segura.</span> Conformidade total com a legislação vigente.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {["Resolução CFM 2.336/2023", "Publicidade Informativa", "Monitoramento Contínuo"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Formulário CTA */}
      <section id="formulario" className="py-20 sm:py-28 gradient-hero">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display mb-3">
                Solicite seu <span className="gradient-text-gold">Diagnóstico Digital</span>
              </h2>
              <p className="text-white/50">Preencha o formulário e entraremos em contato em até 24h.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 glass-dark rounded-2xl p-8">
              <div>
                <Input
                  placeholder="Nome completo *"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-accent"
                  maxLength={100}
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="E-mail *"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-accent"
                  maxLength={255}
                  required
                />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="WhatsApp *"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-accent"
                  maxLength={20}
                  required
                />
              </div>
              <div>
                <Input
                  placeholder="Especialidade médica"
                  value={formData.specialty}
                  onChange={(e) => setFormData((prev) => ({ ...prev, specialty: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-accent"
                  maxLength={100}
                />
              </div>
              <div>
                <Textarea
                  placeholder="Mensagem (opcional)"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-accent min-h-[100px]"
                  maxLength={1000}
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 py-6 text-lg font-semibold"
              >
                {isSubmitting ? "Enviando..." : "Solicitar Diagnóstico Gratuito"}
              </Button>
              <p className="text-white/30 text-xs text-center">
                Seus dados estão seguros e não serão compartilhados.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Mini Footer */}
      <div className="bg-void-900 py-6 text-center">
        <p className="text-white/30 text-sm">
          © {new Date().getFullYear()} Drastikos — CNPJ: 62.322.124/0001-40
        </p>
      </div>

      {/* Floating WhatsApp */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Medicos;
