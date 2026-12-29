import { useMemo, useRef, type KeyboardEvent } from "react";
import { CV } from "../data/content";
import { MY } from "../data/malaysia";
import { gsap, reduceMotion, useGSAP } from "../lib/gsap";

type Pt = [number, number];

// smooth curve through points (Catmull-Rom turned into Bezier curves)
const curve = (pts: Pt[]): string => {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[k - 1] ?? pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

type Props = {
  /** Small version for the home page: no labels, draws as soon as it appears. */
  compact?: boolean;
  /** The stop that's selected (full map only). */
  active?: number;
  onPick?: (i: number) => void;
};

/** Map of Malaysia with the Workshop Tour drawn as a blue route from stop to stop. */
export const TourMap = ({ compact = false, active = 0, onPick }: Props) => {
  const svg = useRef<SVGSVGElement>(null);
  const stops = CV.workshops, road = CV.tourRoad;

  const geo = useMemo(() => {
    const P = (lon: number, lat: number) => MY.proj(lon, lat);
    const lit = new Set(stops.map((s) => s.state));
    // nearest point on the highway to a stop
    const near = (s: { lon: number; lat: number }): [number, number] => {
      let b = 0, bd = Infinity;
      road.forEach(([lo, la], k) => { const d = (lo - s.lon) ** 2 + (la - s.lat) ** 2; if (d < bd) { bd = d; b = k; } });
      return [b, bd];
    };
    // one leg per pair of stops: along the highway on the peninsula, a flight line otherwise
    const legs = stops.slice(1).map((b, k) => {
      const a = stops[k], [ia, da] = near(a), [ib, db] = near(b), onRoad = da < 0.25 && db < 0.25;
      const pts: Pt[] = [[a.lon, a.lat]];
      if (onRoad) { const step = ia <= ib ? 1 : -1; for (let q = ia + step; q !== ib; q += step) pts.push(road[q]); }
      pts.push([b.lon, b.lat]);
      return { d: curve(pts.map(([lo, la]) => P(lo, la))), flight: !onRoad };
    });
    const east = stops.some((s) => s.lon > 108.5);
    // zoom to the route, like a maps app framing a journey (whole country if a stop is in Sabah or Sarawak)
    let vb = `0 0 ${MY.w} ${MY.h}`;
    if (!east && stops.length) {
      const xy = stops.map((s) => P(s.lon, s.lat)), xs = xy.map((q) => q[0]), ys = xy.map((q) => q[1]);
      const px = compact ? 70 : 150, py = compact ? 70 : 120;
      const x0 = Math.max(0, Math.min(...xs) - px), x1 = Math.max(...xs) + (compact ? 90 : 190);
      const y0 = Math.max(0, Math.min(...ys) - py), y1 = Math.max(...ys) + (compact ? 70 : 110);
      vb = `${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}`;
    }
    const pins = stops.map((s) => P(s.lon, s.lat).map((n) => +n.toFixed(1)) as Pt);
    const isLit = (name: string) => lit.has(name) || lit.has(name.replace("Penang", "Pulau Pinang"));
    return { legs, east, vb, pins, isLit, full: legs.map((l) => l.d).join(" ") };
  }, [compact, stops, road]);

  // draw the route leg by leg, then drop in the pins and start the traveller
  useGSAP(() => {
    const el = svg.current;
    if (!el) return;
    const paths = el.querySelectorAll(".leg:not(.flight) path");
    const pins = el.querySelectorAll(".pin");
    const traveller = el.querySelector(".traveller");
    if (reduceMotion()) { gsap.set(traveller, { autoAlpha: 0 }); return; }
    gsap.set(paths, { strokeDashoffset: 1 });
    gsap.set(pins, { scale: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });
    const tl = gsap.timeline({ paused: true });
    el.querySelectorAll(".leg").forEach((leg, k) => {
      const p = leg.querySelectorAll("path");
      if (!leg.classList.contains("flight")) tl.to(p, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, k * 0.75);
      tl.to(pins[k], { scale: 1, duration: 0.45, ease: "back.out(2.4)" }, k * 0.75);
    });
    tl.to(pins[pins.length - 1], { scale: 1, duration: 0.45, ease: "back.out(2.4)" }, ">-0.2");
    tl.to(traveller, { autoAlpha: 1, duration: 0.4 });
    if (compact) tl.play();
    else gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true, onEnter: () => { tl.play(); } } });
  }, { scope: svg, dependencies: [geo] });

  return (
    <svg ref={svg} className={`my-map journey${geo.east ? "" : " zoomed"}${compact ? " compact" : ""}`} viewBox={geo.vb} role="img" aria-label="Map of Malaysia showing the Workshop Tour route from stop to stop">
      <g className="states">
        {MY.states.map((st) => (
          <path key={st.name} className={`st${geo.isLit(st.name) ? " lit" : ""}`} d={st.d}><title>{st.name}</title></path>
        ))}
      </g>
      {geo.legs.map((l, k) => (
        <g key={k} className={`leg${l.flight ? " flight" : ""}${!compact && active > 0 && k + 1 > active ? " dim" : ""}`}>
          <path className="casing" d={l.d} pathLength={1} />
          <path className="line" d={l.d} pathLength={1} />
        </g>
      ))}
      <circle className="traveller" r={7}>
        <animateMotion dur={`${(geo.legs.length * 1.6).toFixed(1)}s`} repeatCount="indefinite" path={geo.full} />
      </circle>
      {stops.map((s, i) => {
        const [x, y] = geo.pins[i];
        const end = i === 0 ? " start" : i === stops.length - 1 ? " end" : "";
        const pick = () => onPick?.(i);
        return (
          <g key={s.slug} className={`pin${end}${!compact && i === active ? " on" : ""}`}
            {...(compact ? {} : { tabIndex: 0, role: "button", "aria-label": `Stop ${i + 1}, ${s.state}`, onClick: pick,
              onKeyDown: (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } } })}>
            <circle className="pulse" cx={x} cy={y} r={14} />
            <circle className="dot" cx={x} cy={y} r={10} />
            <text className="num" x={x} y={y + 4.5}>{i + 1}</text>
            {!compact && (
              <text x={x + 20} y={y - 10}><tspan className="n">Stop {i + 1}</tspan><tspan x={x + 20} dy={20}>{s.state}</tspan></text>
            )}
          </g>
        );
      })}
      {geo.east && (
        <>
          <text className="region" x={220} y={MY.h - 10}>Peninsular Malaysia</text>
          <text className="region" x={1050} y={MY.h - 10}>Sabah and Sarawak</text>
        </>
      )}
    </svg>
  );
};
