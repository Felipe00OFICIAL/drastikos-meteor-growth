import { advogadosPosts } from "@/data/advogados-blog";

// As páginas /advogados e /advogados/blog estão fora do ar: os cards abaixo
// mostram o resumo dos artigos, sem link para uma página inexistente.
const TEMAS_EM_PRODUCAO = [
  "Google Ads para advogados: como avaliar o investimento?",
  "Por que seu escritório recebe contatos, mas nem todos se transformam em oportunidades?",
  "Como identificar se a gestão de tráfego pago está funcionando?",
];

const BlogAdvogadosSection = () => {
  return (
    <section className="section-pad bg-background">
      <div className="container-premium max-w-container">
        <div className="text-center mb-10 sm:mb-14 max-w-container-narrow mx-auto">
          <span className="eyebrow-premium text-[#C89B3C]">
            Conhecimento para decisões melhores
          </span>
          <h2 className="mt-3 text-h2 font-bold text-foreground">
            Marketing jurídico, performance e crescimento de escritórios.
          </h2>
          <p className="mt-4 text-lead text-foreground/70">
            Conteúdos para advogados que desejam compreender melhor seus investimentos em marketing, avaliar estratégias de aquisição e desenvolver uma presença digital mais estruturada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {advogadosPosts.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-sm"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="w-full h-full object-cover opacity-50 transition-all duration-700 group-hover:opacity-70 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>

              <div className="flex min-w-0 flex-col flex-1 card-pad">
                <h3 className="text-card-title font-bold text-foreground">
                  {post.title}
                </h3>
                <p className="mt-3 text-body text-foreground/70 flex-1">
                  {post.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TEMAS_EM_PRODUCAO.map((t) => (
            <article key={t} className="flex flex-col rounded-2xl border border-white/10 card-pad">
              <span className="eyebrow-premium text-[#C89B3C]">Tema em produção</span>
              <h3 className="mt-3 text-card-title font-bold text-foreground">{t}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogAdvogadosSection;
