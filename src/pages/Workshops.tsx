import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock } from "../components/Decor";
import { Agenda, Materials, PageHero, People, Ticks } from "../components/Shared";
import { TourMap } from "../components/TourMap";
import { CV } from "../data/content";
import { Tbc, Val } from "../lib/format";

export const SCHOOL_ONLY: ["school", string] = ["school", "The Workshop Tour is for school and Pre-U students."];

export const Workshops = () => {
  const stops = CV.workshops;
  const [at, setAt] = useState(0);
  const s = stops[at];
  return (
    <>
      <PageHero seed={5} byte="wave2" onlyFor={SCHOOL_ONLY}>
        <span className="chip sky">For School / Pre-U students</span>
        <h1 style={{ marginTop: 18 }}>Workshop Tour</h1>
        <p className="lead">CodeVerse comes to your school with a session on Computer Science, AI and building something of your own, then invites you to the Pre-U & School Hackathon.</p>
        <div className="row"><Link className="btn" to="/register?event=workshop">Register for a workshop</Link><Link className="btn light" to="/hackathon?aud=school">Hackathon registration</Link></div>
      </PageHero>

      <section className="band alt">
        <div className="wrap">
          <div className="section-head"><div><h2>Where we're going</h2><p className="lead">Tap a pin to see that stop.</p></div><p className="note">Tour dates <Tbc /></p></div>
          <div className="map-wrap">
            <div className="sticker" style={{ padding: 18 }} id="map">
              <TourMap active={at} onPick={setAt} />
              <p className="note" style={{ margin: "8px 0 0" }}>Sample pins until Logistics confirms the schools and states. The blue line is the planned order of the tour.</p>
            </div>
            <div className="sticker" id="stop-card" aria-live="polite">
              <span className="note mono">Stop {at + 1} of {stops.length}</span>
              <h3 style={{ marginTop: 6, fontSize: 30 }}>{s.school}</h3>
              <p>{s.state} · <Val v={s.date} /></p>
              <Link className="btn" to={`/workshops/${s.slug}`}>See this workshop</Link>
            </div>
          </div>
          <h3 style={{ marginTop: 40 }}>All stops</h3>
          <div className="grid">
            {stops.map((x, i) => (
              <Link className="sticker" key={x.slug} to={`/workshops/${x.slug}`} style={{ textDecoration: "none" }}>
                <span className="note mono">Stop {i + 1}</span><h3 style={{ marginTop: 8 }}>{x.school}</h3><p style={{ margin: 0 }}>{x.state} · <Val v={x.date} /></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head"><div><h2>What happens in a session</h2><p className="lead">About 70 minutes. This plan is a draft from High Com's notes and may still change.</p></div></div>
          <Agenda />
        </div>
      </section>

      <section className="band violet">
        <div className="wrap"><h2>Speakers</h2><div className="grid"><People list={CV.speakers} /></div></div>
      </section>

      <section className="band">
        <div className="wrap grid" style={{ alignItems: "start" }}>
          <div className="sticker sky" id="checklist"><h2 style={{ fontSize: 32 }}>What to bring</h2><Ticks list={CV.workshopChecklist} /></div>
          <div className="sticker"><h2 style={{ fontSize: 32 }}>Workshop materials</h2><p>Slides and files to download after your session.</p><Materials /></div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2>Photo gallery</h2>
          <div className="sticker locked"><Lock /><h3>Unlocks after the first workshop</h3><p>Photos from each tour stop will be added here.</p></div>
        </div>
      </section>
    </>
  );
};
