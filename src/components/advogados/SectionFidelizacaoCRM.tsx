import { ArrowRight, Heart, MessageSquare, Star, Calendar, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/fidelizacao-crm.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionFidelizacaoCRM = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero transformar minha base de clientes em fonte de novas causas.", "lp_advogados_fidelizacao");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><Heart className="w-4 h-4"/> Fidelização</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Fidelização de clientes e <span className="gradient-text">CRM jurídico</span></h2>
            <p className="text-muted-foreground leading-relaxed">Use a tecnologia para criar uma experiência de cuidado e autoridade.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"><img src={img} alt="CRM jurídico" className="w-full h-full object-cover" loading="lazy"/></div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[{icon:MessageSquare,title:"Follow-up Automático",desc:"Envie atualizações periódicas para reduzir a ansiedade do cliente e o volume de mensagens."},{icon:Heart,title:"Régua de Relacionamento",desc:"Use o CRM para enviar conteúdos sobre áreas correlatas. Um cliente trabalhista pode precisar de previdenciário."},{icon:Star,title:"Pesquisa de Satisfação (NPS)",desc:"Descubra o que o cliente achou antes que finalize o processo. Corrija rotas enquanto há tempo."},{icon:Calendar,title:"Gestão de Datas e Eventos",desc:"Lembretes de renovação, revisões e mensagens de aniversário humanizam a relação."}].map(i=>(
            <div key={i.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><i.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent"/></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{i.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{i.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16"><div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Melhores CRMs Jurídicos</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">{["Pipedrive / RD Station: Funil de vendas jurídico","Astrea / Projuris: Gestão + histórico do cliente","WhatsApp Business API: Mensagens de Status","Calculadora de LTV Drastikos: Valor do cliente fiel"].map(t=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0"/> {t}</a>))}</div>
        </div>
        <div className="max-w-5xl mx-auto mb-16"><div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Transacional vs. Relacionamento</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">"Um Caso"</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Recorrente (Drastikos)</th></tr></thead><tbody className="divide-y divide-border">{[["Custo de Aquisição","Alto (Sempre pagando anúncios)","Baixo (Indicações e novos contratos)"],["Confiança","Conquistada do zero","Já estabelecida e consolidada"],["Previsibilidade","Oscila conforme o mercado","Carteira estável"],["Marketing","Focado em pesca de leads","Focado em Nutrição e Autoridade"]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}</tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Do Processo Encerrado ao Próximo Contrato</h3></div>
          <p className="text-muted-foreground mb-8">Cada cliente atendido é uma semente para os seus próximos honorários.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Transformar base em novas causas<ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform"/></Button>
        </div>
      </div>
    </section>
  );
};
export default SectionFidelizacaoCRM;
