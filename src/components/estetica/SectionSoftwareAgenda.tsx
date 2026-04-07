import { ArrowRight, CalendarCheck, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/software-agenda.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSoftwareAgenda = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero ajuda para configurar meu link de agendamento no Instagram.", "lp_estetica_software");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Software de agendamento" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <CalendarCheck className="w-4 h-4" /> Organização
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Software de agendamento gratuito com <span className="gradient-text">lembrete de WhatsApp</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Um software de agendamento é o seu secretário 24h. Conheça as melhores opções gratuitas para 2026.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Booksy", desc: "Favorito da estética. Integração com Instagram (Botão Reservar), notificações push e e-mail grátis. Imbatível para organização." },
            { title: "Reservio", desc: "Interface limpa. Até 40 agendamentos/mês grátis com página de reservas personalizada e lembretes por e-mail." },
            { title: "Calendly", desc: "Rei da produtividade. 1 tipo de evento ilimitado grátis. Sincroniza com Google Agenda e Zoom perfeitamente." },
            { title: "Google Agenda + WhatsApp", desc: "Opção raiz grátis. Configure mensagens rápidas no WhatsApp Business com atalhos para disparar lembretes em 2 segundos." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Comparativo de Eficiência</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Software</th><th className="p-3 text-left font-semibold text-foreground">Foco</th><th className="p-3 text-left font-semibold text-foreground">Lembrete Grátis</th><th className="p-3 text-left font-semibold text-accent">Instagram</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Booksy", "Estética / Beleza", "App Push / E-mail", "Sim (Excelente)"],
                  ["Reservio", "Consultórios / Saúde", "E-mail", "Sim (Bom)"],
                  ["Calendly", "Consultas Online", "E-mail", "Via Link na Bio"],
                  ["Google Agenda", "Organização Pessoal", "Notificação Celular", "Não"],
                ].map(([a, b, c, d]) => (
                  <tr key={a} className="hover:bg-muted/30"><td className="p-3 text-foreground font-medium">{a}</td><td className="p-3 text-muted-foreground">{b}</td><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Clique ao Atendimento</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você foca no atendimento de excelência, a Drastikos garante que sua jornada digital seja fluida e lucrativa.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Configurar agendamento no Instagram
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Como configurar sua agenda para evitar buracos", "Webinar: Como agendamentos online podem dobrar sua conversão", "Dicas de Carreira, Tecnologia e Sucesso"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSoftwareAgenda;
