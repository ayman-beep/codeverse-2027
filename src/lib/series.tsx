import { createContext, useCallback, useContext, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import { useAudience } from "./audience";
import { reduceMotion } from "./gsap";

/** The three series shown in the series window. */
export type SeriesKey = "undergrad" | "preu" | "tour";
export type Comp = "hackathon" | "ctf";

export const SERIES: Record<SeriesKey, { name: string; title: string; blurb: string; short: string; aud: "school" | "uni" }> = {
  undergrad: { name: "CodeVerse Undergraduate", title: "codeverse_undergraduate.exe", blurb: "Internal Hackathon and CTF for UM undergraduates", short: "UM students only", aud: "uni" },
  preu: { name: "CodeVerse Pre-U", title: "codeverse_pre-u.exe", blurb: "Mini hackathon for Pre-U and high school students", short: "Mini hackathon", aud: "school" },
  tour: { name: "CodeVerse Workshop Tour", title: "codeverse_workshop_tour.exe", blurb: "Computer Science tour of high schools in 4 states", short: "Malaysia school tour", aud: "school" }
};
export const SERIES_KEYS = Object.keys(SERIES) as SeriesKey[];

type SeriesValue = {
  series: SeriesKey | null;
  comp: Comp;
  /** Opens a series in the window, and optionally scrolls to an element inside it. */
  open: (key: SeriesKey, comp?: Comp, at?: string) => void;
  setComp: (c: Comp) => void;
  /** Back to the three floating buttons. */
  reset: () => void;
};

const Ctx = createContext<SeriesValue | null>(null);

const scrollToId = (id: string) => {
  // after React has drawn the newly opened series
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  }));
};

export const SeriesProvider = ({ children }: { children: ReactNode }) => {
  const { setAud } = useAudience();
  const [series, setSeries] = useState<SeriesKey | null>(null);
  const [comp, setComp] = useState<Comp>("hackathon");
  const open = useCallback((key: SeriesKey, c?: Comp, at?: string) => {
    setSeries(key);
    if (c) setComp(c);
    setAud(SERIES[key].aud);
    scrollToId(at ?? "series");
  }, [setAud]);
  const reset = useCallback(() => setSeries(null), []);
  const value = useMemo(() => ({ series, comp, open, setComp, reset }), [series, comp, open, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useSeries = (): SeriesValue => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSeries must be used inside SeriesProvider");
  return v;
};

/**
 * A link inside the page. `to` is "#id" for a section, or "series:<key>[/<comp>][#id]"
 * to open a series in the series window.
 */
export const Go = ({ to, className, children, ...rest }: { to: string; className?: string; children: ReactNode } & Record<string, unknown>) => {
  const { open } = useSeries();
  const [target, anchor] = to.split("#");
  const href = to.startsWith("series:") ? "#series" : `#${anchor ?? ""}`;
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (to.startsWith("series:")) {
      const [key, comp] = target.slice(7).split("/") as [SeriesKey, Comp | undefined];
      open(key, comp, anchor);
    } else if (anchor) scrollToId(anchor);
  };
  return <a href={href} className={className} onClick={onClick} {...rest}>{children}</a>;
};
