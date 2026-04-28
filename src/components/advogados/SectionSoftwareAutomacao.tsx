import { ArrowRight, Zap, Bell, ClipboardList, CheckCircle, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/software-automacao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSoftwareAutomacao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero automatizar minha operação para focar no crescimento.", "lp_advogados_automacao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Automação
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Software jurídico com automação de <span className="gradient-text">prazos e intimações</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Uma automação robusta deve cobrir estes 4 estágios críticos.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Automação de prazos" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Bell, title: "Captura de Publicações (Push)", desc: "O sistema varre todos os DJEs e Tribunais Superiores pelo seu nome ou OAB." },
            { icon: ClipboardList, title: "Cálculo Automático de Prazos", desc: "Identifica se é em dias úteis ou corridos, considerando feriados nacionais e locais." },
            { icon: Zap, title: "Distribuição de Tarefas", desc: "Intimação chega, o sistema já cria um card de tarefa para o advogado responsável." },
            { icon: CheckCircle, title: "Confirmador de Protocolo", desc: "Integração para anexar comprovante de peticionamento diretamente à movimentação." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Softwares Líderes em Automação</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["LegalCloud: Referência em calculadora de prazos", "Astrea: IA para leitura de intimações", "Projuris: Workflows para escritórios médios/grandes", "Advise: Motor de captura de diários"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Gestão Manual vs. Automatizada</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Manual (Risco)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Automatizada (Segurança)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Leitura de Diários", "Conferência humana diária", "Captura 24h sem falhas"], ["Cálculo de Prazo", "Chance de erro em feriados", "Calendário atualizado automaticamente"], ["Avisos e Alertas", "Post-its e memória", "Notificações no celular e e-mail"], ["Custo de Erro", "Perda do processo", "Seguro e auditoria"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Caos Operacional à Performance</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto seu software cuida do relógio processual, a Drastikos cuida do motor de crescimento.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Automatizar e focar no crescimento
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionSoftwareAutomacao;
