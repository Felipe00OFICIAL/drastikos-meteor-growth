import { ArrowRight, Building2, Database, Users, FileText, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/sucessao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSucessao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero planejar a perenidade da minha clínica com uma estratégia de marca sólida.", "lp_dentistas_sucessao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Sucessão familiar clínica odontológica" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Building2 className="w-4 h-4" /> Sucessão
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Sucessão familiar e venda de carteira de <span className="gradient-text">pacientes</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">A sucessão ou venda não acontece por decreto; ela é um processo de "desmame" da imagem do fundador.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Building2, title: "Institucionalização da Marca", desc: "O marketing deve deixar de ser \"Consultório do Dr. Felipe\" para ser \"Clínica X\". A confiança deve ser transferida para a equipe." },
            { icon: Database, title: "Valuation (Avaliação da Carteira)", desc: "A carteira de pacientes é avaliada pelo LTV e pelo histórico de recorrência. Dados em CRM valem mais que fichas de papel." },
            { icon: Users, title: "Transição Assistida (Earn-out)", desc: "O sucessor deve atender ao lado do titular por 6 a 12 meses. Essa passagem de bastão reduz a evasão em até 90%." },
            { icon: FileText, title: "Acordo de Sócios e Governança", desc: "Documente as regras de retirada, pró-labore e sucessão. Se for familiar, separe os papéis de \"pai/filho\" dos de \"sócio/gestor\"." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Governança e Transição</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Simulador de Valuation de Clínica Odontológica", "Software de CRM de Longo Prazo para Histórico de Pacientes", "Modelo de Acordo de Quotistas: Cláusulas de Sucessão", "Guia de Rebranding Institucional: desvincular marca da pessoa"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">"Dependente do Dono" vs. Clínica Institucionalizada</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Baseada no Nome (Risco)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Institucional (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Valor de Venda", "Baixo (O valor sai quando o dono sai)", "Alto (O valor está no sistema e marca)"],
                  ["Evasão de Pacientes", "Alta na troca de profissional", "Baixa (Paciente confia no padrão da clínica)"],
                  ["Atração de Leads", "Depende do networking do dono", "Depende de processos de marketing digital"],
                  ["Sucessão", "Geralmente traumática e improvisada", "Planejada, profissional e rentável"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Mocho à Presidência do Conselho</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Um grande dentista transforma sorrisos; um grande gestor constrói instituições perenes.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Planejar a perenidade da minha clínica
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Prontidão para Sucessão Familiar", "Webinar: Como vender clínica para grupos de investimento", "Dicas de Gestão Liderança e Sucessão"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSucessao;
