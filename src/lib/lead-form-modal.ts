export const OPEN_LEAD_FORM_EVENT = "drastikos:open-lead-form";
export const openLeadForm = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_LEAD_FORM_EVENT));
};
/** Links that used to leave the site (WhatsApp) or jump to the form now open the pop-up. */
export const isLeadFormLink = (href: string) => /wa\.me|whatsapp:|api\.whatsapp|#formulario/i.test(href);
