import { ArrowRight, Crown, Sparkles, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/marketing-luxo.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionMarketingLuxo = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um diagnóstico da imagem atual do meu Instagram para o público Classe A.", "lp_estetica_luxo");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Marketing de luxo estética" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Crown className="w-4 h-4" /> Classe A
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Marketing de luxo para estética: Como atrair o <span className="gradient-text">público Classe A</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Posicionar-se no luxo é uma decisão de longo prazo que exige consistência em cada detalhe da jornada do cliente.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Estética da Marca", desc: "Tons neutros (bege, off-white, dourado fosco), fontes clássicas e fotos autorais. Instagram como galeria de arte." },
            { title: "Marketing de Experiência", desc: "Do manobrista ao café gourmet com logo. Marketing olfativo e enxovais de algodão egípcio." },
            { title: "Privacidade e Agenda Ghost", desc: "Horários com fluxo mínimo, entradas laterais. Conceito de Clínica Boutique." },
            { title: "Curadoria Tecnológica", desc: "Não diga 'Laser'; diga que selecionou a Tecnologia Suíça específica para o fototipo dele." },
            { title: "Benefícios de Tempo", desc: "Protocolos In & Out rápidos ou Day Clinic onde resolve tudo em um turno." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Autoridade Premium</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Script de Atendimento Concierge: Treine sua secretária como anfitriã", "Welcome Kit de Luxo: O que o paciente ganha no primeiro atendimento", "Guia de Influenciadores de Elite: Quem fala com o topo da pirâmide", "Cardápio de Experiências: Mimos durante os procedimentos"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Estética Popular vs. Estética de Luxo</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Volume</th><th className="p-3 text-left font-semibold text-accent">Luxo (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Atração", "Promoção e Preço Baixo", "Autoridade e Indicação Seleta"],
                  ["Ambiente", "Funcional e Simples", "Cenográfico e Sensorial"],
                  ["Venda", "Empurrada (Vendedor)", "Consultiva (Especialista)"],
                  ["Margem de Lucro", "Baixa (Depende de giro)", "Altíssima (Valor percebido elevado)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Atendimento à Referência em Sofisticação</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você refina cada detalhe, a Drastikos garante que seu nome seja citado nos ambientes mais exclusivos da cidade.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Diagnóstico do meu Instagram para Classe A
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: 10 detalhes que transformam o consultório em luxo", "Webinar: Como cobrar 3x mais sem perder clientes", "Dicas de Carreira, Marketing e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionMarketingLuxo;
