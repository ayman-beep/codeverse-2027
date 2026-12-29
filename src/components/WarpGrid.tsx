import { useMemo, useRef } from "react";
import { gsap, reduceMotion, useGSAP } from "../lib/gsap";

/** A perspective grid that bends like a warped floor, from the brand guide's "distorted grids". */
export const WarpGrid = () => {
  const ref = useRef<HTMLDivElement>(null);
  const lines = useMemo(() => {
    const W = 1600, H = 500, vx = W / 2;
    const warp = (x: number, y: number) => y + Math.sin(x / 210) * 18 * (y / H);
    // lines running away from you, meeting at the horizon
    const v = Array.from({ length: 33 }, (_, i) => {
      const x = (i / 32) * W * 2.4 - W * 0.7;
      const pts = Array.from({ length: 21 }, (_, k) => {
        const t = k / 20, px = vx + (x - vx) * t, py = H * t;
        return `${px.toFixed(1)},${warp(px, py).toFixed(1)}`;
      });
      return `M${pts.join(" L")}`;
    });
    // rows across, closer together towards the horizon
    const h = Array.from({ length: 14 }, (_, j) => {
      const t = Math.pow((j + 1) / 14, 1.9), y = H * t;
      const pts = Array.from({ length: 41 }, (_, k) => { const x = (k / 40) * W; return `${x.toFixed(1)},${warp(x, y).toFixed(1)}`; });
      return `M${pts.join(" L")}`;
    });
    return { v, h };
  }, []);
  // the rows drift towards you, like moving over the grid
  useGSAP(() => {
    if (reduceMotion()) return;
    // moves a whole layer, which the browser can slide without redrawing it
    gsap.fromTo(".warp-rows", { yPercent: -7 }, { yPercent: 0, duration: 2.4, ease: "none", repeat: -1 });
  }, { scope: ref });
  return (
    <div className="warp" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 1600 500" preserveAspectRatio="none">{lines.v.map((d, i) => <path key={`v${i}`} d={d} />)}</svg>
      <svg className="warp-rows" viewBox="0 0 1600 500" preserveAspectRatio="none">{lines.h.map((d, i) => <path key={`h${i}`} className="h" d={d} />)}</svg>
    </div>
  );
};
