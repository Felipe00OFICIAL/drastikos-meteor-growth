import heroVideo from "@/assets/hero-video.mp4.asset.json";

const HeroSection = () => {
  return (
    <section className="relative w-full bg-[#F9FAF8] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[60vh] lg:min-h-[75vh]">
          {/* Left: authority tagline */}
          <div className="flex items-center justify-center lg:justify-start">
            <p className="font-heading text-2xl sm:text-3xl lg:text-4xl text-black leading-tight max-w-md text-center lg:text-left">
              Drastikos — Líderes na construção de autoridade e credibilidade para escritórios e consultórios de alto padrão.
            </p>
          </div>

          {/* Right: looping video */}
          <div className="w-full flex justify-center lg:justify-end">
            <video
              src={heroVideo.url}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
