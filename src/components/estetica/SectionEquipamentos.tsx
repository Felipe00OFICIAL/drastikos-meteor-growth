import { ArrowRight, Zap, ShieldCheck, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/equipamentos.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionEquipamentos = () => {
  const handleCTA = () => openWhatsApp("Olá! Tenho uma clínica de estética e quero saber mais sobre equipamentos seminovos com garantia.", "lp_estetica_equipamentos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Equipamentos de estética" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Radiofrequência e Ultrassom
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Equipamentos de estética usados com <span className="gradient-text">garantia</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Radiofrequência e Ultrassom são os cavalos de batalha de qualquer clínica de alta performance. Saiba como adquirir com segurança.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Zap, title: "Radiofrequência (Flacidez e Rejuvenescimento)", desc: "Procure modelos seminovos de marcas como Tonederm (Spectra), HTM (Lume) ou IBRAMED (Hertix). Verifique ponteiras e calibração recente." },
            { icon: Zap, title: "Ultrassom de Alta Potência", desc: "Marcas como Heccus (Ibramed) ou Manthus (KLD) são referências. Certifique-se de que o transdutor não apresenta fissuras ou perda de potência." },
            { icon: ShieldCheck, title: "Garantia de Revenda", desc: "Nunca compre de pessoa física sem nota fiscal e revisão. Busque empresas especializadas em seminovos certificados com 3 a 6 meses de garantia." },
            { icon: Zap, title: "Custo-Benefício Real", desc: "Um equipamento seminovo pode custar de 40% a 60% menos que um novo. Reinvista a economia em tráfego pago para trazer os primeiros 50 pacientes." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Checklist de Compra Segura Drastikos</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Laudo de Calibração e Manutenção: Certifique-se da segurança elétrica", "Registro na ANVISA: Nunca opere aparelhos sem registro oficial", "Contagem de Horas/Disparos: Saiba o nível de desgaste da máquina", "Manual Original e Acessórios Completos: Evite custos extras com peças faltantes"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Equipamento Novo vs. Seminovo Certificado</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Zero Km</th><th className="p-3 text-left font-semibold text-accent">Seminovo (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Investimento Inicial", "Altíssimo (Desembolso pesado)", "Baixo a Médio (Preserva o capital de giro)"],
                  ["Depreciação", "20% ao sair da loja", "Estabilizada (Valor de revenda mantido)"],
                  ["Garantia", "12 a 24 meses", "3 a 6 meses (Suficiente para validar o lucro)"],
                  ["Tempo de Payback", "Longo (18 a 24 meses)", "Curto (6 a 10 meses)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Aquisição ao Resultado que Vende</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você opera sua Radiofrequência ou Ultrassom com maestria, a Drastikos trabalha para que o seu marketing destaque a tecnologia de ponta que você oferece.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Receber lista de fornecedores certificados
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: O que testar na hora de receber o aparelho", "Webinar: Como montar uma sala de estética com 20k", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionEquipamentos;
