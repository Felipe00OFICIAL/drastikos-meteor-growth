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
const SETTLE_DELAYS = [120, 320, 700];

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

    let retryTimeout: number | null = null;
    const settleTimeouts: number[] = [];
    let attempts = 0;

    const getTargetScrollTop = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      const { scrollMarginTop } = window.getComputedStyle(element);
      const offset = Number.parseFloat(scrollMarginTop || "0");

      return Math.max(rect.top + window.scrollY - offset, 0);
    };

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

      window.scrollTo({
        top: getTargetScrollTop(element),
        left: 0,
        behavior,
      });

      return true;
    };

    const tryScroll = () => {
      attempts += 1;
      const found = scrollToElement();

      if (found) {
        if (retryTimeout) {
          window.clearTimeout(retryTimeout);
          retryTimeout = null;
        }

        SETTLE_DELAYS.forEach((delay) => {
          const timeout = window.setTimeout(() => {
            scrollToElement("auto");
          }, delay);

          settleTimeouts.push(timeout);
        });

        return;
      }

      if (attempts < 80) {
        retryTimeout = window.setTimeout(tryScroll, 125);
      }
    };

    const onLoad = () => {
      scrollToElement(prefersReducedMotion ? "auto" : "smooth");
      window.setTimeout(() => scrollToElement("auto"), 300);
    };

    window.addEventListener("load", onLoad);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(tryScroll);
    });

    return () => {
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
