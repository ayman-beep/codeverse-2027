import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Byte } from "../components/Byte";
import { Byte3D } from "../components/Byte3D";
import { Posters } from "../components/Posters";
import { CommitteeBoard, CountdownCarousel, FullTimeline, sponsorOpen } from "../components/Sections";
import logoCi from "../assets/img/codeverse-logo-ci.webp";
import pekomLogo from "../assets/img/pekom-logo.webp";
import { RoleSurvey, SeriesWindow } from "../components/SeriesWindow";
import { Ticks } from "../components/Shared";
import { HeroArt } from "../components/Decor";
import { Jump } from "../components/Jump";
import { Planet } from "../components/Planet";
import { TourMap } from "../components/TourMap";
import { WarpGrid } from "../components/WarpGrid";
import { CV, type Sponsor } from "../data/content";
import { useAudience } from "../lib/audience";
import { isTbc, Tbc, Val } from "../lib/format";
import { gsap, reduceMotion, ScrollTrigger, useGSAP } from "../lib/gsap";
import { Go } from "../lib/series";

// line drawings for the event list, one per row id
const ART: Record<string, string> = {
  workshop: "M40 70h120v80H40zM20 160h160M88 98l-14 12 14 12M112 98l14 12-14 12",
  "school-hackathon": "M100 60a40 40 0 1 0 .1 0zM30 118c40-24 100-24 140 0M84 100l12 12 22-24",
  "uni-hackathon": "M100 30c24 18 32 50 24 88H76c-8-38 0-70 24-88zM76 118l-18 22 24-6M124 118l18 22-24-6M90 140l10 20 10-20",
  ctf: "M40 170c30-36 90-36 120 0M100 150V40M100 42h56l-12 18 12 18h-56",
  bring: "M50 70h100l-10 100H60zM75 70c0-30 50-30 50 0M80 110l15 15 25-30",
  schedule: "M40 50h120v110H40zM40 80h120M70 35v30M130 35v30M65 105h20M95 105h20M125 105h20M65 130h20M95 130h20",
  faq: "M100 30a60 60 0 1 1-.1 0zM80 80c0-25 40-25 40 0 0 15-20 15-20 35M100 140v5",
  reveal: "M60 100h80v60H60zM75 100V75a25 25 0 0 1 50 0M100 125v15",
  submit: "M60 40h60l30 30v90H60zM120 40v30h30M100 140V90M80 110l20-20 20 20"
};

/** The index of the item whose middle is nearest the middle of the screen. */
const nearestToMiddle = (els: Element[], at = 0.5): number => {
  let best = 0, bd = Infinity;
  els.forEach((el, i) => { const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - innerHeight * at); if (d < bd) { bd = d; best = i; } });
  return best;
};

/* ---------- hero ---------- */
const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  // one opening sequence: the planet swings in while the text settles
  const { aud } = useAudience();
  useGSAP(() => {
    if (reduceMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".planet-box", { autoAlpha: 0, scale: 0.82, rotate: -8, duration: 1.4 }, 0)
      .from(".wm-spread span", { autoAlpha: 0, y: 14, stagger: 0.08, duration: 0.6 }, 0.5)
      .from(".hero-side > *", { autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7 }, 0.6)
      .from(".hero-foot", { autoAlpha: 0, y: 24, duration: 0.7 }, 0.8);
  }, { scope: ref });

  // the terminal line types itself, then the wordmark glitches now and then
  useGSAP(() => {
    const cmd = ref.current?.querySelector<HTMLElement>(`[data-for="${aud}"] .cmd`);
    if (cmd && !reduceMotion()) gsap.fromTo(cmd, { text: "" }, { text: "&& launch --feb-2027", duration: 1.4, ease: "none", delay: 1.2 });
    else if (cmd) cmd.textContent = "&& launch --feb-2027";
    if (reduceMotion()) return;
    const wm = ref.current?.querySelector<HTMLElement>(`[data-for="${aud}"] .wordmark`);
    if (!wm) return;
    const layers = wm.querySelectorAll<HTMLElement>(".wm-g");
    const burst = () => {
      const tl = gsap.timeline();
      for (let k = 0; k < 5; k++) {
        layers.forEach((l, j) => {
          const top = gsap.utils.random(0, 80, 1), h = gsap.utils.random(6, 22, 1);
          tl.set(l, { autoAlpha: 0.9, x: (j ? -1 : 1) * gsap.utils.random(4, 14, 1), clipPath: `inset(${top}% 0 ${Math.max(0, 100 - top - h)}% 0)` }, k * 0.06);
        });
        tl.set(wm, { x: gsap.utils.random(-3, 3, 1), skewX: gsap.utils.random(-4, 4, 1) }, k * 0.06);
      }
      tl.set(layers, { autoAlpha: 0, x: 0 }, 0.32).set(wm, { x: 0, skewX: 0 }, 0.32);
    };
    let next: gsap.core.Tween | undefined;
    const schedule = (wait: number) => { next = gsap.delayedCall(wait, () => { burst(); schedule(gsap.utils.random(3, 6)); }); };
    schedule(2.2);
    wm.addEventListener("pointerenter", burst);
    return () => { next?.kill(); wm.removeEventListener("pointerenter", burst); };
  }, { scope: ref, dependencies: [aud] });
  return (
    <section className="hero" id="home" ref={ref}>
      <Planet />
      <Byte3D pose="wave" className="hero-byte" afterPlanet />
      <div className="wrap hero-copy">
        {(["school", "uni"] as const).map((a) => (
          <div key={a} data-for={a} style={{ display: "contents" }}>
            <h1 className="wordmark" data-reveal="" aria-label={`CodeVerse ${a === "school" ? "Pre-U" : "Uni"} 2027`}>
              <span>Code</span><span>Verse</span>
              <span className="wm-g m no-split" aria-hidden="true"><span>Code</span><span>Verse</span></span>
              <span className="wm-g t no-split" aria-hidden="true"><span>Code</span><span>Verse</span></span>
            </h1>
            <div className="wm-spread" aria-hidden="true">{(a === "school" ? ["School", "Pre-U", "2027"] : ["Undergrad", "FSKTM", "2027"]).map((w) => <span key={w}>{w}</span>)}</div>
            <p className="term" aria-hidden="true">&gt; <b>codeverse</b> --join {a === "school" ? "pre-u" : "undergrad"} <span className="cmd"></span><span className="cur"></span></p>
          </div>
        ))}
        <div className="hero-side">
          <div className="hero-logos"><img className="hero-logo" src={logoCi} alt="CodeVerse 2027 logo" /><span aria-hidden="true">×</span><img className="hero-pekom" src={pekomLogo} alt="PEKOM, the Computer Club of Universiti Malaya" /></div>
          <p className="hosted">Hosted by PEKOM, the Computer Club of Universiti Malaya</p>
          <p data-for="school">A Workshop Tour that comes to your school, then a hackathon made for school and Pre-U students.</p>
          <p data-for="uni">An undergrad hackathon and an internal CTF at FSKTM, plus the Workshop Tour our committee runs in schools.</p>
          <div className="row"><Jump className="btn" to="survey">Register</Jump><Jump className="btn light" to="series">The series</Jump></div>
        </div>
        <div className="hero-foot">
          <CountdownCarousel />
          <div className="place" data-for="school">On tour</div><div className="place" data-for="uni">FSKTM UM</div>
        </div>
      </div>
    </section>
  );
};

/* ---------- photo strip: each photo pops in on its own, then drifts right ---------- */
const STRIP = [
  { label: "Event photo", speed: -0.06, drift: 110 },
  { label: "Workshop photo", speed: 0.04, drift: 50 },
  { label: "Hackathon photo", speed: -0.1, drift: 140 },
  { label: "CTF photo", speed: 0.02, drift: 70 },
  { label: "Team photo", speed: -0.04, drift: 125 }
];
const Strip = () => {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const strip = ref.current;
    if (!strip || reduceMotion()) return;
    const tiles = gsap.utils.toArray<HTMLElement>(".ph-box", strip);
    gsap.set(tiles, { autoAlpha: 0, xPercent: -30, scale: 0.78, clipPath: "inset(0% 100% 0% 0%)" });
    const shown = tiles.map(() => false);
    const toX = tiles.map((t) => gsap.quickTo(t, "x", { duration: 0.8, ease: "power3.out" }));
    const toY = tiles.map((t) => gsap.quickTo(t, "y", { duration: 0.8, ease: "power3.out" }));
    ScrollTrigger.create({
      trigger: strip, start: "top bottom", end: "bottom top",
      onUpdate: (self) => {
        const p = self.progress, r = strip.getBoundingClientRect(), scale = Math.min(1, innerWidth / 1200);
        tiles.forEach((t, i) => {
          const on = p > 0.12 + i * 0.07;
          if (on !== shown[i]) {
            shown[i] = on;
            gsap.to(t, on
              ? { autoAlpha: 1, xPercent: 0, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "back.out(1.6)", overwrite: "auto" }
              : { autoAlpha: 0, xPercent: -30, scale: 0.78, clipPath: "inset(0% 100% 0% 0%)", duration: 0.3, ease: "power2.in", overwrite: "auto" });
          }
          toX[i]((p - 0.45) * STRIP[i].drift * 2 * scale);
          toY[i]((r.top - innerHeight / 2) * STRIP[i].speed);
        });
      }
    });
  }, { scope: ref });
  return (
    <div className="strip" ref={ref} aria-hidden="true">
      {STRIP.map((s) => <div key={s.label} className="ph-box">{s.label}</div>)}
    </div>
  );
};

/* ---------- events: the row in the middle of the screen lights up ---------- */
const Events = () => {
  const { aud } = useAudience();
  const v = CV.versions[aud];
  const [cur, setCur] = useState(0);
  const hoverAt = useRef(0);
  const sec = useRef<HTMLElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  useEffect(() => setCur(0), [aud]);

  // pick the row nearest the middle of the screen while scrolling
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: sec.current, start: "top bottom", end: "bottom top",
      onUpdate: () => {
        if (Date.now() - hoverAt.current < 1200) return;
        setCur(nearestToMiddle(gsap.utils.toArray(".ev-list a", sec.current)));
      }
    });
  }, { scope: sec });

  // the description slides to sit beside the lit row, and the picture swaps in
  useGSAP(() => {
    const link = sec.current?.querySelector(`.ev-list a[data-i="${cur}"]`);
    const list = sec.current?.querySelector(".ev-list");
    if (meta.current && link && list && innerWidth > 960) {
      const L = list.getBoundingClientRect(), r = link.getBoundingClientRect();
      gsap.to(meta.current, { y: r.top - L.top + r.height / 2 - L.height / 2, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    } else if (meta.current) gsap.set(meta.current, { y: 0 });
    if (!reduceMotion() && art.current?.firstElementChild) {
      gsap.fromTo(art.current.firstElementChild, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power3.out" });
      gsap.fromTo(meta.current, { autoAlpha: 0.2 }, { autoAlpha: 1, duration: 0.4 });
    }
  }, { scope: sec, dependencies: [cur, aud] });

  const e = v.list[cur] ?? v.list[0];
  const pick = (i: number) => { hoverAt.current = Date.now(); setCur(i); };
  return (
    <section className="band" id="events" ref={sec}>
      <div className="wrap">
        <div className="section-head"><h2 data-reveal="">Your CodeVerse</h2></div>
        <div className="ev-intro" data-for="school"><p className="lead">A tour, a hackathon and everything you need for both.</p><p>Hover or scroll through the list.</p></div>
        <div className="ev-intro" data-for="uni"><p className="lead">A hackathon, a CTF and everything around them.</p><p>Hover or scroll through the list.</p></div>
        <div className="events">
          <div className="ev-meta" ref={meta} aria-live="polite">
            <span className="note">{v.label}</span><p>{e.blurb}</p><Go className="btn light" to={e.href}>Details</Go>
          </div>
          <ul className="ev-list">
            {v.list.map((x, i) => (
              <li key={`${aud}-${x.id}`}>
                <Go to={x.href} data-i={i} className={i === cur ? "on" : undefined} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>{x.name}</Go>
              </li>
            ))}
          </ul>
          <div className={`ev-art${e.id === "workshop" ? " has-map" : ""}`} ref={art}>
            {e.id === "workshop" ? (
              <Go key="map" className="ev-map" to="series:tour#map" aria-label="See the Workshop Tour route"><TourMap compact /><span className="ev-map-cta">See the tour route</span></Go>
            ) : (
              <svg key={e.id} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ART[e.id] ?? ""} /></svg>
            )}
          </div>
        </div>
        <div className="row" style={{ justifyContent: "center", marginTop: 48 }}><Jump className="btn light" to="schedule">See the full schedule</Jump></div>
      </div>
    </section>
  );
};

/* ---------- scrolling words that speed up when you scroll ---------- */
const Marquees = () => {
  const { aud } = useAudience();
  const words = CV.versions[aud].words;
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduceMotion()) return;
    const tracks = gsap.utils.toArray<HTMLElement>(".marquee-track", ref.current);
    const loops = tracks.map((t, k) => (k % 2
      ? gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 55, ease: "none", repeat: -1 })
      : gsap.fromTo(t, { xPercent: 0 }, { xPercent: -50, duration: 45, ease: "none", repeat: -1 })));
    ScrollTrigger.create({
      trigger: ref.current, start: "top bottom", end: "bottom top",
      onUpdate: (self) => {
        const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 300);
        loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => { gsap.to(l, { timeScale: 1, duration: 1.2, ease: "power2.out" }); } }));
      }
    });
  }, { scope: ref, dependencies: [aud], revertOnUpdate: true });
  return (
    <div ref={ref}>
      {[0, 1, 2].map((k) => {
        const line = words[k % words.length];
        return (
          <div key={`${aud}-${k}`} className={`marquee${k === 1 ? " rev" : ""}`}>
            <div className="marquee-track">
              {[0, 1, 2, 3].flatMap((c) => line.map((w) => <span key={`${c}-${w}`}>{w}<i>/</i></span>))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- team: names light up as you scroll, photo follows ---------- */
const Team = () => {
  const team = CV.committee;
  const [cur, setCur] = useState(0);
  const sec = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: sec.current, start: "top bottom", end: "bottom top",
      onUpdate: () => setCur(nearestToMiddle(gsap.utils.toArray(".team-names button", sec.current)))
    });
  }, { scope: sec });
  useGSAP(() => {
    const row = sec.current?.querySelector(`.team-names button[data-i="${cur}"]`);
    const list = sec.current?.querySelector(".team-names");
    const ph = photo.current;
    if (!ph || !row || !list) return;
    if (innerWidth > 860) {
      const L = list.getBoundingClientRect(), r = row.getBoundingClientRect();
      const y = r.top - L.top + r.height / 2 - ph.offsetHeight / 2;
      gsap.to(ph, { y: Math.max(0, Math.min(L.height - ph.offsetHeight, y)), duration: 0.55, ease: "power3.out", overwrite: "auto" });
    } else gsap.set(ph, { y: 0 });
    const shot = ph.querySelector(".team-shot");
    if (shot && !reduceMotion()) {
      gsap.fromTo(shot, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.out" });
      const img = shot.querySelector("img, .team-ph");
      if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 0.9, ease: "power3.out" });
    }
  }, { scope: sec, dependencies: [cur] });
  const c = team[cur];
  return (
    <div className="team-list" id="team-list" ref={sec}>
      <div className="team-role" aria-live="polite"><span className="note">Department {cur + 1} of {team.length}</span><p>{c.people.length} members, names <Tbc /></p></div>
      <ol className="team-names">
        {team.map((t, i) => (
          <li key={t.dept}>
            <button type="button" className={i === cur ? "on" : undefined} data-i={i}
              // a real mouse move highlights a name; scrolling under a still mouse doesn't
              onPointerMove={(e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) setCur(i); }}
              onFocus={() => setCur(i)} onClick={() => document.getElementById(`dept-${i}`)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "center" })}>{t.dept}</button>
          </li>
        ))}
      </ol>
      <div className="team-photo" ref={photo} aria-hidden="true">
        <div className="team-shot in" key={cur}>
          {c.photo ? <img src={c.photo} alt="" /> : (
            <div className="ph-box team-ph" style={{ "--h": 205 + (cur * 29) % 95 } as CSSProperties}><span>{c.dept}</span><span>Team photo <Tbc /></span></div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------- master timeline ---------- */
const Timeline = () => {
  const t0 = new Date("2027-02-20").getTime(), span = new Date("2027-03-27").getTime() - t0;
  return (
    <div className="tl" id="master-timeline">
      <div className="tl-axis"><span></span><div><span>20 Feb</span><span>27 Feb</span><span>6 Mar</span><span>13 Mar</span><span>20 Mar</span><span>27 Mar</span></div></div>
      {CV.timeline.map((r) => {
        const a = (new Date(r.start).getTime() - t0) / span * 100, b = (new Date(r.end).getTime() - t0) / span * 100;
        return (
          <div className="tl-row" key={r.name}><b>{r.name}</b>
            <div className="tl-track"><div className={`tl-bar${r.placeholder ? " ph" : ""}`} style={{ left: `${a}%`, width: `${Math.max(4, b - a)}%` }} title={r.placeholder ? "Placeholder block, dates TBC" : ""}></div></div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- sponsors: logo slots by tier, then packages and the enquiry form ---------- */
const PartnerGroups = () => {
  const ph = (n: number, label: string) => Array.from({ length: n }, (_, i) => <div key={i} className="logo ph">{label} {i + 1} <Tbc /></div>);
  const now = CV.sponsors;
  const logos = (list: Sponsor[]) => list.map((x) => <a key={x.name} className="logo" href={x.url} target="_blank" rel="noopener"><img src={x.logo} alt={x.name} /></a>);
  const groups: [string, ReactNode][] = [
    ["Organiser", <><div className="logo"><img className="pekom-mark" src={pekomLogo} alt="PEKOM, Universiti Malaya" /></div><div className="logo">FSKTM<br />Universiti Malaya</div></>],
    ["Platinum sponsors", now.length ? logos(now) : ph(2, "Platinum sponsor")],
    ["Gold sponsors", ph(2, "Gold sponsor")],
    ["Partners", ph(4, "Partner")],
    ["Media partners", ph(4, "Media partner")],
    ["Academic", ph(3, "Academic partner")]
  ];
  return <div>{groups.map(([name, body]) => <div className="pgroup" key={name}><span className="note">{name}</span><div className="logos">{body}</div></div>)}</div>;
};

/** Opens the visitor's mail app with the enquiry filled in, once the SPR address is set. */
const SprForm = () => {
  const [note, setNote] = useState<"missing" | "opened" | null>(null);
  const to = CV.links.sprEmail;
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (!to) { setNote("missing"); return; }
    const fd = new FormData(form);
    const subject = encodeURIComponent(`Sponsorship enquiry: ${fd.get("company")}`);
    const text = encodeURIComponent(`${fd.get("message")}\n\n${fd.get("name")}\n${fd.get("company")}\n${fd.get("email")}`);
    location.href = `mailto:${to}?subject=${subject}&body=${text}`;
    setNote("opened");
  };
  return (
    <form className="sticker" id="spr-form" noValidate onSubmit={send}>
      <h3>Email the sponsorship team</h3>
      <div className="form-warn"><span>This opens your email app with the message filled in. The team's address isn't added yet, so it can't send for now.</span></div>
      <div className="form-grid">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Company or organisation<input name="company" required autoComplete="organization" /></label>
        <label className="full">Your email<input name="email" type="email" required autoComplete="email" /></label>
        <label className="full">Message<textarea name="message" required></textarea></label>
      </div>
      <div className="row" style={{ marginTop: 22 }}><button className="btn" type="submit">Write the email</button></div>
      <div className="result">
        {note === "missing" && <div className="form-warn"><strong>Not sent.</strong><span>The SPR team's email address hasn't been added yet, so this can't be sent.</span></div>}
        {note === "opened" && <div className="form-warn"><span>Your mail app should open with the message ready. If it doesn't, email <b>{to}</b>.</span></div>}
      </div>
    </form>
  );
};

/* ---------- committee board: a card for every member, by department ---------- */
const Board = () => (
  <div className="board" id="committee-board">
    {CV.committee.map((c, k) => (
      <div className="board-dept" key={c.dept} id={`dept-${k}`}>
        <h3 className="no-split">{c.dept}</h3>
        <div className="grid">
          {c.people.map((n, i) => (
            <div className="sticker person" key={i}><div className="avatar"></div><h3>{isTbc(n) ? "Name to come" : n}</h3><p className="note" style={{ margin: 0 }}>Position <Tbc /></p></div>
          ))}
        </div>
      </div>
    ))}
  </div>
);


export const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  // venue picture opens to full width, and gallery photos pop in one after another
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".venue-img", { "--cv-inset": "8%" }, { "--cv-inset": "0%", ease: "none", scrollTrigger: { trigger: ".venue-img", start: "top bottom", end: "top 15%", scrub: true } });
    const pops = gsap.utils.toArray<HTMLElement>(".gallery .ph-box");
    gsap.set(pops, { autoAlpha: 0, scale: 0.82, clipPath: "inset(48% 0% 48% 0%)" });
    ScrollTrigger.batch(pops, {
      start: "top 90%", once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "back.out(1.4)", stagger: 0.12 })
    });
  }, { scope: page });

  return (
    <div ref={page}>
      {/* hero and intro share one background */}
      <div className="hero-zone">
        <div className="art-stick"><HeroArt /></div>
        <WarpGrid />
        <Hero />
        <section className="intro">
          <div className="wrap intro-row">
            <p className="big" data-for="school">CodeVerse comes to your school. Learn what Computer Science really is, see AI in action, then build an idea of your own.</p>
            <p className="big" data-for="uni">A hackathon with a domain revealed on 22 February, and an internal capture-the-flag contest, both at FSKTM.</p>
            <ul className="facts">
              <li><b>5</b><span>weeks</span></li>
              <li><b>4</b><span>events</span></li>
              <li><b>20 Feb</b><span>kick-off, tentative</span></li>
            </ul>
          </div>
        </section>
      </div>

      <Strip />
      <Events />
      <section className="venue">
        <div className="wrap"><h2 className="venue-title" data-reveal=""><span>20 Feb to 27 Mar</span><span>FSKTM, Universiti Malaya</span></h2></div>
        <div className="venue-img" id="venue-img">
          <div className="ph-box">Venue photo from CND <Tbc /></div>
          <Jump className="btn sky venue-btn" to="timeline">Dates and venues</Jump>
          <div className="venue-copy"><span className="note">CodeVerse 2027<br />The venue</span><p>The undergrad hackathon is planned at the Faculty of Computer Science and Information Technology, Universiti Malaya, in Kuala Lumpur, and the Workshop Tour goes out to schools. Other venues are TBC.</p></div>
        </div>
      </section>

      <section className="band violet topics">
        <div className="wrap">
          <h2 className="topics-title" data-reveal="">Inside CodeVerse</h2>
          <div className="statement" style={{ marginBottom: 56 }}><span className="note">Topics</span><p style={{ color: "#d9d3ff", fontSize: 17, maxWidth: "46ch", justifySelf: "end" }}>Computer Science for students who are just starting, and hands-on security and building for those who already code.</p></div>
        </div>
        <Marquees />
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="section-head"><h2>In numbers</h2><p className="note">Filled in as registrations come in</p></div>
          <div className="stats">
            {CV.stats.map((s) => <div className="stat" key={s.label}><b>{isTbc(s.value) ? "–" : s.value}</b>{s.label}{isTbc(s.value) && <> <Tbc /></>}</div>)}
          </div>
        </div>
      </section>

      <RoleSurvey />
      <SeriesWindow />

      <section className="band" id="timeline">
        <div className="wrap">
          <div className="section-head"><h2 data-reveal="">Full timeline</h2><p className="note">Every event, in date order</p></div>
          <FullTimeline />
          <div className="section-head" style={{ marginTop: 80 }}><div><h3 className="no-split" style={{ textTransform: "uppercase" }}>Master timeline</h3><p className="lead">20 February to 27 March 2027, by event.</p></div></div>
          <Timeline />
          <p className="note" style={{ marginTop: 20 }}>Striped bars are placeholders until PNP confirms each event's dates</p>
          <div id="schedule"><Posters /></div>
        </div>
      </section>

      <section className="band" style={{ paddingBlock: "0 clamp(56px,7vw,96px)" }}>
        <div className="wrap statement"><span className="note">Announcements</span>
          <div className="reminders">{CV.announcements.map((a, i) => <div className="reminder" key={i}><b><Val v={a.date} /></b><span>{a.text}</span></div>)}</div>
        </div>
      </section>

      <section className="band alt dots" id="sponsors">
        <div className="wrap">
          <div className="section-head"><h2 data-reveal="">Become</h2><h2 data-reveal="">a partner</h2></div>
          {sponsorOpen() ? (
            <>
              <div className="statement" style={{ marginBottom: 56 }}><span className="note">Sponsorship is open</span><div><p style={{ maxWidth: "46ch" }}>Put your organisation in front of school, Pre-U and university students who are starting out in computing. The deck has the packages and what each one gets you.</p>
                <div className="row">
                  {CV.links.sponsorDeck
                    ? <a className="btn" href={CV.links.sponsorDeck} target="_blank" rel="noopener">Open the sponsorship deck</a>
                    : <span className="btn off">Sponsorship deck <Tbc /></span>}
                  <Jump className="btn light" to="spr-form">Email the sponsorship team</Jump>
                </div>
              </div></div>
              <div className="deck-card sticker">
                <div className="deck-cover"><span className="note">CodeVerse 2027</span><b>Sponsorship deck</b><span className="note">From the Sponsorship & PR team <Tbc /></span></div>
                <div>
                  <div className="section-head" id="packages" style={{ margin: 0 }}><div><h3 className="no-split" style={{ textTransform: "uppercase" }}>Sponsorship packages</h3><p className="lead">A short overview. The full details are in the deck.</p></div></div>
                  <div className="grid">{CV.packages.map((p, i) => <div className={`sticker ${i === 1 ? "purple" : ""}`} key={p.name}><h3>{p.name}</h3><Ticks list={p.perks} /></div>)}</div>
                </div>
              </div>
              <p className="note" style={{ marginTop: 24 }}>Sponsor logos replace the deck here once applications close{CV.dates.sponsorClose ? ` on ${CV.dates.sponsorClose.label}` : ""}. Closing date <Tbc /></p>
              <div style={{ marginTop: 40, maxWidth: 860 }}><SprForm /></div>
            </>
          ) : (
            <>
              <PartnerGroups />
              <div style={{ marginTop: 48, maxWidth: 860 }}><SprForm /></div>
            </>
          )}
        </div>
      </section>

      <section className="band alt" id="committee">
        <div className="wrap">
          <div className="section-head"><h2 data-reveal="">Committee board</h2><p className="note">The team behind CodeVerse 2027</p></div>
          <CommitteeBoard>
            <Team />
            <div className="section-head" style={{ marginTop: 64 }}><div><h3 className="no-split" style={{ textTransform: "uppercase" }}>Every department</h3><p className="lead">Names, positions and photos come from the Creative & Design team.</p></div></div>
            <Board />
          </CommitteeBoard>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="wrap statement" style={{ alignItems: "end" }}>
          <h2 data-reveal=""><span style={{ display: "block" }}>Got</span><span style={{ display: "block", paddingLeft: ".5em" }}>questions?</span></h2>
          <div className="q-links">
            <Jump to="faq-list"><span className="note">Read</span><b>The top 10</b></Jump>
            <span><span className="note">Message</span><b>WhatsApp group <Tbc /></b></span>
            <Jump to="footer"><span className="note">Contact</span><b>Email and socials</b></Jump>
            <div className="byte-says"><Byte pose="idea" /><p>&gt; stuck? Byte reads every question in the FAQ.</p></div>
          </div>
        </div>
        <div className="wrap faq" id="faq-list" style={{ maxWidth: 860, marginTop: 72 }}>
          <h3 className="no-split" style={{ fontSize: 30 }}>Top 10 questions</h3>
          {CV.topFaq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          <p className="note">A draft list until High Com picks the final 10.</p>
          <p className="note">Still stuck? Contact details are in the footer.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head"><h2>On Instagram</h2><p className="note">Latest posts from CodeVerse 2027 <Tbc /></p></div>
          <div className="gallery">{[1, 2, 3].map((i) => <div key={i} className="ph-box">Instagram post</div>)}</div>
        </div>
      </section>

      <section className="band violet cta-band" id="contact">
        <div className="wrap statement" style={{ alignItems: "start" }}>
          <p style={{ color: "#d9d3ff", fontSize: 15, maxWidth: "30ch" }}>Registration takes one form, with no account. Pick a workshop, a hackathon or the CTF.</p>
          <div>
            <h2 data-reveal=""><span>Don't miss CodeVerse</span><span>Register now</span></h2>
            <div className="row" style={{ marginTop: 36 }}><Jump className="btn" to="survey">Register</Jump><Jump className="btn light" to="faq-list">Read the FAQ</Jump></div>
          </div>
          <Byte pose="cheer" className="cta-byte" />
        </div>
      </section>







    </div>
  );
};
