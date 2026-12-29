import type { ReactNode } from "react";
import { reduceMotion } from "../lib/gsap";

/** A link to a section further down the same page. */
export const Jump = ({ to, className, children }: { to: string; className?: string; children: ReactNode }) => (
  <a className={className} href={`#${to}`} onClick={(e) => {
    const el = document.getElementById(to);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
  }}>{children}</a>
);
