import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash (anchor), scroll to that element instead of the top
    if (hash) {
      const scrollToAnchor = (attempt = 0) => {
        const id = decodeURIComponent(hash.replace("#", ""));
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (attempt < 20) {
          // Element may not be mounted yet (lazy images, sections still rendering)
          setTimeout(() => scrollToAnchor(attempt + 1), 150);
        }
      };
      // Wait one tick for the page to render before first attempt
      setTimeout(() => scrollToAnchor(0), 50);

      // Re-align after window load (images finish loading and shift layout)
      const onLoad = () => scrollToAnchor(0);
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
