import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 80;

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const id = decodeURIComponent(hash.replace("#", ""));
    let observer: MutationObserver | null = null;
    let retryTimeout: number | null = null;
    let settleTimeout: number | null = null;
    let attempts = 0;

    const scrollToElement = (behavior: ScrollBehavior = "auto") => {
      const element = document.getElementById(id);
      if (!element) {
        return false;
      }

      const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
      window.scrollTo({ top, behavior });
      return true;
    };

    const tryScroll = () => {
      attempts += 1;
      const found = scrollToElement(attempts === 1 ? "auto" : "smooth");

      if (found) {
        if (observer) {
          observer.disconnect();
          observer = null;
        }

        if (retryTimeout) {
          window.clearTimeout(retryTimeout);
          retryTimeout = null;
        }

        settleTimeout = window.setTimeout(() => {
          scrollToElement("auto");
        }, 450);

        return;
      }

      if (attempts < 80) {
        retryTimeout = window.setTimeout(tryScroll, 125);
      }
    };

    observer = new MutationObserver(() => {
      scrollToElement("auto");
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const onLoad = () => {
      scrollToElement("auto");
      window.setTimeout(() => scrollToElement("auto"), 300);
    };

    window.addEventListener("load", onLoad);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(tryScroll);
    });

    return () => {
      observer?.disconnect();
      window.removeEventListener("load", onLoad);
      if (retryTimeout) {
        window.clearTimeout(retryTimeout);
      }
      if (settleTimeout) {
        window.clearTimeout(settleTimeout);
      }
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
