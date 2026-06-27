import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Always start pages at the top. Only scroll to an in-page section
    // when an explicit hash is present in the URL (e.g. /pagina#secao).
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const targetId = decodeURIComponent(hash.replace("#", ""));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let attempts = 0;
    let retryTimeout: number | null = null;

    const tryScroll = () => {
      attempts += 1;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        return;
      }
      if (attempts < 40) {
        retryTimeout = window.setTimeout(tryScroll, 100);
      }
    };

    window.requestAnimationFrame(tryScroll);

    return () => {
      if (retryTimeout) window.clearTimeout(retryTimeout);
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
