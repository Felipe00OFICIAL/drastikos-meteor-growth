import { ArrowRight, MapPin, Monitor, KeyRound, DollarSign, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/correspondente-sp.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCorrespondenteSP = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero ser referência para advocacia de apoio em São Paulo.", "lp_advogados_correspondente");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="São Paulo - Advocacia de apoio" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Correspondência
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Advogado correspondente <span className="gradient-text">São Paulo</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">A correspondência jurídica em São Paulo exige conhecimento dos diferentes fóruns e sistemas (TJSP, TRF3, TRT2).</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: MapPin, title: "Mapeamento de Fóruns", desc: "Identifique se a diligência é na Capital (João Mendes, Barra Funda, Santana) ou na Região Metropolitana." },
            { icon: Monitor, title: "Domínio dos Sistemas", desc: "Tenha instalado o PJe, e-SAJ e Projudi. Em SP, cada justiça utiliza uma plataforma diferente." },
            { icon: KeyRound, title: "Certificado Digital em Dia", desc: "Sem ele, não há protocolo ou acesso a autos digitais." },
            { icon: DollarSign, title: "Tabela de Custos", desc: "Utilize a tabela da OAB-SP como base para cobrar ou pagar por cópias, protocolos e audiências." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Plataformas de Correspondência</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Migalhas Correspondentes: Diretório de Advogados em SP", "Jurídico Certo: Procurar Diligências por Comarca", "Dubbio: Conectar com Advogados de Apoio", "Consulta de Processos TJSP: Portal e-SAJ"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Correspondência "Braçal" vs. Parceria Estratégica</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Comum</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Estratégica (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Foco", "Apenas cumprir a diligência", "Visão de negócio e resolução"], ["Remuneração", "Valor fixo por ato (Baixo ticket)", "Honorários diferenciados"], ["Marketing", "Depende de plataformas terceiras", "Atrai parceiros pelo Google/LinkedIn"], ["Escalabilidade", "Limitada pelo tempo físico", "Rede de apoio escalável"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">De Correspondente a Referência na Capital</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você cumpre prazos, a Drastikos garante que seu nome seja o primeiro quando um colega de outro estado precisar de apoio em SP.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Quero ser referência em São Paulo
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionCorrespondenteSP;
