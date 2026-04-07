import { ArrowRight, Zap, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/laser.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionLaser = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma calculadora de lucro por diária de aluguel de laser para minha clínica.", "lp_estetica_laser");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Laser estético" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Tecnologia
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Aluguel de Laser Holmium vs Lavieen: <span className="gradient-text">Qual compensa mais?</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dois universos completamente diferentes. Descubra qual modelo de locação faz mais sentido para a sua clínica.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Laser Lavieen (Thulium 1927nm)", desc: "Queridinho da estética em 2026. Efeito BB Laser, melasma, rejuvenescimento. Sessão rápida (20-30 min), downtime mínimo. Paciente volta a cada 30-45 dias." },
            { title: "Laser de Holmium (Ho:YAG 2100nm)", desc: "Tecnologia cirúrgica para urologia (cálculos renais, HoLEP). Ticket altíssimo (R$ 5k-15k por cirurgia). Exige centro cirúrgico e equipe especializada." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Comparativo Estratégico</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Lavieen (Estética)</th><th className="p-3 text-left font-semibold text-accent">Holmium (Urologia)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Ambiente", "Consultório / Clínica de Estética", "Hospital / Centro Cirúrgico"],
                  ["Público", "Homens e Mulheres (Foco Beleza)", "Pacientes com Patologias Urológicas"],
                  ["Facilidade de Locação", "Alta (Muitas empresas)", "Baixa (Empresas de OPME)"],
                  ["Complexidade", "Baixa (Treinamento rápido)", "Altíssima (Especialização médica)"],
                  ["Retorno (ROI)", "Rápido (Volume de sessões)", "Médio/Longo (Volume cirúrgico)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Decida com a Estratégia Drastikos</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Mostramos quantos pacientes você precisa agendar antes da máquina chegar para garantir o lucro.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Calculadora de lucro por diária
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Script de Venda de Day Laser: Lote a agenda em 48 horas", "Consultoria de Expansão Tecnológica para sua clínica", "Dicas de Carreira, Tecnologia e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionLaser;
