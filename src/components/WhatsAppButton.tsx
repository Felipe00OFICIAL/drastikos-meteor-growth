import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

const WhatsAppButton = () => {
  const handleClick = () => {
    openWhatsApp("Olá! Gostaria de saber mais sobre os serviços da Drastikos.", "botao_flutuante");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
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
