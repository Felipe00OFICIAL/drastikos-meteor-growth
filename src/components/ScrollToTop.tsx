import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ANCHOR_BASE_PATHS = [
  "/medico",
  "/medicos",
  "/advogados",
  "/dentistas",
  "/nutricionistas",
  "/estetica",
  "/mei",
];

const HIDDEN_ANIMATION_CLASSES = ["opacity-0", "translate-y-10", "translate-y-5", "translate-y-20"];
const VISIBLE_ANIMATION_CLASSES = ["opacity-100", "translate-y-0"];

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
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetId = hash
      ? decodeURIComponent(hash.replace("#", ""))
      : getPathAnchor(pathname);

    if (!targetId) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    let observer: MutationObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let retryTimeout: number | null = null;
    const settleTimeouts: number[] = [];
    let attempts = 0;

    const revealAnimatedState = (element: HTMLElement) => {
      const revealNode = (node: HTMLElement) => {
        const cls = node.className;
        if (typeof cls !== "string") {
          return;
        }

        if (HIDDEN_ANIMATION_CLASSES.some((className) => cls.includes(className))) {
          node.classList.remove(...HIDDEN_ANIMATION_CLASSES);
          node.classList.add(...VISIBLE_ANIMATION_CLASSES);
        }
      };

      // Force-reveal animated ancestors so getBoundingClientRect is accurate
      let node: HTMLElement | null = element;
      while (node && node !== document.body) {
        revealNode(node);
        node = node.parentElement;
      }

      // /medicos uses AnimatedSection *inside* each anchor wrapper, so reveal descendants too
      element
        .querySelectorAll<HTMLElement>(
          '[class*="opacity-0"], [class*="translate-y-10"], [class*="translate-y-5"], [class*="translate-y-20"]',
        )
        .forEach(revealNode);
    };

    const scrollToElement = (behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth") => {
      const element = document.getElementById(targetId);
      if (!element) {
        return false;
      }

      revealAnimatedState(element);

      element.scrollIntoView({
        behavior,
        block: "start",
        inline: "nearest",
      });

      return true;
    };

    const tryScroll = () => {
      attempts += 1;
      const found = scrollToElement();

      if (found) {
        if (observer) {
          observer.disconnect();
          observer = null;
        }

        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }

        if (retryTimeout) {
          window.clearTimeout(retryTimeout);
          retryTimeout = null;
        }

        [150, 400, 900, 1400].forEach((delay) => {
          const timeout = window.setTimeout(() => {
            scrollToElement(prefersReducedMotion ? "auto" : "smooth");
          }, delay);

          settleTimeouts.push(timeout);
        });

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
      attributes: true,
    });

    resizeObserver = new ResizeObserver(() => {
      scrollToElement("auto");
    });

    resizeObserver.observe(document.body);

    const onLoad = () => {
      scrollToElement(prefersReducedMotion ? "auto" : "smooth");
      window.setTimeout(() => scrollToElement("auto"), 300);
    };

    window.addEventListener("load", onLoad);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(tryScroll);
    });

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("load", onLoad);
      if (retryTimeout) {
        window.clearTimeout(retryTimeout);
      }
      settleTimeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
