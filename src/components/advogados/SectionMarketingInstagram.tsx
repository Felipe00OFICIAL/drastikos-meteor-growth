import { ArrowRight, Instagram, CheckCircle, XCircle, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { googleSearchUrl } from "@/lib/google-search";
import img from "@/assets/advogados/marketing-instagram.png";
const SectionMarketingInstagram = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um Instagram profissional sem problemas com a OAB.", "lp_advogados_instagram");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden flex-shrink-0 p-4 bg-card/40">
            <img src={img} alt="Marketing jurídico no Instagram" className="w-full h-full object-contain" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Instagram className="w-4 h-4" /> Instagram
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Marketing jurídico no Instagram <span className="gradient-text">o que pode</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">O Instagram deve ser sua vitrine de conhecimento. Siga estas diretrizes para uma presença inatacável.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: CheckCircle, title: "Postagens Informativas", desc: "Traga notícias, explique leis e decisões recentes. O foco deve ser sempre educar o público." },
            { icon: CheckCircle, title: "Patrocínio de Posts (Tráfego Pago)", desc: "A OAB permite impulsionar posts, desde que o conteúdo seja informativo e sem ofertas de serviço." },
            { icon: CheckCircle, title: "Uso de Vídeos e Reels", desc: "Perfeitamente aceito, contanto que mantenha a sobriedade e a dignidade da profissão." },
            { icon: CheckCircle, title: "Interação nos Comentários", desc: "Responda dúvidas gerais, mas nunca realize uma 'consulta pública' ou prometa resultados." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Consulta e Ética</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Provimento 205/2021 OAB: Texto Integral", "Código de Ética e Disciplina: Capítulo VIII", "TED: Consultar Ementas de Decisões", "Canva Jurídico Drastikos: Templates éticos"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">O que PODE vs. O que NÃO PODE</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-accent">✅ O que PODE</th><th className="p-2 sm:p-3 text-left font-semibold text-destructive">❌ O que NÃO PODE</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Ensinar como funciona um direito", "Divulgar preços de honorários ou descontos"], ["Mostrar bastidores do escritório (Lifestyle sóbrio)", "Usar termos como 'Ligue agora' ou 'Contrate-me'"], ["Participar de lives e podcasts educativos", "Fazer promessa de causa ganha"], ["Usar links para o WhatsApp na Bio", "Fazer propaganda comparativa com colegas"]].map(([a, b]) => (
                  <tr key={a} className="hover:bg-muted/30"><td className="p-3 text-foreground">{a}</td><td className="p-2 sm:p-3 text-muted-foreground">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Post Informativo ao Contrato Assinado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">O Instagram é onde o cliente te conhece; o WhatsApp é onde ele te contrata. A Drastikos desenha a estratégia que transforma seguidores em leads.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Quero um Instagram profissional e ético
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionMarketingInstagram;
