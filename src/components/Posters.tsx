import { useRef, type CSSProperties } from "react";
import { CV, type Activity } from "../data/content";
import { Go } from "../lib/series";
import { useAudience } from "../lib/audience";
import { isTbc, Tbc, Val } from "../lib/format";
import { gsap, reduceMotion, ScrollTrigger, useGSAP } from "../lib/gsap";

// a colour for each kind of event, from the logo's purples and blues
const HUE: Record<string, number> = { Workshop: 228, Hackathon: 268, CTF: 300 };

/** CND's poster, or a stand-in poster with the event's name until it arrives. */
const Poster = ({ a, big }: { a: Activity; big: boolean }) => (
  <div className="pc-poster" style={{ "--h": HUE[a.kind] ?? 250 } as CSSProperties}>
    {a.poster ? <img src={a.poster} alt={`${a.name} poster`} loading="lazy" /> : (
      <div className="pc-ph" aria-hidden="true">
        <svg className="pc-rings" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx="300" cy="150" rx={40 + i * 46} ry={18 + i * 21} />)}
        </svg>
        <span className="pc-ph-kind">{a.kind}</span>
        <span className={`pc-ph-name${big ? " big" : ""}`}>{a.name}</span>
        <span className="pc-ph-note">Poster from CND <Tbc /></span>
      </div>
    )}
    <span className="pc-badge">Coming up</span>
  </div>
);

const Card = ({ a, big, flip }: { a: Activity; big: boolean; flip: boolean }) => (
  <article className={`pc${big ? " pc-big" : ""}${flip ? " pc-flip" : ""}`}>
    <Go to={a.href} className="pc-link" aria-label={`${a.name} details`}><Poster a={a} big={big} /></Go>
    <div className="pc-body">
      <p className="pc-meta"><span>{a.kind}</span><span>{isTbc(a.date) ? <>Date <Tbc /></> : a.date}</span></p>
      <h3><Go to={a.href}>{a.name}</Go></h3>
      <p className="pc-tag">{a.tagline}</p>
      <dl>
        <dt>Time</dt><dd><Val v={a.time} /></dd>
        <dt>Venue</dt><dd>{a.venue}</dd>
      </dl>
      <div className="row">
        <Go className="btn" to={a.href}>Details</Go>
        <span className="btn light off">Tentative PDF <Tbc /></span>
      </div>
    </div>
  </article>
);

/** Every event for the chosen role as poster cards, rising in as they scroll in. */
export const Posters = () => {
  const { aud } = useAudience();
  const list = CV.activities.filter((a) => a.for === aud);
  const grid = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduceMotion()) return;
    const cards = gsap.utils.toArray<HTMLElement>(".pc", grid.current);
    gsap.set(cards, { autoAlpha: 0, y: 48 });
    ScrollTrigger.batch(cards, {
      start: "top 92%", once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 })
    });
  }, { scope: grid, dependencies: [aud], revertOnUpdate: true });
  return (
    <>
      <div className="section-head" style={{ marginTop: 72 }}><div><h3 className="no-split" style={{ textTransform: "uppercase" }}>Events</h3><p className="lead">{list.length} events for {CV.versions[aud].label}. Posters, times and venues come from CND and PNP.</p></div></div>
      <div className="pc-grid" ref={grid} key={aud}>
        {list.map((a, i) => <Card key={a.id} a={a} big={list.length <= 3 || i === 0} flip={list.length <= 3 && i % 2 === 1} />)}
      </div>
    </>
  );
};
