import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "@/lib/tracking";

const WhatsAppButton = () => {
  return (
    <button
      onClick={() => openWhatsApp("Olá! Gostaria de contratar meu time de marketing completo!", "botao_flutuante")}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce"
      aria-label="Entrar em contato via WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
};

export default WhatsAppButton;
