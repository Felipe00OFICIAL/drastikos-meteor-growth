import { useEffect, useRef } from "react";

/**
 * Global fragment/trajectory field.
 * A single <canvas> fixed behind the page. Fragments start clustered (meteor),
 * spread across the viewport as the user scrolls, then reconverge near the CTA.
 * Extremely lightweight canvas 2D — no libs.
 */
type Fragment = {
  seed: number;
  bx: number; // base x [0..1]
  by: number; // base y [0..1]
  r: number;  // radius px
  rot: number;
  drift: number; // parallax speed
};

const PETROL = "31, 59, 54"; // rgb of #1F3B36
const INK = "17, 17, 17";

const MeteorTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({ w: 0, h: 0, dpr: 1, scroll: 0, docH: 1 });
  const fragsRef = useRef<Fragment[]>([]);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    // Build fragments with deterministic pseudo-random distribution
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 22 : 44;
    const frags: Fragment[] = [];
    let s = 1;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    for (let i = 0; i < count; i++) {
      frags.push({
        seed: i,
        bx: rand(),
        by: rand(),
        r: 1 + rand() * (isMobile ? 2.5 : 4),
        rot: rand() * Math.PI * 2,
        drift: 0.3 + rand() * 1.2,
      });
    }
    fragsRef.current = frags;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      stateRef.current.dpr = dpr;
      stateRef.current.w = w;
      stateRef.current.h = h;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateScroll();
    };

    const updateScroll = () => {
      const doc = document.documentElement;
      stateRef.current.scroll = doc.scrollTop;
      stateRef.current.docH = Math.max(1, doc.scrollHeight - doc.clientHeight);
    };

    const draw = () => {
      const { w, h, scroll, docH } = stateRef.current;
      const p = Math.min(1, Math.max(0, scroll / docH));

      ctx.clearRect(0, 0, w, h);

      // Cluster center (meteor) — starts top-right, moves down-left across the page,
      // finally recomposes at center for the CTA.
      // We describe cluster tightness by 'coherence' [0..1]
      // 1 = fully bound meteor, 0 = spread across the page
      // Coherence: high at start (0..0.08), low in middle, high again at end (0.9..1)
      const coherence = (() => {
        if (p < 0.08) return 1 - (p / 0.08) * 0.85; // 1 -> 0.15
        if (p > 0.9) return 0.15 + ((p - 0.9) / 0.1) * 0.85; // 0.15 -> 1
        return 0.15;
      })();

      // Cluster center position (in viewport-relative coords)
      const cxNorm = 0.75 - p * 0.5 + Math.sin(p * Math.PI) * 0.05; // 0.75 -> 0.25
      const cyNorm = 0.45 + Math.sin(p * Math.PI) * 0.1;
      const cx = cxNorm * w;
      const cy = cyNorm * h;

      // Draw subtle trajectory line (petrol) — a curve behind fragments
      ctx.save();
      ctx.strokeStyle = `rgba(${PETROL}, ${0.06 + p * 0.04})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const startY = -20;
      const endY = h + 20;
      const segments = 40;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const y = startY + (endY - startY) * t;
        const wave = Math.sin(t * Math.PI * 2 + p * Math.PI) * 60;
        const x = cx + wave * (1 - coherence * 0.5);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      const frags = fragsRef.current;
      for (let i = 0; i < frags.length; i++) {
        const f = frags[i];

        // Spread anchor across the whole viewport
        const spreadX = (f.bx - 0.5) * w * 1.1;
        const spreadY = (f.by - 0.5) * h * 1.4;

        // Interpolate between cluster origin (0,0 offset) and spread
        const ox = spreadX * (1 - coherence);
        const oy = spreadY * (1 - coherence);

        // Parallax with scroll (fragments drift slightly)
        const parallax = -scroll * 0.03 * f.drift * (1 - coherence * 0.7);

        // Position
        const x = cx + ox + Math.cos(f.rot + p * 3) * 8 * coherence;
        const y = cy + oy + parallax + Math.sin(f.rot + p * 3) * 8 * coherence;

        // Size grows slightly in middle
        const rMul = 1 + (1 - Math.abs(p - 0.5) * 2) * 0.4;
        const r = f.r * rMul;

        // Color/opacity — petrol accents only near start/end, ink neutral in middle
        const useAccent = coherence > 0.45 || (i % 7 === 0);
        const rgb = useAccent ? PETROL : INK;
        const alpha = 0.08 + (1 - Math.abs(p - 0.5) * 2) * 0.14 + (useAccent ? 0.08 : 0);

        // Draw an irregular shard (small triangle) instead of a perfect circle
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(f.rot + p * 1.5 + parallax * 0.02);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(-r, r * 0.6);
        ctx.lineTo(r * 1.1, 0);
        ctx.lineTo(-r * 0.4, -r);
        ctx.closePath();
        ctx.fill();

        // subtle glow for a few
        if (useAccent && i % 5 === 0) {
          ctx.fillStyle = `rgba(${PETROL}, 0.05)`;
          ctx.beginPath();
          ctx.arc(0, 0, r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const tick = () => {
      draw();
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => updateScroll();

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reducedMotion.current) {
      draw();
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "multiply" }}
    />
  );
};

export default MeteorTrail;
