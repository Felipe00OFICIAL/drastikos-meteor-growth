import { useState, useEffect } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean;
  }
}


const WhatsAppButton = () => {
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("wa_guide_popup_dismissed");
    if (dismissed) setShowPopup(false);
  }, []);

  const closePopup = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setShowPopup(false);
    sessionStorage.setItem("wa_guide_popup_dismissed", "1");
  };

  const handleClick = () => {
    closePopup();
    openWhatsApp(
      "Guia",
      "botao_flutuante_guia"
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showPopup && (
        <div
          onClick={handleClick}
          className="relative max-w-[260px] cursor-pointer rounded-2xl bg-white text-gray-900 p-4 pr-8 shadow-2xl animate-bounce"
          style={{
            animationDuration: "1.8s",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          <button
            onClick={closePopup}
            aria-label="Fechar"
            className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <X className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <p className="text-xs sm:text-sm leading-snug">
            Mande uma mensagem agora em nosso WhatsApp com a palavra{" "}
            <strong>"Guia"</strong> e receba um Guia de Marketing completo
            referente à sua profissão.
          </p>
          <span
            className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45"
            style={{ boxShadow: "2px 2px 4px rgba(0,0,0,0.05)" }}
          />
        </div>
      )}

      <a
        href="tel:+5511965439284"
        onClick={(e) => {
          if (window.gtag_report_conversion) {
            e.preventDefault();
            window.gtag_report_conversion("tel:+5511965439284");
          }
        }}
        className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        aria-label="Ligar agora"
      >
        <Phone className="w-6 h-6" />
      </a>

      <button
        onClick={handleClick}
        className="bg-green-500 text-white rounded-full p-4 shadow-lg hover:bg-green-600 transition-colors"
        aria-label="Entrar em contato via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};

export default WhatsAppButton;
