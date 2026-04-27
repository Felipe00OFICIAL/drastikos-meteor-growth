// Tracking helper para Google Ads, GA4 e Meta Pixel
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    trackWhatsAppConversion?: () => void;
  }
}

export const trackWhatsAppClick = (label?: string) => {
  if (window.gtag) {
    // Google Ads conversion
    window.gtag('event', 'conversion', {
      send_to: 'AW-17536725681/whatsapp_click',
      event_category: 'contato',
      event_label: label || 'whatsapp_click',
    });
    // GA4 generate_lead event
    window.gtag('event', 'generate_lead', {
      event_category: 'contato',
      event_label: label || 'whatsapp',
    });
  }
  // Meta Pixel - Lead + Contact
  if (window.fbq) {
    window.fbq('track', 'Lead', {
      content_name: label || 'whatsapp_click',
      content_category: 'contato',
    });
    window.fbq('track', 'Contact', {
      content_name: label || 'whatsapp_click',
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
