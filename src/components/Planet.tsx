import { useEffect, useRef } from "react";
import planetPng from "../assets/img/codeverse-planet.webp";

/** The draggable 3D CodeVerse planet. Shows the still picture until WebGL starts. */
export const Planet = () => {
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLSpanElement>(null);

  // three.js loads on its own, after the hero's opening has played, so the
  // title animation and the planet don't fight for the first frames
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    const go = () => import("../lib/planet")
      .then(({ startPlanet }) => {
        if (!gone && box.current) stop = startPlanet(box.current, hint.current, () => window.dispatchEvent(new Event("cv-planet-ready")));
      })
      .catch((e) => { console.warn("Planet could not start, keeping the logo picture.", e); window.dispatchEvent(new Event("cv-planet-ready")); });
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const t = window.setTimeout(() => (idle ? idle(go, { timeout: 900 }) : go()), 650);
    return () => { gone = true; clearTimeout(t); stop?.(); };
  }, []);

  return (
    <>
      <div className="planet-box" id="planet" ref={box} tabIndex={0} aria-label="3D planet. Drag, or use the arrow keys, to rotate it.">
        <img className="planet-fallback" src={planetPng} alt="CodeVerse logo" />
      </div>
      <span className="planet-hint" ref={hint}>Drag the planet</span>
    </>
  );
};
