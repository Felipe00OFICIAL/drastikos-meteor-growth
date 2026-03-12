import starMarker from "@/assets/star-marker.png";
import { Rocket, TrendingUp, Users, Brain, Network, Sparkles } from "lucide-react";

const StarMarker = ({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };
  return <img src={starMarker} alt="" className={`${sizes[size]} object-contain`} />;
};

const ImpactTimeline = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex justify-center mb-6">
            <StarMarker size="xl" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Marcos de Impacto
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada ponto da nossa trajetória representa uma conquista que nos impulsionou adiante
          </p>
        </div>

        {/* Bento Grid Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 max-w-6xl mx-auto">

          {/* 2019 - O BIG BANG — Large card spanning 7 cols */}
          <div className="md:col-span-7 bg-[hsl(220,30%,12%)] rounded-2xl p-8 md:p-10 relative overflow-hidden group">
            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
              backgroundImage: "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <StarMarker size="md" />
                <span className="text-sm font-semibold tracking-[0.3em] uppercase text-[hsl(0,0%,50%)]">2019</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                O BIG BANG
              </h3>
              <p className="text-[hsl(0,0%,65%)] text-base md:text-lg leading-relaxed mb-6">
                A Drastikos nasce com a missão de democratizar o marketing digital para empresas de todos os tamanhos.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[hsl(16,100%,50%,0.15)] flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm text-[hsl(0,0%,50%)] font-medium">Lançamento da missão</span>
              </div>
            </div>
          </div>

          {/* 2020 - PRIMEIRO MARCO — 5 cols */}
          <div className="md:col-span-5 bg-[hsl(220,25%,15%)] rounded-2xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <StarMarker size="sm" />
                <span className="text-sm font-semibold tracking-[0.3em] uppercase text-[hsl(0,0%,50%)]">2020</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                PRIMEIRO MARCO
              </h3>
              <div className="space-y-3 mb-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[hsl(0,0%,70%)] to-[hsl(0,0%,90%)] bg-clip-text text-transparent">
                    +100
                  </span>
                  <span className="text-sm text-[hsl(0,0%,55%)]">Projetos</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-accent">
                    +R$ 85K
                  </span>
                  <span className="text-sm text-[hsl(0,0%,55%)]">economizados</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[hsl(120,50%,55%)]">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">Feedbacks Positivos</span>
              </div>
            </div>
          </div>

          {/* 2021/2022 - RECONHECIMENTO — Full width */}
          <div className="md:col-span-12 bg-[hsl(220,28%,10%)] rounded-2xl p-8 md:p-10 relative overflow-hidden">
            {/* Subtle video-like gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(220,28%,10%)] via-[hsl(220,20%,14%)] to-[hsl(220,28%,10%)] opacity-60" />
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-5">
                    <StarMarker size="md" />
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold tracking-[0.3em] uppercase text-[hsl(0,0%,50%)]">2021</span>
                      <span className="text-[hsl(0,0%,30%)]">/</span>
                      <span className="text-sm font-semibold tracking-[0.3em] uppercase text-[hsl(0,0%,50%)]">2022</span>
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    RECONHECIMENTO E EXPANSÃO
                  </h3>
                  <p className="text-[hsl(0,0%,65%)] text-base md:text-lg leading-relaxed max-w-xl">
                    250 Projetos realizados e crescimento acelerado. A equipe se expande e os resultados falam por si.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="text-5xl md:text-7xl font-bold bg-gradient-to-b from-white to-[hsl(0,0%,60%)] bg-clip-text text-transparent">
                      91%
                    </div>
                    <div className="absolute -inset-4 bg-accent/5 rounded-full blur-2xl" />
                  </div>
                  <span className="text-sm text-[hsl(0,0%,55%)] font-medium">Feedback Positivo</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="w-4 h-4 text-accent" />
                    <span className="text-xs text-[hsl(0,0%,45%)]">Equipe colaborativa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2023/2024 — 5 cols */}
          <div className="md:col-span-5 bg-[hsl(220,25%,13%)] rounded-2xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <StarMarker size="sm" />
                <span className="text-sm font-semibold tracking-[0.3em] uppercase text-[hsl(0,0%,50%)]">2023 / 2024</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                CONSOLIDAÇÃO
              </h3>
              <p className="text-[hsl(0,0%,60%)] text-sm leading-relaxed mb-5">
                Novos mercados conquistados e presença digital fortalecida em múltiplos segmentos.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm text-[hsl(0,0%,50%)]">Múltiplos segmentos</span>
              </div>
            </div>
          </div>

          {/* 2025 - O FUTURO — 7 cols */}
          <div className="md:col-span-7 rounded-2xl p-8 md:p-10 relative overflow-hidden" style={{
            background: "linear-gradient(135deg, hsl(220,30%,12%) 0%, hsl(250,25%,15%) 50%, hsl(220,30%,12%) 100%)"
          }}>
            {/* Holographic shimmer */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: "radial-gradient(circle at 30% 40%, hsl(16,100%,50%) 0%, transparent 50%), radial-gradient(circle at 70% 60%, hsl(220,80%,60%) 0%, transparent 50%)"
            }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <StarMarker size="lg" />
                <span className="text-sm font-semibold tracking-[0.3em] uppercase text-accent">2025</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                O FUTURO DA DRASTIKOS
              </h3>
              <p className="text-[hsl(0,0%,65%)] text-base md:text-lg leading-relaxed mb-6">
                Aquisição de novas tecnologias e integração de Nós de IA para resultados ainda mais expressivos.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-bold text-white">+300</span>
                  <span className="text-sm text-[hsl(0,0%,55%)]">Projetos realizados</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-6">
                <div className="w-10 h-10 rounded-lg bg-[hsl(220,80%,60%,0.15)] flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[hsl(220,80%,70%)]" />
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                  <Network className="w-5 h-5 text-accent" />
                </div>
                <span className="text-xs text-[hsl(0,0%,45%)]">IA & Redes Neurais</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ImpactTimeline;
