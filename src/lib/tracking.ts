// Tracking helper para Google Ads e GA4
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    trackWhatsAppConversion?: () => void;
  }
}

export const trackWhatsAppClick = (label?: string) => {
  if (window.gtag) {
    // Google Ads conversion
    window.gtag('event', 'conversion', {
      send_to: 'AW-1753672568/whatsapp_click',
      event_category: 'contato',
      event_label: label || 'whatsapp_click',
    });
    // GA4 generate_lead event
    window.gtag('event', 'generate_lead', {
      event_category: 'contato',
      event_label: label || 'whatsapp',
    });
  }
};

export const openWhatsApp = (message: string, label?: string) => {
  trackWhatsAppClick(label);
  const phoneNumber = "5511965439284";
  const encoded = encodeURIComponent(message);
  const url = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encoded}`;
  window.open(url, '_blank');
};
