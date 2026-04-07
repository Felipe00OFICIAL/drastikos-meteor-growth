import { ArrowRight, Rocket, Play, Mail, Users, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/curso-online.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCursoOnline = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero planejar o roteiro do meu primeiro desafio de 21 dias de nutrição.", "lp_nutri_curso");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Curso online nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Rocket className="w-4 h-4" /> Infoprodutos
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Lançamento de desafio/curso online para <span className="gradient-text">nutricionistas</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Desafio de 21 dias (Low Ticket) ou Curso em módulos (High Ticket). De Hotmart a Kiwify, a experiência do aluno é tudo em 2026.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Rocket, title: "O Desafio (Engajamento)", desc: "15 a 30 dias, ticket baixo. Ex: 'Desafio 21 Dias de Detox de Açúcar'. Ótimo para construir audiência e provas sociais rápidas." },
            { icon: Play, title: "O Curso Online (Escala)", desc: "Módulos gravados, ticket alto. Seu método completo. Lançamento por turmas ou perpétuo (venda diária)." },
            { icon: Users, title: "Estrutura CPL (3 Aulas)", desc: "3 aulas ao vivo gratuitas onde você ensina o 'quê' e o 'porquê'. No final, vende o 'como' através do curso pago." },
            { icon: Mail, title: "Plataformas Hotmart/Kiwify", desc: "Área de membros intuitiva, app próprio e facilidade de pagamento (Pix, parcelamento sem cartão)." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Atendimento 1 a 1 vs. Produto Digital</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Consultório Particular</th><th className="p-3 text-left font-semibold text-accent">Curso/Desafio Online (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Limite de Alunos", "Limitado pela agenda física", "Ilimitado (Escala Global)"],
                  ["Margem de Lucro", "Alta (Baixo custo fixo)", "Altíssima (Custo de produção único)"],
                  ["Tempo de Trabalho", "Ativo (Troca tempo por dinheiro)", "Passivo/Escalável (Vende dormindo)"],
                  ["Papel do Marketing", "Arquiteto de Carreira", "Estrategista de Infoprodutos"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Primeiro Post ao "6 em 7"</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Lançar um produto digital é o divisor de águas na carreira de um nutricionista moderno.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Planejar meu desafio de 21 dias
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Tudo que precisa para dia do lançamento", "Criar primeiro curso online nutrição", "Dicas de Marketing e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCursoOnline;
