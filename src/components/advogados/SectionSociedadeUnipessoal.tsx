import { ArrowRight, Building, FileText, CreditCard, Receipt, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { googleSearchUrl } from "@/lib/google-search";
import img from "@/assets/advogados/sociedade-unipessoal.png";

const SectionSociedadeUnipessoal = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero abrir minha Sociedade Unipessoal de Advocacia.", "lp_advogados_sua");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Sociedade Unipessoal de Advocacia" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Building className="w-4 h-4" /> Abertura
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como abrir <span className="gradient-text">Sociedade Unipessoal</span> de Advocacia
            </h2>
            <p className="text-muted-foreground leading-relaxed">A abertura não passa pela Junta Comercial, mas sim pela OAB. Siga este fluxo.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FileText, title: "1. Ato Constitutivo", desc: "Elaborar o contrato social seguindo o modelo padrão da sua seccional." },
            { icon: Building, title: "2. Registro na OAB", desc: "Protocolar o pedido de registro. Somente após aprovação terá o número." },
            { icon: CreditCard, title: "3. CNPJ na Receita", desc: "Com o contrato registrado, solicite o CNPJ via Redesim." },
            { icon: Receipt, title: "4. Inscrição Municipal", desc: "Registro na Prefeitura para emissão de Notas Fiscais de serviços." },
            { icon: Receipt, title: "5. Simples Nacional", desc: "Até 30 dias após o CNPJ para optar pelo Anexo IV." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Links para Formalização</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Modelos de Contrato SUA (OAB): Padrão Oficial", "Redesim: Solicitar CNPJ Online", "Portal do Simples Nacional: Verificar Enquadramento", "Calculadora PF vs. PJ: Economia de imposto"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Pessoa Física (CPF) vs. Sociedade (PJ)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Autônomo (PF)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Sociedade (PJ)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Imposto de Renda", "Até 27,5% (Carnê-Leão)", "A partir de 4,5% (Simples)"], ["Emissão de Nota", "Recibo (RPA)", "Nota Fiscal Eletrônica"], ["Credibilidade", "Individual e limitada", "Imagem de Escritório Consolidado"], ["ISS", "Variável por cidade", "Geralmente valor fixo anual"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Registro à Referência no Mercado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Não abra apenas uma empresa; construa um escritório que seja referência na sua área de atuação.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Abrir minha Sociedade Unipessoal agora
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionSociedadeUnipessoal;
