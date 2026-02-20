import { MessageCircle, Palette, Globe, Megaphone, Video, Compass, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { Link } from "react-router-dom";

import barbeiro from "@/assets/mei/barbeiro.webp";
import confeiteira from "@/assets/mei/confeiteira.webp";
import fotografo from "@/assets/mei/fotografo.webp";
import eletricista from "@/assets/mei/eletricista.webp";
import logoWhite from "@/assets/logo-white.png";
import heroBg from "@/assets/mei/hero-bg.png";

const Mei = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Sou microempreendedor e quero um orçamento sem compromisso!", "lp_mei");
  };

  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Identidade Visual",
      subtitle: "Logos que marcam.",
      description: "Sua marca precisa ser lembrada. Criamos logotipos e identidades visuais que transmitem profissionalismo desde o primeiro contato.",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Sites & LPs",
      subtitle: "Sua vitrine 24h no ar.",
      description: "Um site profissional que trabalha por você enquanto você trabalha. Landing pages que convertem visitantes em clientes.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Tráfego Pago",
      subtitle: "Apareça para quem quer comprar hoje.",
      description: "Google Ads e Meta Ads configurados para atrair clientes prontos para contratar. Sem desperdício de verba.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Social Media & Vídeos",
      subtitle: "Conteúdo que engaja e vende.",
      description: "Gestão completa das suas redes sociais com conteúdo estratégico e vídeos que mostram o valor do seu trabalho.",
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: "Consultoria",
      subtitle: "O caminho estratégico para crescer.",
      description: "Não sabe por onde começar? Montamos um plano de ação personalizado para o momento do seu negócio.",
      color: "from-rose-500 to-pink-500",
    },
  ];

  const segments = [
    { image: barbeiro, label: "Barbeiros & Salões" },
    { image: confeiteira, label: "Confeiteiros & Gastronomia" },
    { image: fotografo, label: "Fotógrafos & Videomakers" },
    { image: eletricista, label: "Eletricistas & Reformas" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 py-6">
        <div className="container mx-auto px-4 flex justify-center">
          <Link to="/"><img src={logoWhite} alt="Drastikos" className="h-8" /></Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950" />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              Para Microempreendedores & Prestadores de Serviço
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">
              Marketing Digital para Microempreendedores
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
              Sua empresa não precisa ser grande para ter um{" "}
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                marketing de gigante.
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Da criação da sua Logo ao Tráfego Pago que traz clientes.{" "}
              <span className="text-white font-medium">A Drastikos é o braço direito do seu negócio.</span>
            </p>

            <Button
              onClick={handleCTA}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-0 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 px-8 py-7 text-lg font-bold rounded-xl group"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Quero um orçamento sem compromisso
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-400 mb-4">
              Serviços
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              Tudo que seu negócio precisa,{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">em um só lugar.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} text-white mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                <p className="text-sm font-semibold text-orange-400 mb-3">{service.subtitle}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segments Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-zinc-950" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-400 mb-4">
              Segmentos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              Atendemos todos os setores{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">com soluções sob medida.</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Não importa o seu ramo. Se você é MEI ou prestador de serviço, temos a solução certa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {segments.map((segment, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src={segment.image}
                  alt={segment.label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-lg font-bold">{segment.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferencial */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 mb-8">
              <ChevronRight className="w-8 h-8" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Serviços avulsos ou assessoria completa.{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Você escolhe o que o seu momento exige.
              </span>
            </h2>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Precisa só de uma logo? Feito. Quer um pacote completo com site, tráfego e redes sociais? Também. 
              Na Drastikos, você monta o serviço ideal para o seu bolso e para o seu objetivo.
            </p>
            <Button
              onClick={handleCTA}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-0 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 px-8 py-7 text-lg font-bold rounded-xl group"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Quero um orçamento sem compromisso
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <img src={logoWhite} alt="Drastikos" className="h-6 mx-auto mb-4 opacity-50" />
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Drastikos. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <button
        onClick={handleCTA}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Mei;
