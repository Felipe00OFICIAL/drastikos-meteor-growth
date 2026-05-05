import { ArrowRight, Award, BookOpen, Star, Mic, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/autoridade.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAutoridade = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero ser a maior autoridade na minha especialidade odontológica.", "lp_dentistas_autoridade");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Dentista especialista de autoridade" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Award className="w-4 h-4" /> Autoridade
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Marketing de autoridade para dentistas <span className="gradient-text">especialistas</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Ser um mestre na técnica é apenas metade do caminho; a outra metade é a comunicação estratégica.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: BookOpen, title: "Educação Estratégica (Conteúdo que Cura)", desc: "Pare de postar \"feliz dia do dentista\". Produza conteúdos que expliquem problemas complexos da sua área." },
            { icon: Award, title: "Posicionamento de Nicho", desc: "O especialista em \"tudo\" não é especialista em nada. Seja o \"número 1\" em um assunto específico." },
            { icon: Star, title: "Prova Social e Casos Clínicos", desc: "Mostre resultados reais. Depoimentos de pacientes satisfeitos e fotos de casos finalizados são seus maiores argumentos de venda." },
            { icon: Mic, title: "Presença em Canais de Prestígio", desc: "Artigos em blogs de saúde, participação em podcasts ou vídeos bem produzidos no YouTube elevam seu patamar." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Construção de Imagem Drastikos</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Google Meu Negócio Otimizado para Dentistas: avaliações e fotos", "Blog de Autoridade SEO Saúde Odontológica", "Gestão de Perfil LinkedIn para Dentistas Especialistas", "Análise de Branding Pessoal Odontológico"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Dentista "Geralista" vs. Especialista (Autoridade)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Clínico Geral</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Especialista com Autoridade</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Público-Alvo", "Busca conveniência e preço baixo", "Busca o melhor resultado e segurança"],
                  ["Concorrência", "Disputa com todas as clínicas da região", "Atua em um \"oceano azul\" de expertise"],
                  ["Ticket Médio", "Baixo e dependente de volume", "Elevado (O paciente paga pelo seu cérebro)"],
                  ["Papel do Marketing", "Informativo e genérico", "Magnético e focado em diferenciação"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Diploma na Parede ao Reconhecimento no Mercado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Uma especialização sem marketing é um tesouro escondido. A Drastikos constrói a vitrine que garante reconhecimento.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Ser a maior autoridade na minha especialidade
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Como criar um feed que transmite autoridade", "Guia: Como dar entrevistas e palestras para atrair pacientes", "Dicas de Branding Médico e Odontológico"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAutoridade;
