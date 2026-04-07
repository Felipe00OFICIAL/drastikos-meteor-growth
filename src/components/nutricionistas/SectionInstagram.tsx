import { ArrowRight, Instagram, Target, MessageSquare, Megaphone, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/instagram.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionInstagram = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um script de abordagem para converter seguidores em pacientes.", "lp_nutri_instagram");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Instagram para nutricionistas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Instagram className="w-4 h-4" /> Primeiros Pacientes
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como conseguir os primeiros pacientes no <span className="gradient-text">Instagram</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Para o nutricionista que está começando, a estratégia deve ser cirúrgica: Bio de alta conversão, conteúdo de dor e tráfego pago local.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Target, title: "Bio de Alta Conversão", desc: "'Ajudo [Nicho] a [Resultado] sem [Dor]'. Ex: 'Ajudo mulheres com SOP a emagrecer sem dietas restritivas'. Link direto para WhatsApp." },
            { icon: Instagram, title: "Conteúdo de Dor e Desejo", desc: "Reels: quebre mitos e mostre erros comuns. Stories: bastidores do consultório, caixinhas com autoridade. Acessível e profissional." },
            { icon: MessageSquare, title: "Prova Social Ética (CRN)", desc: "Sem 'antes e depois' proibido. Prints de pacientes comemorando exames melhores, mais disposição ou roupas servindo." },
            { icon: Megaphone, title: "Anúncios Locais (R$ 10/dia)", desc: "Raio em volta do consultório. Vídeo: 'Mora em [Cidade] e sofre com [Problema]? Eu posso te ajudar'. Caminho mais rápido." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Perfil "Blogueirinho" vs. Perfil de Autoridade (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Nutricionista de Dicas</th><th className="p-3 text-left font-semibold text-accent">Nutricionista Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Métrica de Sucesso", "Muitas curtidas e comentários", "Cliques no link e mensagens no Direct"],
                  ["Tipo de Post", "'5 benefícios da maçã'", "'Por que você não emagrece mesmo comendo pouco'"],
                  ["Frequência de Venda", "Tem vergonha de cobrar", "Faz ofertas sutis e claras diariamente"],
                  ["Público", "Pessoas que só querem o 'grátis'", "Pacientes qualificados prontos para pagar"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Direct ao Plano Alimentar</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">O Instagram é o começo da jornada. A Drastikos garante que seu funil de vendas seja impecável.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Script de conversão de seguidores
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["O que não pode faltar no perfil de nutricionista", "Como lotar agenda usando Reels nutrição", "Dicas de Marketing e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionInstagram;
