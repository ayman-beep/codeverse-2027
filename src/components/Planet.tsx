import { useEffect, useRef } from "react";
import planetPng from "../assets/img/codeverse-planet.png";

/** The draggable 3D CodeVerse planet. Shows the still picture until WebGL starts. */
export const Planet = () => {
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLSpanElement>(null);

  // three.js loads on its own, after the page, so the text shows straight away
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import("../lib/planet")
      .then(({ startPlanet }) => { if (!gone && box.current) stop = startPlanet(box.current, hint.current); })
      .catch((e) => console.warn("Planet could not start, keeping the logo picture.", e));
    return () => { gone = true; stop?.(); };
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
