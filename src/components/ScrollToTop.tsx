import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 80;
const ANCHOR_BASE_PATHS = [
  "/medico",
  "/medicos",
  "/advogados",
  "/dentistas",
  "/nutricionistas",
  "/estetica",
  "/mei",
];

const getPathAnchor = (pathname: string) => {
  const matchedBasePath = ANCHOR_BASE_PATHS.find(
    (basePath) => pathname.startsWith(`${basePath}/`) && pathname.length > basePath.length + 1,
  );

  if (!matchedBasePath) {
    return "";
  }

  return decodeURIComponent(pathname.slice(matchedBasePath.length + 1).split("/")[0]);
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const targetId = hash
      ? decodeURIComponent(hash.replace("#", ""))
      : getPathAnchor(pathname);

    if (!targetId) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    let observer: MutationObserver | null = null;
    let retryTimeout: number | null = null;
    let settleTimeout: number | null = null;
    let attempts = 0;

    const revealAnimatedAncestors = (element: HTMLElement) => {
      // Force-reveal any AnimatedSection ancestors so getBoundingClientRect is accurate
      let node: HTMLElement | null = element;
      while (node && node !== document.body) {
        const cls = node.className;
        if (typeof cls === "string" && cls.includes("opacity-0")) {
          node.classList.remove("opacity-0", "translate-y-10", "translate-y-5", "translate-y-20");
          node.classList.add("opacity-100", "translate-y-0");
        }
        node = node.parentElement;
      }
    };

    const scrollToElement = (behavior: ScrollBehavior = "auto") => {
      const element = document.getElementById(targetId);
      if (!element) {
        return false;
      }

      revealAnimatedAncestors(element);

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
