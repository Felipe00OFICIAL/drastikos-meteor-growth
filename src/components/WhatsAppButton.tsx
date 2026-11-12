import { MessageCircle, Phone } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean;
  }
}

const WhatsAppButton = () => {
  const handleClick = () => {
    openWhatsApp("Olá! Gostaria de saber mais sobre os serviços da Drastikos.", "botao_flutuante");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <a
        href="tel:+5511965439284"
        onClick={(e) => {
          if (window.gtag_report_conversion) {
            e.preventDefault();
            window.gtag_report_conversion("tel:+5511965439284");
          }
        }}
        className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors mb-3"
        aria-label="Ligar agora"
      >
        <Phone className="w-7 h-7" />
      </a>

      <button
        onClick={handleClick}
        className="bg-green-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
        aria-label="Entrar em contato via WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
};

export default WhatsAppButton;
