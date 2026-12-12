import { advogadosPosts } from "@/data/advogados-blog";

// As páginas /advogados e /advogados/blog estão fora do ar: os cards abaixo
// mostram o resumo dos artigos, sem link para uma página inexistente.
const BlogAdvogadosSection = () => {
  return (
    <section className="section-pad bg-background">
      <div className="container-premium max-w-container">
        <div className="text-center mb-10 sm:mb-14 max-w-container-narrow mx-auto">
          <span className="eyebrow-premium text-foreground/70">
            Conhecimento que gera decisões
          </span>
          <h2 className="mt-3 text-h2 font-bold text-foreground">
            Seu próximo avanço pode começar por aqui.
          </h2>
          <p className="mt-4 text-body text-muted-foreground">
            Estratégias e insights sobre tráfego pago, performance e crescimento na advocacia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {advogadosPosts.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col overflow-hidden rounded-[16px] border border-border bg-card transition-shadow duration-300 hover:shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)]"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
              </div>

              <div className="flex min-w-0 flex-col flex-1 card-pad">
                <h3 className="text-[22px] leading-tight font-medium tracking-[-0.03em] text-foreground">
                  {post.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground flex-1">
                  {post.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogAdvogadosSection;
