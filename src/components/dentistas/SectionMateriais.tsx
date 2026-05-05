import { ArrowRight, Wrench as WrenchIcon, Armchair, ShieldCheck, Zap, Camera, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/materiais.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionMateriais = () => {
  const handleCTA = () => openWhatsApp("Olá! Estou montando ou reformando meu consultório e quero uma consultoria.", "lp_dentistas_materiais");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Materiais e equipamentos consultório odontológico" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <WrenchIcon className="w-4 h-4" /> Equipamentos
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Lista de materiais básicos para montar <span className="gradient-text">consultório</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Para 2026, a montagem do consultório deve equilibrar o analógico essencial com o digital necessário.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Armchair, title: "O Coração da Clínica (Equipo e Cadeira)", desc: "Invista em ergonomia. Uma cadeira confortável reduz fadiga e aumenta a produtividade. Prefira modelos com integração para periféricos." },
            { icon: ShieldCheck, title: "Biossegurança de Alta Performance", desc: "Autoclave de última geração e cuba ultrassônica são garantias jurídicas e sanitárias. O fluxo de esterilização deve ser visível." },
            { icon: Zap, title: "Arsenal de Periféricos", desc: "Fotopolimerizador de alta potência, Motor de Implante/Endo e Ultrassom. Os \"cavalos de batalha\" do atendimento diário." },
            { icon: Camera, title: "O Kit Acadêmico Evoluído", desc: "Turbinas de alta rotação com LED e contra-ângulos multiplicadores. Silêncio e iluminação são diferenciais de conforto." },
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
          <div className="flex items-center gap-2 mb-6"><WrenchIcon className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Check-list de Equipamentos Essenciais (2026)</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Unidade Odontológica Completa: Cadeira equipo refletor LED", "Compressor de Ar Isento de Óleo Silencioso Odontológico", "Raio-X Digital Sensor vs Placa de Fósforo Odontológico", "Kit de Fotografia Odontológica: Câmera ring light documentação"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Investimento "Econômico" vs. Estratégico</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Foco em Preço</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Foco em ROI (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Manutenção", "Alta frequência de paradas técnicas", "Baixa manutenção e longa vida útil"],
                  ["Percepção do Paciente", "Consultório \"comum\" e simples", "Ambiente tecnológico e resolutivo"],
                  ["Escalabilidade", "Difícil de integrar novas tecnologias", "Pronto para o fluxo digital e 3D"],
                  ["Valor de Revenda", "Depreciação acelerada", "Ativo de alto valor para futura sucessão"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Tijolo ao Primeiro Protocolo Fechado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Montar um consultório é um rito de passagem para o dentista de sucesso.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Consultoria para montar meu consultório
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Lista Completa de Insumos e Instrumentais", "Guia: Normas da Vigilância Sanitária 2026", "Dicas de Finanças e Montagem de Clínica"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionMateriais;
