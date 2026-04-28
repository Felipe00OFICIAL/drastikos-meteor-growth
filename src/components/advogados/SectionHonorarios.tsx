import { ArrowRight, DollarSign, Calculator, FileCheck, BookOpen, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/honorarios.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionHonorarios = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero aprender a vender honorários acima da tabela com autoridade.", "lp_advogados_honorarios");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Cálculo de honorários advocatícios" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <DollarSign className="w-4 h-4" /> Honorários
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Cálculo de honorários advocatícios <span className="gradient-text">tabela OAB</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">A tabela da OAB é o patamar mínimo ético. Para calcular seus honorários com segurança, siga estes passos.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: BookOpen, title: "Consulte a Seccional Correta", desc: "Os valores variam por estado. Verifique a tabela da OAB onde o serviço será prestado." },
            { icon: Calculator, title: "Quota Litis vs. Pró-Labore", desc: "Diferencie o valor para iniciar o trabalho da percentagem sobre o êxito final." },
            { icon: FileCheck, title: "Complexidade e Tempo", desc: "A tabela é uma referência. Adicione horas estimadas de estudo e diligências." },
            { icon: DollarSign, title: "Fundamentação no Contrato", desc: "Utilize os itens da tabela como anexo ou referência na sua proposta para dar autoridade ao seu preço." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Links e Ferramentas de Precificação</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Tabela de Honorários OAB-SP: Consultar Valores Atualizados", "Portal de Tabelas OAB: Buscar Outras Seccionais", "Calculadora de Valor de Hora Jurídica", "Modelos de Contrato de Honorários: Cláusulas de Reajuste"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Cobrar o "Mínimo" vs. Cobrar por Valor</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Por Preço (Mínimo)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Por Valor (Autoridade)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Perceção do Cliente", "\"Vou escolher o mais barato\"", "\"Vou escolher o especialista\""], ["Margem de Lucro", "Apertada (Sobrevivência)", "Alta (Investimento em Crescimento)"], ["Esforço de Venda", "Precisa de volume", "Foca em clientes qualificados"], ["Papel do Marketing", "Quase inexistente", "Constrói o desejo antes da reunião"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Dos Honorários Mínimos à Banca de Elite</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">A tabela da OAB protege contra o aviltamento, mas o marketing da Drastikos protege contra a falta de lucratividade.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Vender honorários acima da tabela
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionHonorarios;
