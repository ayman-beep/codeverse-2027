import { useEffect, useRef, useState } from "react";
import { Byte, type Pose } from "./Byte";
/** Byte in 3D for page titles. Shows the flat drawing until WebGL starts, or if it can't. */
export const Byte3D = ({ pose, className = "" }: { pose: Pose; className?: string }) => {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let dead = false;
    import("../lib/byte3d")
      .then(({ startByte }) => {
        if (dead || !box.current) return;
        stop = startByte(box.current, pose, () => setReady(true));
      })
      .catch(() => {});
    return () => { dead = true; stop?.(); };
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
