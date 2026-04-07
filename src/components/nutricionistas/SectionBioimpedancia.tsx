import { ArrowRight, Activity, Timer, BarChart3, DollarSign, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/bioimpedancia.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionBioimpedancia = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma planilha para calcular o tempo de retorno do investimento em uma InBody.", "lp_nutri_bioimpedancia");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Bioimpedância InBody profissional" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Activity className="w-4 h-4" /> Bioimpedância Profissional
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Bioimpedância profissional (InBody): <span className="gradient-text">vale o investimento?</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Modelos, preços 2026, cálculo de ROI e por que o laudo gráfico fideliza mais do que qualquer adipômetro.
            </p>
          </div>
        </div>

        {/* Modelos e Preços */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Activity, title: "InBody 120 / H20N (Entrada)", desc: "R$ 1.600 a R$ 4.500. Compactas e excelentes para atendimentos em domicílio, mas possuem menos frequências e sensores do que as torres profissionais." },
            { icon: BarChart3, title: "InBody 270 (Padrão Ouro)", desc: "R$ 25.000 a R$ 35.000. Análise segmentar (braços, pernas e tronco) e histórico de evolução gráfica que os pacientes adoram." },
            { icon: DollarSign, title: "InBody 570 / 580 (Avançado)", desc: "Acima de R$ 120.000. Métricas de Água Intracelular/Extracelular e análise de gordura visceral profunda." },
            { icon: Timer, title: "Análise de ROI Drastikos", desc: "Cobrando R$ 150/exame × 20 exames/mês = R$ 3.000/mês. Uma InBody 270 de R$ 30k se paga em ~10 meses apenas com receita direta." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-bold text-foreground mb-2">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabela Comparativa */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Adipômetro vs. Bioimpedância Profissional</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Adipometria (Dobras)</th><th className="p-3 text-left font-semibold text-accent">InBody Profissional (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Tempo de Exame", "10 a 15 minutos (Depende da habilidade)", "15 a 50 segundos (Automatizado)"],
                  ["Erro Humano", "Alto (Varia conforme o avaliador)", "Mínimo (Tecnologia 8 eletrodos)"],
                  ["Engajamento", "Números em uma tabela", "Laudo colorido com gráficos de evolução"],
                  ["Percepção de Valor", "Procedimento padrão", "Experiência de alta tecnologia e precisão"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Vale a Pena? Sim, se Você Busca o Mercado Premium</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Se o seu objetivo é ser reconhecido pela precisão e oferecer um serviço diferenciado que fideliza o paciente pelos olhos, a InBody é indispensável.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Calcular meu tempo de retorno
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Comparativo InBody vs Tanita vs Charder", "Como vender avaliações de bioimpedância avulsas", "Dicas de Carreira Finanças e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionBioimpedancia;
