export const OPEN_LEAD_FORM_EVENT = "drastikos:open-lead-form";
export const openLeadForm = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_LEAD_FORM_EVENT));
};
/** Links that used to leave the site (WhatsApp) or jump to the form now open the pop-up. */
export const isLeadFormLink = (href: string) => /wa\.me|whatsapp:|api\.whatsapp|#formulario/i.test(href);

let lastCta = "";
/** Records which CTA the visitor clicked last (label + section), sent as origem_cta. */
export const recordCtaClick = (target: EventTarget | null) => {
  const el = (target as HTMLElement | null)?.closest?.("a, button") as HTMLElement | null;
  if (!el || el.closest(".dqf-modal")) return;
  const label = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
  const section = el.closest("section[id], footer, header")?.getAttribute("id") || el.closest("footer, header")?.tagName.toLowerCase() || "";
  lastCta = [section, label].filter(Boolean).join(" | ").slice(0, 200);
};
export const getLastCta = () => lastCta;
