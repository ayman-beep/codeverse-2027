import { useEffect, useRef, useState } from "react";
import { Byte, type Pose } from "./Byte";
/** Byte in 3D for page titles. Shows the flat drawing until WebGL starts, or if it can't. */
export const Byte3D = ({ pose, className = "", afterPlanet = false }: { pose: Pose; className?: string; afterPlanet?: boolean }) => {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let dead = false, started = false;
    const go = () => {
      if (started || dead) return;
      started = true;
      import("../lib/byte3d")
        .then(({ startByte }) => {
          if (dead || !box.current) return;
          stop = startByte(box.current, pose, () => setReady(true));
        })
        .catch(() => {});
    };
    // in the hero, wait for the planet so the two don't start on the same frames
    const t = afterPlanet ? window.setTimeout(go, 5000) : undefined;
    if (afterPlanet) window.addEventListener("cv-planet-ready", () => setTimeout(go, 250), { once: true });
    else go();
    return () => { dead = true; clearTimeout(t); stop?.(); };
  }, [pose]);
  return (
    <div
      ref={box}
      className={`byte3d ${ready ? "is-ready" : ""} ${className}`.trim()}
      tabIndex={0}
      role="img"
      aria-label="Byte, the CodeVerse mascot. Drag to turn Byte, or press Enter to make Byte jump."
    >
      <Byte pose={pose} className="byte3d-fallback" />
    </div>
  );
};
