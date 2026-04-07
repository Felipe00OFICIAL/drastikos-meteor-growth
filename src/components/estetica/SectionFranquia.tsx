import { ArrowRight, Building, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/franquia.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionFranquia = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um diagnóstico inicial para saber se minha clínica pode ser franqueada.", "lp_estetica_franquia");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Franquia de estética" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Building className="w-4 h-4" /> Expansão
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como transformar minha clínica em uma <span className="gradient-text">franquia ou rede</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Transformar sua clínica em franquia é o ápice do empreendedorismo na estética.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Building, title: "Padronização Total (Playbook)", desc: "Manuais de Operação (SOPs) detalhados: da recepção à aplicação do laser. Tudo replicável por qualquer profissional treinado." },
            { icon: Building, title: "Unidade Piloto Lucrativa", desc: "DRE, EBITDA e margem clara. O franqueado compra a segurança do lucro, não a esperança dele." },
            { icon: Building, title: "Circular de Oferta de Franquia (COF)", desc: "Documento jurídico regido pela Lei 13.966/2019 com taxas, royalties, fundo de propaganda e suporte." },
            { icon: Building, title: "Software de Gestão (ERP)", desc: "Software em nuvem com visão em tempo real de todas as unidades para controle de faturamento e royalties." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Expansão</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Modelo de Manual de Atendimento: Padronize a experiência", "Checklist de Viabilidade de Franquia: Sua clínica está pronta?", "Calculadora de Taxa de Franquia e Royalties", "Guia de Seleção de Franqueados: Como escolher parceiros"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Clínica Individual vs. Rede de Franquias</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Consultório Próprio</th><th className="p-3 text-left font-semibold text-accent">Rede (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Foco do Dono", "Operacional (Atendimento)", "Gestão de Marca e Estratégia"],
                  ["Fonte de Renda", "Venda de Serviços", "Taxas, Royalties e Compras em Escala"],
                  ["Custo de Expansão", "Sai do seu bolso (Risco total)", "Investido pelo Franqueado (Risco diluído)"],
                  ["Poder de Compra", "Baixo (Compra como varejo)", "Altíssimo (Direto com fabricantes)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Nome na Placa ao Legado Nacional</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você treina franqueados, a Drastikos garante que seu modelo de negócio seja uma máquina de gerar riqueza e bem-estar.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Diagnóstico de franqueabilidade
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Os 10 manuais obrigatórios para uma rede", "Webinar: Como crescer de 1 para 5 unidades em 24 meses", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionFranquia;
