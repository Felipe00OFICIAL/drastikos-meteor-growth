import { Link, useParams, Navigate } from "react-router-dom";
import { ChevronRight, ArrowLeft, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { getPostBySlug } from "@/data/advogados-blog";
import { openWhatsApp } from "@/lib/tracking";

const AdvogadosBlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/advogados/blog" replace />;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.h1,
    description: post.metaDescription,
    image: post.image,
    author: { "@type": "Organization", name: "Drastikos" },
    publisher: {
      "@type": "Organization",
      name: "Drastikos",
      url: "https://lp.drastikos.com.br",
    },
    mainEntityOfPage: `https://lp.drastikos.com.br/advogados/blog/${post.slug}`,
  };

  const handleCTA = () => {
    openWhatsApp(
      `Olá! Quero solicitar o Guia Gratuito sobre "${post.title}" e falar com um estrategista Drastikos.`,
      `blog_advogados_${post.slug}`,
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO
        title={post.metaTitle}
        description={post.metaDescription}
        path={`/advogados/blog/${post.slug}`}
        image={post.image}
        type="article"
        jsonLd={jsonLd}
      />
      <Header />

      <article className="pt-28 sm:pt-36 pb-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-foreground/60 flex items-center gap-1.5 flex-wrap">
            <Link to="/advogados" className="hover:text-[#C89B3C]">Advogados</Link>
            <ChevronRight size={14} />
            <Link to="/advogados/blog" className="hover:text-[#C89B3C]">Blog</Link>
            <ChevronRight size={14} />
            <span className="text-foreground line-clamp-1">{post.title}</span>
          </nav>

          {/* Hero image */}
          <div className="relative mt-6 sm:mt-8 overflow-hidden rounded-2xl border border-white/10 aspect-[16/9]">
            <img
              src={post.image}
              alt={post.h1}
              width={1024}
              height={576}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          </div>

          <h1 className="mt-8 sm:mt-10 text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
            {post.h1}
          </h1>

          <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] leading-relaxed text-foreground/85">
            {post.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="pt-4 text-xl sm:text-2xl font-bold text-foreground">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={i} className="pt-2 text-lg sm:text-xl font-semibold text-foreground">
                    {block.text}
                  </h3>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          {/* Final CTA block */}
          <div className="mt-12 sm:mt-16 rounded-2xl border border-[#C89B3C]/30 bg-gradient-to-br from-[#C89B3C]/10 to-transparent p-6 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Solicite agora o seu Guia Gratuito
            </h2>
            <p className="mt-3 text-sm sm:text-base text-foreground/80 max-w-xl mx-auto">
              Fale com um estrategista Drastikos pelo WhatsApp e receba o material completo, sem custo.
            </p>
            <button
              type="button"
              onClick={handleCTA}
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-semibold text-black shadow-[0_8px_24px_-6px_rgba(200,155,60,0.6)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-6px_rgba(200,155,60,0.8)] transition-all"
              style={{
                background:
                  "linear-gradient(135deg, #F3D98A 0%, #D4A63E 45%, #C89B3C 100%)",
              }}
            >
              <MessageCircle size={18} />
              Solicitar Guia Gratuito no WhatsApp
            </button>
          </div>

          <div className="mt-10">
            <Link
              to="/advogados/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/70 hover:text-[#C89B3C] transition-colors"
            >
              <ArrowLeft size={16} />
              Voltar para o Blog
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
};

export default AdvogadosBlogPost;
