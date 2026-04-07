import { ArrowRight, Calculator, Receipt, Building, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/planejamento-tributario.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPlanejamentoTributario = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero que o time contábil faça uma simulação tributária gratuita para a minha ME de nutrição.", "lp_nutri_tributario");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Planejamento tributário nutricionistas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Calculator className="w-4 h-4" /> Planejamento Tributário
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Lucro Presumido vs. Simples Nacional: <span className="gradient-text">pague menos impostos</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              O "Pulo do Gato" do Fator R, quando migrar de regime e como o Carnê-Leão come seus lucros.
            </p>
          </div>
        </div>

        {/* Pilares */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Receipt, title: "Simples Nacional (Fator R)", desc: "Nutrição tributa no Anexo V (15,5%). Se a folha de pagamento ≥ 28% do faturamento, migra para o Anexo III (6%). Ajuste seu Pro-labore para garantir essa economia de quase 10%." },
            { icon: Building, title: "Lucro Presumido", desc: "Vantajoso para clínicas com faturamento acima de R$ 15k-20k/mês e baixa folha. Alíquota federal de 11,33% + ISS (2% a 5%). Total entre 13,33% e 16,33%." },
            { icon: Calculator, title: "Carnê-Leão (Pessoa Física)", desc: "Tabela progressiva até 27,5%. Com faturamento acima de R$ 5.000/mês, quase sempre vale mais abrir a ME e optar pelo Simples Nacional." },
            { icon: Receipt, title: "Despesas Dedutíveis", desc: "Aluguel, softwares de gestão, bioimpedância, cursos e congressos. Organize o Livro Caixa e reduza legalmente sua base de cálculo." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Simples Nacional vs. Lucro Presumido</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Simples Nacional (Fator R)</th><th className="p-3 text-left font-semibold text-accent">Lucro Presumido</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Alíquota Inicial", "6% (Anexo III)", "~13,33% a 16,33%"],
                  ["Complexidade", "Baixa (Guia única — DAS)", "Média (Várias guias federais)"],
                  ["Folha de Pagamento", "Exige 28% de folha para ser vantajoso", "Independente da folha"],
                  ["Melhor Momento", "Faturamento inicial até R$ 15k-20k", "Faturamento alto com pouca equipe"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Faturamento à Liberdade Financeira</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você cuida do metabolismo dos seus pacientes, a Drastikos trabalha para que o metabolismo da sua empresa seja saudável.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Simulação tributária gratuita
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Impostos e prazos nutricionista 2026", "Como reduzir carga tributária nutrição legalmente", "Dicas de Carreira Finanças e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPlanejamentoTributario;
