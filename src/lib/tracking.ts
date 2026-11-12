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

// Conversão específica do Google Ads para a página /advogados
const trackAdvogadosConversion = (): Promise<void> => {
  return new Promise((resolve) => {
    if (!window.gtag) {
      resolve();
      return;
    }
    let resolved = false;
    const done = () => {
      if (resolved) return;
      resolved = true;
      resolve();
    };
    window.gtag('event', 'conversion', {
      send_to: 'AW-17536725681/UrlGCKvAmqQcELHllKpB',
      event_callback: done,
    });
    // fallback caso o callback não dispare
    setTimeout(done, 600);
  });
};

const WHATSAPP_PHONE = "5511965439284";

const isMobileDevice = () =>
  typeof navigator !== "undefined" &&
  /android|iphone|ipad|ipod/i.test(navigator.userAgent);

// No celular, abre direto no aplicativo (whatsapp://). No computador, wa.me
// abre o app desktop se instalado e cai no WhatsApp Web como alternativa.
export const getWhatsAppUrl = (message: string) => {
  const encoded = encodeURIComponent(message);
  return isMobileDevice()
    ? `whatsapp://send?phone=${WHATSAPP_PHONE}&text=${encoded}`
    : `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
};

export const openWhatsApp = async (message: string, label?: string) => {
  trackWhatsAppClick(label);
  const url = getWhatsAppUrl(message);

  const isAdvogados =
    typeof window !== 'undefined' &&
    window.location.pathname.toLowerCase().startsWith('/advogados');

  if (isAdvogados) {
    await trackAdvogadosConversion();
  }

  // whatsapp:// precisa de navegação direta; wa.me pode abrir em nova aba
  if (url.startsWith("whatsapp://")) {
    window.location.href = url;
  } else {
    window.open(url, '_blank');
  }
};

/* ------------------------------------------------------------------ *
 * Eventos comerciais da Etapa 4 (GA4 + Meta Pixel).
 * Nenhum dado pessoal é enviado nos parâmetros — apenas rótulos fixos.
 * ------------------------------------------------------------------ */

const safeGtag = (fn: () => void) => {
  try {
    if (window.gtag) fn();
  } catch {
    /* analytics nunca deve quebrar o fluxo */
  }
};

const safeFbq = (fn: () => void) => {
  try {
    if (window.fbq) fn();
  } catch {
    /* analytics nunca deve quebrar o fluxo */
  }
};

/** Clique em qualquer CTA do site (não é conversão: apenas leitura de funil). */
export const trackCTAClick = (label: string) => {
  safeGtag(() => window.gtag!('event', 'cta_click', { event_label: label }));
};

/** Primeira interação real com o formulário de qualificação. */
export const trackFormStart = () => {
  safeGtag(() => window.gtag!('event', 'form_start', { event_label: 'lead_qualification' }));
};

/** Submissão realmente gravada no banco. */
export const trackFormSubmit = () => {
  safeGtag(() =>
    window.gtag!('event', 'generate_lead', {
      event_label: 'lead_qualification',
      event_category: 'contato',
    })
  );
  safeFbq(() =>
    window.fbq!('track', 'Lead', {
      content_name: 'lead_qualification',
      content_category: 'contato',
    })
  );
};

/** Falha de envio (validação, rede ou banco). Nenhum dado pessoal é enviado. */
export const trackFormError = (reason: string) => {
  safeGtag(() =>
    window.gtag!('event', 'form_error', {
      event_label: 'lead_qualification',
      event_category: 'erro',
      error_type: reason,
    })
  );
};

/** Lead pediu continuidade da conversa no WhatsApp depois do formulário. */
export const trackScheduleRequest = () => {
  safeGtag(() =>
    window.gtag!('event', 'schedule_request', { event_label: 'lead_qualification' })
  );
};
