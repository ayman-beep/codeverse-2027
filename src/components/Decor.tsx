import { useMemo } from "react";

/** Nested low-poly rings in the logo's purples and blues, behind the hero and page titles. */
export const HeroArt = ({ cx = 1120, cy = 520 }: { cx?: number; cy?: number }) => {
  const rings = useMemo(() => {
    const sides = 8, count = 16;
    const shape = (r: number, rot: number) => Array.from({ length: sides }, (_, k) => {
      const t = (k / sides) * Math.PI * 2 + rot;
      return `${(cx + Math.cos(t) * r).toFixed(1)},${(cy + Math.sin(t) * r * 0.82).toFixed(1)}`;
    }).join(" ");
    return Array.from({ length: count }, (_, j) => {
      const i = count - j, r = i * 95;
      return { i, points: shape(r, i * 0.07), opacity: (0.35 + (count - i) / count * 0.6).toFixed(2) };
    });
  }, [cx, cy]);
  return (
    <svg className="hero-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ga" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#1e0840" /><stop offset=".55" stopColor="#5b1fd0" /><stop offset="1" stopColor="#b48cff" /></linearGradient>
        <linearGradient id="gb" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#12061F" /><stop offset=".6" stopColor="#3a1380" /><stop offset="1" stopColor="#7B2FF7" /></linearGradient>
      </defs>
      {rings.map((r) => <polygon key={r.i} points={r.points} fill={`url(#${r.i % 2 ? "ga" : "gb"})`} opacity={r.opacity} />)}
    </svg>
  );
};

/** A field of small stars, the same every visit for a given seed. */
export const Stars = ({ seed = 7 }: { seed?: number }) => {
  const stars = useMemo(() => {
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 70 }, () => {
      const z = rnd();
      return { left: `${rnd() * 100}%`, top: `${rnd() * 100}%`, opacity: 0.25 + z * 0.6, transform: `scale(${0.5 + z})` };
    });
  }, [seed]);
  return <div className="stars">{stars.map((st, i) => <i key={i} style={st} />)}</div>;
};

/** The padlock shown on sections that open after the event. */
export const Lock = () => (
  <svg className="lock" viewBox="0 0 64 64" aria-hidden="true">
    <rect x="12" y="28" width="40" height="30" rx="8" fill="#8da8e1" stroke="#120f3a" strokeWidth="4" />
    <path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#120f3a" strokeWidth="4" />
    <circle cx="32" cy="43" r="4" fill="#120f3a" />
  </svg>
);
