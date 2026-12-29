import { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/Shared";
import { CV, type Activity } from "../data/content";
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
    <Link to={a.href} className="pc-link" aria-label={`${a.name} details`}><Poster a={a} big={big} /></Link>
    <div className="pc-body">
      <p className="pc-meta"><span>{a.kind}</span><span>{isTbc(a.date) ? <>Date <Tbc /></> : a.date}</span></p>
      <h3><Link to={a.href}>{a.name}</Link></h3>
      <p className="pc-tag">{a.tagline}</p>
      <dl>
        <dt>Time</dt><dd><Val v={a.time} /></dd>
        <dt>Venue</dt><dd>{a.venue}</dd>
      </dl>
      <div className="row">
        <Link className="btn" to={a.href}>Details</Link>
        <span className="btn light off">Tentative PDF <Tbc /></span>
      </div>
    </div>
  </article>
);

export const Schedule = () => {
  const { aud } = useAudience();
  const list = CV.activities.filter((a) => a.for === aud);
  const grid = useRef<HTMLDivElement>(null);
  // cards rise in one after another as they come into view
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
      <PageHero seed={41} byte="point">
        <span className="chip sky">20 Feb to 27 Mar 2027 <Tbc>tentative</Tbc></span>
        <h1 style={{ marginTop: 18 }}>Schedule</h1>
        <p className="lead">Every CodeVerse event for you, in order. The switch at the top shows the events for School / Pre-U or Undergrad.</p>
      </PageHero>
      <section className="band alt">
        <div className="wrap">
          <div className="section-head"><div><h2>Events</h2><p className="lead">{list.length} events for {CV.versions[aud].label}. Posters, times and venues come from CND and PNP.</p></div></div>
          <div className="pc-grid" ref={grid} key={aud}>
            {/* with a few events, each gets a wide row, alternating sides; with more, the rest sit two to a row */}
            {list.map((a, i) => <Card key={a.id} a={a} big={list.length <= 3 || i === 0} flip={list.length <= 3 && i % 2 === 1} />)}
          </div>
        </div>
      </section>
    </>
  );
};
