import cheer from "../assets/img/byte/byte-cheer.webp";
import hi from "../assets/img/byte/byte-hi.webp";
import idea from "../assets/img/byte/byte-idea.webp";
import laptop from "../assets/img/byte/byte-laptop.webp";
import laptop2 from "../assets/img/byte/byte-laptop-2.webp";
import phone from "../assets/img/byte/byte-phone.webp";
import point from "../assets/img/byte/byte-point.webp";
import wave from "../assets/img/byte/byte-wave.webp";
import wave2 from "../assets/img/byte/byte-wave-2.webp";

// Byte, the CodeVerse mascot, in the poses from CND's brand guide
const POSES = { cheer, hi, idea, laptop, laptop2, phone, point, wave, wave2 } as const;
export type Pose = keyof typeof POSES;

export const Byte = ({ pose, className = "" }: { pose: Pose; className?: string }) => (
  <img className={`byte ${className}`.trim()} src={POSES[pose]} alt="" aria-hidden="true" loading="lazy" draggable={false} />
);
