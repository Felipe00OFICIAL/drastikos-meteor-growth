import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean;
  }
}

const WhatsAppButton = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("wa_guide_popup_dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setShowPopup(true), 10000);
    return () => clearTimeout(timer);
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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {showPopup && (
          <motion.div
            key="wa-popup"
            initial={{ opacity: 0, scale: 0.15, x: 260, y: 320 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 40 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
            onClick={closePopup}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[320px] sm:max-w-[380px] rounded-2xl bg-white text-gray-900 p-5 sm:p-6 text-center shadow-2xl"
              style={{
                boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
              }}
            >
              <button
                onClick={closePopup}
                aria-label="Fechar"
                className="absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
              <p className="text-sm sm:text-base leading-snug pr-2">
                Mande uma mensagem agora em nosso WhatsApp com a palavra{" "}
                <strong>"Guia"</strong> e receba um Guia de Marketing completo
                referente à sua profissão.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href="tel:+5511965439284"
        onClick={(e) => {
          if (window.gtag_report_conversion) {
            e.preventDefault();
            window.gtag_report_conversion("tel:+5511965439284");
          }
        }}
        className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center mb-3"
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

