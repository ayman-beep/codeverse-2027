import { Link } from "react-router-dom";
import { Countdown, DateText } from "../components/Countdown";
import { Lock } from "../components/Decor";
import { PageHero, People, Spotlight, Ticks } from "../components/Shared";
import { CV } from "../data/content";
import { fmtDate, isTbc, Tbc } from "../lib/format";

const Domain = () => {
  const reveal = CV.dates.domainReveal, H = CV.hackathon;
  const open = Date.now() >= new Date(reveal.at).getTime();
  if (open && H.uni.domains.length) {
    return <div className="grid">{H.uni.domains.map((d) => <div className="sticker purple" key={d}><h3>{d}</h3></div>)}</div>;
  }
  return (
    <div className="sticker locked">
      <Lock /><h3>Domain reveal</h3>
      <p>The hackathon domain unlocks on {fmtDate(reveal.at)} {reveal.tentative ? "(tentative)" : ""}.</p>
      <Countdown at={reveal.at} />
    </div>
  );
};

export const Hackathon = () => {
  const H = CV.hackathon;
  return (
    <>
      <PageHero seed={21} byte="laptop2">
        <div data-for="school">
          <span className="chip sky">School / Pre-U</span>
          <h1 style={{ marginTop: 18 }}>Pre-U & School Hackathon</h1>
          <p className="lead">Your first hackathon. Pick a track, build with your team, and show what you made. Switch to Undergrad at the top to see the undergrad hackathon.</p>
        </div>
        <div data-for="uni">
          <span className="chip purple">Undergrad</span>
          <h1 style={{ marginTop: 18 }}>Undergrad Hackathon</h1>
          <p className="lead">Build a working project around a domain we reveal on the first days of CodeVerse. Switch to School / Pre-U at the top to see the school hackathon.</p>
        </div>
        <div className="row"><Link className="btn" to="/register?event=hackathon">Register your team</Link><Link className="btn light" to="/submit">Submit your project</Link></div>
      </PageHero>

      <section className="band alt" data-for="school">
        <div className="wrap">
          <h2>Two tracks</h2>
          <div className="grid">
            {H.school.tracks.map((t, i) => (
              <div className={`sticker ${i ? "sky" : "purple"}`} key={t.name}><span className="chip">Track {i + 1}</span><h3 style={{ marginTop: 12 }}>{t.name}</h3><p style={{ margin: 0 }}>{t.detail}</p></div>
            ))}
          </div>
          <div className="grid" style={{ marginTop: 28, alignItems: "start" }}>
            <div className="sticker"><h3>Rules and regulations</h3><Ticks list={H.school.rules} /></div>
            <div className="sticker sky"><h3>Key dates</h3><p>Registration opens <Tbc /></p><p>Registration closes <Tbc /></p><p style={{ margin: 0 }}>Hackathon day <Tbc /></p></div>
          </div>
        </div>
      </section>

      <section className="band alt" data-for="uni">
        <div className="wrap">
          <div className="grid" style={{ alignItems: "start" }}>
            <div className="sticker"><h3>Rules and regulations</h3><Ticks list={H.uni.rules} /></div>
            <div className="sticker sky"><h3>Key dates</h3><p>Domain reveal: <DateText k="domainReveal" /></p><p>Registration closes <Tbc /></p><p style={{ margin: 0 }}>Final judging <Tbc /></p></div>
          </div>
          <h2 style={{ marginTop: 48 }}>The domain</h2>
          <Domain />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head"><div><h2>How projects are judged</h2><p className="lead">The rubric judges use for every team.</p></div></div>
          <div className="sticker"><div className="tl">
            {H.rubric.map((r) => (
              <div className="tl-row" key={r.name}><b>{r.name}</b><div className="tl-track"><div className="tl-bar ph" style={{ left: 0, width: `${r.weight ?? 25}%` }}></div></div></div>
            ))}
            <p className="note">Weights are placeholders until the Technical team sets the rubric.</p>
          </div></div>
        </div>
      </section>

      <section className="band violet">
        <div className="wrap"><h2>Prizes</h2><div className="grid">
          {H.prizes.map((p, i) => (
            <div className={`sticker ${i ? "" : "purple"}`} key={p.place}><span className="chip">{p.place}</span><h3 style={{ marginTop: 18, fontSize: 34 }}>{isTbc(p.prize) ? <>Prize <Tbc /></> : p.prize}</h3></div>
          ))}
        </div></div>
      </section>

      <section className="band">
        <div className="wrap"><h2>Judges</h2><div className="grid"><People list={H.judges} /></div></div>
      </section>

      <section className="band alt" data-for="uni">
        <div className="wrap"><h2>Project repositories</h2><div className="sticker">
          {H.uni.repos.length
            ? <ul className="ticks">{H.uni.repos.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener">{r.team}: {r.title}</a></li>)}</ul>
            : <p className="note">Repositories are listed here after the event.</p>}
        </div></div>
      </section>

      <section className="band">
        <div className="wrap"><h2>Spotlight</h2><Spotlight /></div>
      </section>
    </>
  );
};
