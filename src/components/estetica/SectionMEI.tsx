import { ArrowRight, Briefcase, FileText, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/mei.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionMEI = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um guia passo a passo para abrir meu MEI como esteticista.", "lp_estetica_mei");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="MEI para esteticista" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Briefcase className="w-4 h-4" /> Formalização
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como abrir MEI para esteticista e <span className="gradient-text">quais os limites</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ter um MEI regularizado é a base da sua credibilidade frente a fornecedores e bancos para crédito de equipamentos.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Briefcase, title: "Portal do Empreendedor", desc: "Acesse gov.br/mei. Cuidado com sites que cobram taxas — a abertura é gratuita." },
            { icon: FileText, title: "Conta gov.br (Prata ou Ouro)", desc: "Você precisará de selo Prata ou Ouro obtido através do reconhecimento facial ou login bancário." },
            { icon: Briefcase, title: "Ocupação Correta (CNAE)", desc: "Esteticista CNAE 9602-5/02: limpeza de pele, massagem estética, depilação e tratamentos faciais/corporais." },
            { icon: FileText, title: "CCMEI com CNPJ", desc: "Ao finalizar, você recebe o Certificado com CNPJ e Alvará de Funcionamento provisório." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-bold text-foreground mb-2">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Limites e Regras do MEI 2026</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Limite/Regra</th><th className="p-3 text-left font-semibold text-accent">Observação Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Faturamento Anual", "R$ 81.000,00", "Média de R$ 6.750/mês. Se ultrapassar 20%, vira ME."],
                  ["Contratação", "Até 1 Funcionário", "Deve receber o piso da categoria ou salário mínimo."],
                  ["Sócios", "Não pode ter sócios", "O MEI é uma empresa individual."],
                  ["Custo Mensal (DAS)", "~R$ 75 a R$ 82", "Inclui INSS, ISS e ICMS (valor fixo mensal)."],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal de Gestão Drastikos para MEI</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Relatório Mensal de Faturamento: Obrigatório para controle do limite", "Emissor de Nota Fiscal Eletrônica (NFS-e) padronizado 2026", "Declaração Anual (DASN-SIMEI): Entregar até 31 de maio", "Guia de Benefícios Previdenciários: Aposentadoria, Auxílio-Doença e Maternidade"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do CNPJ à Autoridade no Mercado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você formaliza sua empresa, a Drastikos garante que sua marca seja sinônimo de profissionalismo e organização.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Guia passo a passo para abrir meu MEI
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Obrigações mensais do MEI", "Webinar: Como gerir as finanças sendo MEI", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionMEI;
