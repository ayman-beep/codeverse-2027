import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { CV, type EventDate } from "../data/content";
import { fmtDate, isTbc, Tbc } from "../lib/format";
import { gsap, reduceMotion, ScrollTrigger, useGSAP } from "../lib/gsap";
import { Go } from "../lib/series";

const parts = (target: number) => {
  let d = Math.max(0, target - Date.now());
  return [86400000, 3600000, 60000, 1000].map((ms) => { const n = Math.floor(d / ms); d -= n * ms; return n; });
};
const useTick = (target: number) => {
  const [p, setP] = useState(() => parts(target));
  useEffect(() => { setP(parts(target)); const id = setInterval(() => setP(parts(target)), 1000); return () => clearInterval(id); }, [target]);
  return p;
};
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- section 1: a countdown for each series, swiped or stepped ---------- */

const COUNTDOWNS: { name: string; tab: string; d: EventDate; note: string }[] = [
  { name: "CodeVerse 2027 day 1", tab: "Day 1", d: CV.dates.kickoff, note: "The opening and the first Workshop Tour stop" },
  { name: "CodeVerse Undergraduate", tab: "Undergrad", d: CV.dates.ctfDay, note: "Internal CTF, then the hackathon on 26 to 27 Mar" },
  { name: "CodeVerse Pre-U", tab: "Pre-U", d: CV.dates.preuDay, note: "The Pre-U mini hackathon" },
  { name: "CodeVerse Workshop Tour", tab: "Tour", d: CV.dates.kickoff, note: "Station 1, Selangor" }
];

/* One split-flap tile: when the digit changes, the top half folds down over the old one. */
const FlipDigit = ({ v }: { v: string }) => {
  const prev = useRef(v);
  const [state, setState] = useState({ cur: v, old: v, n: 0 });
  useEffect(() => {
    if (v === prev.current) return;
    setState((s) => ({ cur: v, old: prev.current, n: s.n + 1 }));
    prev.current = v;
  }, [v]);
  const { cur, old, n } = state;
  const flipping = n > 0 && cur !== old;
  return (
    <span className="fd" aria-hidden="true">
      <span className="fd-half fd-top"><span>{cur}</span></span>
      <span className="fd-half fd-bot"><span>{flipping ? old : cur}</span></span>
      {flipping && <span key={`t${n}`} className="fd-half fd-top fd-flap-top"><span>{old}</span></span>}
      {flipping && <span key={`b${n}`} className="fd-half fd-bot fd-flap-bot" onAnimationEnd={() => setState((s) => ({ ...s, old: s.cur }))}><span>{cur}</span></span>}
    </span>
  );
};

const FlipUnit = ({ n, label }: { n: number; label: string }) => {
  const txt = pad(n);
  return (
    <div className="fu">
      <span className="fu-tiles" role="img" aria-label={`${n} ${label.toLowerCase()}`}>{txt.split("").map((c, i) => <FlipDigit key={txt.length - i} v={c} />)}</span>
      <span className="fu-label">{label}</span>
    </div>
  );
};

export const CountdownCarousel = () => {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const x0 = useRef(0);
  const c = COUNTDOWNS[i];
  const p = useTick(new Date(c.d.at).getTime());
  const go = (k: number) => setI((n) => (n + k + COUNTDOWNS.length) % COUNTDOWNS.length);
  // the digits slide in from the side they came from
  const dir = useRef(1);
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".cc-body", { autoAlpha: 0, x: 24 * dir.current }, { autoAlpha: 1, x: 0, duration: 0.35, ease: "power2.out" });
  }, { scope: box, dependencies: [i] });
  const step = (k: number) => { dir.current = k; go(k); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1); };
  return (
    <div className="cc" ref={box} tabIndex={0} onKeyDown={onKey} aria-roledescription="carousel" aria-label="Countdowns to each series"
      onTouchStart={(e: TouchEvent) => { x0.current = e.changedTouches[0].screenX; }}
      onTouchEnd={(e: TouchEvent) => { const dx = e.changedTouches[0].screenX - x0.current; if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1); }}>
      <div className="cc-head">
        <div className="cc-body">
          <p className="count-label">{c.name}</p>
          <p className="cc-note">{fmtDate(c.d.at)}{c.d.tentative && <> <Tbc>tentative</Tbc></>}. {c.note}</p>
        </div>
        <div className="cc-arrows">
          <button type="button" aria-label="Previous countdown" onClick={() => step(-1)}>&lt;</button>
          <button type="button" aria-label="Next countdown" onClick={() => step(1)}>&gt;</button>
        </div>
      </div>
      <div className="flipclock" aria-live="off">
        {["Days", "Hours", "Mins", "Secs"].map((l, k) => <FlipUnit key={l} n={p[k]} label={l} />)}
      </div>
      <div className="cc-tabs" role="tablist" aria-label="Pick a countdown">
        {COUNTDOWNS.map((x, k) => <button key={x.name} type="button" role="tab" aria-selected={k === i} aria-label={x.name} className={k === i ? "on" : undefined} onClick={() => { dir.current = k > i ? 1 : -1; setI(k); }}>{x.tab}</button>)}
      </div>
    </div>
  );
};

/* ---------- section 3: live group count and countdown above each form ---------- */

/** Flip tiles for the number of groups registered. Shows 000 until the form has a database. */
const FlipCount = ({ n }: { n: number | null }) => {
  const ref = useRef<HTMLDivElement>(null);
  const digits = pad(n ?? 0).padStart(3, "0").split("");
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.from(".flip", { rotateX: -90, transformOrigin: "50% 50% -10px", duration: 0.6, ease: "back.out(1.6)", stagger: 0.12, scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } });
  }, { scope: ref });
  return <div className="flips" ref={ref} aria-label={`${n ?? 0} groups registered`}>{digits.map((d, k) => <span className="flip" key={k}>{d}</span>)}</div>;
};

export const RegMeta = ({ d, what }: { d: EventDate; what: string }) => {
  const p = useTick(new Date(d.at).getTime());
  return (
    <div className="reg-meta">
      <div className="reg-box">
        <div><span className="note">Groups registered</span><p className="reg-sub">Live count once the form is connected <Tbc /></p></div>
        <FlipCount n={null} />
      </div>
      <div className="reg-box">
        <div><span className="note">{what} starts in</span><p className="reg-sub">{fmtDate(d.at)}{d.tentative && <> <Tbc>tentative</Tbc></>}</p></div>
        <b className="reg-count">{p[0]}d : {pad(p[1])}h : {pad(p[2])}m : {pad(p[3])}s</b>
      </div>
    </div>
  );
};

/* ---------- section 4: every event in date order, starting at today ---------- */

const day = (s: string) => new Date(`${s}T00:00:00+08:00`).getTime();
const status = (start: string, end: string | undefined, now: number): { text: string; tone: "done" | "now" | "next" | "later" } => {
  const a = day(start), b = day(end ?? start) + 86400000;
  if (now >= b) return { text: "Done", tone: "done" };
  if (now >= a) return { text: "Happening now", tone: "now" };
  const n = Math.ceil((a - now) / 86400000);
  return { text: n === 1 ? "Tomorrow" : `In ${n} days`, tone: "later" };
};

export const FullTimeline = () => {
  const track = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const now = Date.now();
  const list = CV.events;
  // the first event that hasn't finished is where the timeline starts
  let at = list.findIndex((e) => now < day(e.end ?? e.start) + 86400000);
  if (at < 0) at = list.length - 1;
  const t0 = day(list[0].start), t1 = day(list[list.length - 1].end ?? list[list.length - 1].start) + 86400000;
  const progress = Math.max(0, Math.min(1, (now - t0) / (t1 - t0)));
  const [edge, setEdge] = useState({ start: true, end: false });

  const sync = () => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  };
  // open the timeline at today's place, without animating
  useLayoutEffect(() => {
    const t = track.current, card = t?.children[at] as HTMLElement | undefined;
    if (t && card) t.scrollLeft = Math.max(0, card.offsetLeft - t.offsetLeft - 8);
    sync();
  }, [at]); // eslint-disable-line react-hooks/exhaustive-deps

  // scrolling the page moves the cards sideways a little, and they rise in once
  useGSAP(() => {
    if (reduceMotion()) return;
    const cards = gsap.utils.toArray<HTMLElement>(".ev-card", track.current);
    // the cards wipe in from the bottom inside their own box, so nothing slides past the edges
    gsap.fromTo(cards, { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 0 }, { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.07, clearProps: "clipPath", scrollTrigger: { trigger: wrap.current, start: "top 82%", once: true } });
    // the progress line fills up to today as the page scrolls through the section
    gsap.fromTo(".ev-fill", { scaleX: 0 }, { scaleX: progress || 0.002, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 90%", end: "center 55%", scrub: 0.6 } });
  }, { scope: wrap });

  const by = (dx: number) => track.current?.scrollBy({ left: dx, behavior: reduceMotion() ? "auto" : "smooth" });
  // dragging with a mouse scrolls it sideways too
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let down = false, x = 0, left = 0, moved = false;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; x = e.clientX; left = t.scrollLeft; };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x; if (Math.abs(dx) > 4) { moved = true; t.classList.add("dragging"); } t.scrollLeft = left - dx; };
    const pu = () => { down = false; t.classList.remove("dragging"); };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    t.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); t.addEventListener("click", click, true);
    return () => { t.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); t.removeEventListener("click", click, true); };
  }, []);

  return (
    <div className="ev-wrap" ref={wrap}>
      <div className="ev-top">
        <p className="note">{now < t0 ? `CodeVerse starts in ${Math.ceil((t0 - now) / 86400000)} days` : now >= t1 ? "CodeVerse 2027 has finished" : "CodeVerse is on now"}. All dates are tentative.</p>
        <div className="ev-arrows">
          <button type="button" onClick={() => by(-320)} disabled={edge.start}>Earlier</button>
          <button type="button" onClick={() => by(320)} disabled={edge.end}>Later</button>
        </div>
      </div>
      <div className="ev-line" aria-hidden="true"><span className="ev-fill" style={{ transform: `scaleX(${progress})` }}></span></div>
      <div className="ev-track" ref={track} onScroll={sync} tabIndex={0} aria-label="Every CodeVerse event in date order">
        {list.map((e, k) => {
          const st = status(e.start, e.end, now);
          const tone = k === at && st.tone === "later" ? "next" : st.tone;
          return (
            <Go key={e.name} to={e.href} className={`ev-card ${tone}`}>
              <span className="ev-date">{e.label}</span>
              <span className={`ev-state ${tone}`}>{tone === "next" ? `Next, ${st.text.toLowerCase()}` : st.text}</span>
              <b>{e.name}</b>
              <span className="ev-detail">{e.detail}</span>
            </Go>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- section 5: the deck until applications close, then the logos ---------- */

export const sponsorOpen = () => {
  const c = CV.dates.sponsorClose;
  return !c || Date.now() < new Date(c.at).getTime();
};

/* ---------- section 6: four key roles, with the full committee folded away ---------- */

export const CommitteeBoard = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // the page below moves when the board opens or closes
    const t = setTimeout(() => ScrollTrigger.refresh(), 420);
    return () => clearTimeout(t);
  }, [open]);
  useGSAP(() => {
    if (!open || reduceMotion() || !panel.current) return;
    gsap.fromTo(panel.current, { height: 0, autoAlpha: 0 }, { height: "auto", autoAlpha: 1, duration: 0.45, ease: "power2.out" });
  }, { dependencies: [open] });
  return (
    <div className="cboard">
      <div className="grid leads">
        {CV.leads.map((p) => (
          <div className="sticker person" key={p.role}><div className="avatar"></div><h3>{isTbc(p.name) ? "Name to come" : p.name}</h3><p className="note" style={{ margin: 0 }}>{p.role}</p></div>
        ))}
      </div>
      <button type="button" className="btn light cboard-toggle" aria-expanded={open} aria-controls="committee-full" onClick={() => setOpen((o) => !o)}>
        {open ? "Hide the full committee" : `Show the full committee, ${CV.committee.length} departments`}
      </button>
      {open && <div className="cboard-panel" id="committee-full" ref={panel}>{children}</div>}
    </div>
  );
};
