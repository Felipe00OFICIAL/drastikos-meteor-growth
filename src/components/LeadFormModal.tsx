import { lazy, Suspense, useEffect, useState } from "react";
import { X } from "lucide-react";
import { OPEN_LEAD_FORM_EVENT, isLeadFormLink, recordCtaClick } from "@/lib/lead-form-modal";

const LeadQualificationForm = lazy(() => import("@/components/LeadQualificationForm"));

const LeadFormModal = () => {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);

  useEffect(() => {
    const show = () => { setSession((s) => s + 1); setOpen(true); };
    const onClick = (e: MouseEvent) => {
      recordCtaClick(e.target);
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href || !isLeadFormLink(href)) return;
      e.preventDefault();
      e.stopPropagation();
      show();
    };
    window.addEventListener(OPEN_LEAD_FORM_EVENT, show);
    document.addEventListener("click", onClick, true);
    if (window.location.hash === "#formulario") { show(); }
    return () => {
      window.removeEventListener(OPEN_LEAD_FORM_EVENT, show);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!open) return null;
  return (
    <div className="dqf-overlay" role="dialog" aria-modal="true" aria-label="Diagnóstico estratégico" onClick={() => setOpen(false)}>
      <div className="dqf-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dqf-close" aria-label="Fechar" onClick={() => setOpen(false)}><X size={20} /></button>
        <Suspense fallback={<div className="dqf-loading" />}>
          <LeadQualificationForm key={session} />
        </Suspense>
      </div>
    </div>
  );
};

export default LeadFormModal;
