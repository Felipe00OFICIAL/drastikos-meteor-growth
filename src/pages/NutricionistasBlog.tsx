import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { nutricionistasPosts } from "@/data/nutricionistas-blog";

const NutricionistasBlog = () => {
  return (
    <main className="min-h-screen bg-background">
      <SEO
        title="Blog para Nutricionistas | Drastikos"
        description="Conteúdo estratégico para nutricionistas: captação de pacientes, programas high ticket e tecnologia clínica, em conformidade com o CFN."
        path="/nutricionistas/blog"
      />
      <Header />

      <section className="pt-28 sm:pt-36 pb-10 sm:pb-14">
        <div className="container mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-foreground/60 flex items-center gap-1.5 flex-wrap">
            <Link to="/nutricionistas" className="hover:text-[#C9CDD3]">Nutricionistas</Link>
            <ChevronRight size={14} />
            <span className="text-foreground">Blog</span>
          </nav>

          <h1 className="mt-6 text-3xl sm:text-5xl font-bold text-foreground">
            Conteúdo para Nutricionistas
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-foreground/70">
            Artigos práticos sobre captação de pacientes, programas de acompanhamento high ticket e gestão clínica — em conformidade com as normas do CFN.
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {nutricionistasPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/nutricionistas/blog/${post.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] transition-all duration-500 hover:-translate-y-1 hover:border-[#C9CDD3]/40 hover:shadow-[0_20px_50px_-20px_rgba(200,155,60,0.4)]"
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
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <h2 className="text-lg sm:text-xl font-bold text-foreground leading-snug group-hover:text-[#C9CDD3] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-foreground/70 leading-relaxed flex-1">
                    {post.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C9CDD3]">
                    Ler mais
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default NutricionistasBlog;
