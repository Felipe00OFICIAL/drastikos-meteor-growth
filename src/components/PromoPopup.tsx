import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

const STORAGE_KEY = "promo_popup_dismissed";

const PromoPopup = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  const handleCTA = () => {
    close();
    openWhatsApp(
      "Olá! Quero saber mais sobre o time de marketing completo por R$ 2.388,00!",
      "promo_popup_cta"
    );
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={close}
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[480px] bg-white rounded-[20px] p-6 sm:p-10 text-center"
        style={{
          boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        <button
          onClick={close}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>

        <h2
          className="text-xl sm:text-2xl font-bold text-gray-900 mb-2"
          style={{ lineHeight: 1.3 }}
        >
          Tenha uma Time de Marketing Completo.
        </h2>

        <p className="text-sm sm:text-base text-gray-600 mb-1">
          Com mais de <strong>15 Serviços</strong> inclusos.
        </p>

        <p className="text-lg sm:text-2xl font-bold text-gray-900 my-3">
          Apenas R$ 2.388,00{" "}
          <span className="block text-sm sm:text-base font-medium text-gray-500">
            ou 12x Sem Juros
          </span>
        </p>

        <p className="text-xs sm:text-sm font-semibold text-red-600 uppercase tracking-wide mb-6">
          🔥 Por tempo Limitado
        </p>

        <button
          onClick={handleCTA}
          className="w-full py-3.5 sm:py-4 px-6 rounded-full text-white font-bold text-sm sm:text-base transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, #0d9668, #047857)",
            boxShadow: "0 4px 14px rgba(13,150,104,0.4)",
          }}
        >
          Quero meu time de marketing
        </button>
      </div>
    </div>
  );
};

export default PromoPopup;
