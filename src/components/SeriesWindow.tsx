import { useRef, useState, type ReactNode } from "react";
import { CV } from "../data/content";
import { fmtDate, isTbc, Tbc, Val } from "../lib/format";
import { gsap, reduceMotion, useGSAP } from "../lib/gsap";
import { SERIES, SERIES_KEYS, useSeries, type SeriesKey } from "../lib/series";
import { Byte } from "./Byte";
import { Byte3D } from "./Byte3D";
import { Countdown } from "./Countdown";
import { Lock } from "./Decor";
import { RegForm, SubmitForm } from "./Forms";
import { RegMeta } from "./Sections";
import { Agenda, Materials, People, Spotlight, Ticks } from "./Shared";
import { TourMap } from "./TourMap";

/* ---------- building blocks ---------- */

/** One labelled box inside a series, like "A1 Introduction". */
const Mod = ({ tag, title, full, id, children }: { tag: string; title: string; full?: boolean; id?: string; children: ReactNode }) => (
  <div className={`sticker mod${full ? " full" : ""}`} id={id}>
    <span className="mod-tag">{tag}</span>
    <h3>{title}</h3>
    {children}
  </div>
);

const Phases = ({ list }: { list: { name: string; date: string | null }[] }) => (
  <ol className="phases">
    {list.map((p) => <li key={p.name}><b>{p.name}</b><span><Val v={p.date} /></span></li>)}
  </ol>
);

const Prizes = ({ list }: { list: { place: string; prize: string | null }[] }) => (
  <ul className="prize-list">
    {list.map((p, i) => <li key={p.place} className={i ? "" : "top"}><span className="chip">{p.place}</span><b>{isTbc(p.prize) ? <>Prize <Tbc /></> : p.prize}</b></li>)}
  </ul>
);

const Rubric = () => (
  <div className="tl rubric">
    {CV.hackathon.rubric.map((r) => (
      <div className="tl-row" key={r.name}><b>{r.name}</b><div className="tl-track"><div className="tl-bar ph" style={{ left: 0, width: `${r.weight ?? 25}%` }}></div></div></div>
    ))}
    <p className="note">Weights are placeholders until the Technical team sets the rubric.</p>
  </div>
);

const Domain = () => {
  const reveal = CV.dates.domainReveal, H = CV.hackathon;
  const open = Date.now() >= new Date(reveal.at).getTime();
  if (open && H.uni.domains.length) return <div className="chips">{H.uni.domains.map((d) => <span className="chip purple" key={d}>{d}</span>)}</div>;
  return (
    <div className="domain-lock">
      <Lock /><p>The hackathon domain unlocks on {fmtDate(reveal.at)} {reveal.tentative ? "(tentative)" : ""}.</p>
      <Countdown at={reveal.at} />
    </div>
  );
};

/* ---------- series 01: undergraduate ---------- */

const Undergrad = () => {
  const { comp, setComp } = useSeries();
  const H = CV.hackathon, C = CV.ctf;
  return (
    <div className="series" id="series-undergrad">
      <div className="series-head">
        <div>
          <span className="mod-tag">Series 01 for UM students only</span>
          <h3 className="series-name">CodeVerse Undergraduate</h3>
          <p>Two internal competitions just for Universiti Malaya undergraduate students.</p>
        </div>
        <Byte3D key={comp} pose={comp === "ctf" ? "phone" : "laptop2"} className="series-byte" />
      </div>
      <div className="sub-tabs" role="tablist" aria-label="Competitions">
        <button type="button" role="tab" aria-selected={comp === "hackathon"} className={comp === "hackathon" ? "on" : undefined} onClick={() => setComp("hackathon")}>Competition A: Internal Hackathon</button>
        <button type="button" role="tab" aria-selected={comp === "ctf"} className={comp === "ctf" ? "on" : undefined} onClick={() => setComp("ctf")}>Competition B: Internal CTF</button>
      </div>

      {comp === "hackathon" ? (
        <div className="mod-grid" key="hackathon">
          <Mod tag="A1" title="Introduction">
            <p>{H.uni.intro}</p>
            <dl className="facts-dl">{H.uni.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd><Val v={f.value} /></dd></div>)}</dl>
            <Domain />
          </Mod>
          <Mod tag="A2" title="Tentative schedule"><Phases list={H.uni.schedule} /></Mod>
          <Mod tag="A3" title="Scoring rubrics and rules"><Rubric /><h4>Rules and regulations</h4><Ticks list={H.uni.rules} /></Mod>
          <Mod tag="A4" title="Prizes"><Prizes list={H.prizes} /><h4>Judges</h4><div className="grid people"><People list={H.judges} /></div></Mod>
          <div className="full" id="register-hackathon"><RegMeta d={CV.dates.hackathonDay} what="The hackathon" /><RegForm kind="uni-hackathon" /></div>
          <div className="full" id="submit"><SubmitForm /></div>
          <Mod tag="A7" title="Project repositories" full>
            {H.uni.repos.length
              ? <ul className="ticks">{H.uni.repos.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener">{r.team}: {r.title}</a></li>)}</ul>
              : <p className="note">Repositories are listed here after the event.</p>}
            <h4>Spotlight</h4><Spotlight />
          </Mod>
        </div>
      ) : (
        <div className="mod-grid" key="ctf">
          <Mod tag="B1" title="Introduction">
            <p>{C.intro}</p>
            <div className="chips">{C.categories.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
            <p className="note">Categories and theme are being finalised by the Technical team. <Tbc /></p>
            {CV.links.ctfPlatform
              ? <a className="btn sky" href={CV.links.ctfPlatform} target="_blank" rel="noopener">Open the CTF platform</a>
              : <span className="btn light off">CTF platform link <Tbc /></span>}
          </Mod>
          <Mod tag="B2" title="Tentative schedule"><Phases list={C.schedule} /></Mod>
          <Mod tag="B3" title="Scoring rubrics and rules"><Ticks list={C.scoring} /><h4>Rules and regulations</h4><Ticks list={C.rules} /></Mod>
          <Mod tag="B4" title="Prizes"><Prizes list={C.prizes} /></Mod>
          <div className="full" id="register-ctf"><RegMeta d={CV.dates.ctfDay} what="The CTF" /><RegForm kind="ctf" /></div>
          <Mod tag="B6" title="Get ready"><p>Set this up before the day so you can start straight away.</p><Ticks list={C.checklist} /></Mod>
          <Mod tag="B7" title="Practise first">
            <p>Free sites to warm up on. Suggested picks, the Technical team may change them.</p>
            <div className="links-list">{C.tutorials.map((t) => <a key={t.url} href={t.url} target="_blank" rel="noopener"><b>{t.name}</b><span className="note">Opens {new URL(t.url).host}</span></a>)}</div>
          </Mod>
          <Mod tag="B8" title="Challenge creators" full><div className="grid people"><People list={C.creators} /></div><h4>Winners</h4><Spotlight /></Mod>
        </div>
      )}
    </div>
  );
};

/* ---------- series 02: pre-u ---------- */

const PreU = () => {
  const S = CV.hackathon.school;
  const [track, setTrack] = useState<number | undefined>(undefined);
  return (
    <div className="series" id="series-preu">
      <div className="series-head">
        <div>
          <span className="mod-tag">Series 02 mini hackathon</span>
          <h3 className="series-name">CodeVerse Pre-U</h3>
          <p>A beginner-friendly hackathon for Pre-U and high school students.</p>
        </div>
        <Byte3D pose="hi" className="series-byte" />
      </div>
      <div className="mod-grid">
        <Mod tag="2A" title="Introduction"><p>{S.intro}</p></Mod>
        <Mod tag="2B" title="Eligibility"><Ticks list={S.eligibility} /></Mod>
        <Mod tag="2C" title="Pick your track" full>
          <p>Preview each track and choose the one that suits you. Your pick carries into the form below.</p>
          <div className="track-grid" role="radiogroup" aria-label="Tracks">
            {S.tracks.map((t, i) => (
              <button type="button" role="radio" aria-checked={track === i} key={t.name} className={`track${track === i ? " on" : ""}`} onClick={() => setTrack(i)}>
                <span className="note">Track {i + 1}</span><b>{t.name}</b><span>{t.detail}</span>
              </button>
            ))}
          </div>
        </Mod>
        <Mod tag="2D" title="Information and guidelines" full>
          <Ticks list={S.guidelines} />
          <h4>Rules and regulations</h4><Ticks list={S.rules} />
          <h4>Key dates</h4><p>Registration opens <Tbc /></p><p>Registration closes on 6 Mar 2027 <Tbc>tentative</Tbc></p><p style={{ margin: 0 }}>Hackathon day on {fmtDate(CV.dates.preuDay.at)} <Tbc>tentative</Tbc></p>
        </Mod>
        <div className="full" id="register-preu"><RegMeta d={CV.dates.preuDay} what="The mini hackathon" /><RegForm kind="preu" track={track} onTrack={setTrack} /></div>
        <Mod tag="2F" title="How projects are judged"><Rubric /></Mod>
        <Mod tag="2G" title="Prizes and judges"><Prizes list={CV.hackathon.prizes} /><div className="grid people"><People list={CV.hackathon.judges} /></div></Mod>
        <Mod tag="2H" title="Spotlight" full><Spotlight /></Mod>
      </div>
    </div>
  );
};

/* ---------- series 03: workshop tour ---------- */

const Tour = () => {
  const stops = CV.workshops;
  const [at, setAt] = useState(0);
  const s = stops[at];
  return (
    <div className="series" id="series-tour">
      <div className="series-head">
        <div>
          <span className="mod-tag">Series 03 high school outreach</span>
          <h3 className="series-name">CodeVerse Workshop Tour</h3>
          <p>{CV.workshopIntro}</p>
        </div>
        <Byte3D pose="wave2" className="series-byte" />
      </div>
      <div className="mod-grid">
        <Mod tag="3A" title="Introduction">
          <p>CodeVerse comes to your school with a session on Computer Science, AI and building something of your own, then invites you to CodeVerse Pre-U.</p>
          <p className="note">Tour dates <Tbc /></p>
        </Mod>
        <Mod tag="3B" title="Tentative workshop flow">
          <p>The plan from the team's wireframe. Timings are TBC and it may still change.</p>
          <Agenda />
        </Mod>
        <Mod tag="3C" title="Tour route map, 4 states" full id="map">
          <p>Pick a station to see the target schools for that stop.</p>
          <div className="stations" role="tablist" aria-label="Tour stations">
            {stops.map((x, i) => (
              <span key={x.slug} style={{ display: "contents" }}>
                {i > 0 && <span className="station-link" aria-hidden="true"></span>}
                <button type="button" role="tab" aria-selected={i === at} className={`station${i === at ? " on" : ""}`} onClick={() => setAt(i)}>
                  <span className="note">{x.title}</span><b>{x.state}</b>
                </button>
              </span>
            ))}
          </div>
          <div className="map-wrap">
            <div className="map-box"><TourMap active={at} onPick={setAt} /></div>
            <div className="station-detail" aria-live="polite">
              <span className="note">{s.title} of {stops.length}</span>
              <h3>{s.state}</h3>
              <p className="note" style={{ margin: "0 0 6px" }}>Target schools, placeholders until Logistics confirms <Tbc /></p>
              <ul className="ticks">{s.schools.map((x) => <li key={x}>{x}</li>)}</ul>
              <p style={{ marginTop: 12 }}>Date: <Val v={s.date} /></p>
            </div>
          </div>
          <p className="note" style={{ margin: "10px 0 0" }}>Sample stations until Logistics confirms the schools. The blue line is the planned order of the tour.</p>
        </Mod>
        <Mod tag="3D" title="Workshop materials"><p>Slides and files to download after your session.</p><Materials /></Mod>
        <Mod tag="3E" title="Simple guidelines" id="bring"><Ticks list={CV.workshopChecklist} /></Mod>
        <Mod tag="3F" title="Speakers" full><div className="grid people"><People list={CV.speakers} /></div></Mod>
        <div className="full" id="register-workshop"><RegMeta d={CV.dates.kickoff} what="The tour" /><RegForm kind="workshop" /></div>
        <Mod tag="3H" title="Photo gallery" full><div className="domain-lock"><Lock /><p>Photos from each tour stop will be added here after the first workshop.</p></div></Mod>
      </div>
    </div>
  );
};

/* ---------- the survey and the window ---------- */

export const RoleSurvey = () => {
  const { series, open, reset } = useSeries();
  return (
    <section className="band survey-band" id="survey">
      <div className="wrap">
        <div className="survey-box">
          <Byte pose="hi" />
          <div>
            <span className="note">Role survey</span>
            <h2 className="no-split">Who are you joining CodeVerse 2027 as?</h2>
            <p>Pick a role and the matching series opens in the window below. Leave it empty to see all three.</p>
            <label className="survey-select">
              <span className="sr-only">Your role</span>
              <select value={series ?? ""} onChange={(e) => (e.target.value ? open(e.target.value as SeriesKey) : reset())}>
                <option value="">Choose your category (shows all 3 series)</option>
                <option value="undergrad">UM undergraduate student: CodeVerse Undergraduate</option>
                <option value="preu">Pre-U, matriculation or high school student: CodeVerse Pre-U</option>
                <option value="tour">High school or outreach partner: CodeVerse Workshop Tour</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
};

export const SeriesWindow = () => {
  const { series, open, reset } = useSeries();
  const body = useRef<HTMLDivElement>(null);
  // the window's content opens like an app window when a series is picked
  useGSAP(() => {
    if (reduceMotion() || !body.current) return;
    gsap.fromTo(body.current.firstElementChild, { autoAlpha: 0, y: 18, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" });
  }, { scope: body, dependencies: [series] });
  return (
    <section className="band alt" id="series">
      <div className="wrap">
        <div className="section-head"><h2 data-reveal="">The series</h2><p className="note">Pick one to open it here</p></div>
        <div className="win">
          <div className="win-bar">
            <div className="win-dots"><i></i><i></i><i></i><span>{series ? SERIES[series].title : "select_a_series.exe"}</span></div>
            {series && <button type="button" className="win-reset" onClick={reset}>Show all 3 series</button>}
          </div>
          <div className="win-split">
          <nav className="win-side" aria-label="Series">
            {SERIES_KEYS.map((k, i) => (
              <button type="button" key={k} className={`side-btn${series === k ? " selected" : ""}`} aria-current={series === k ? "true" : undefined} onClick={() => open(k)}>
                <span className="side-num">0{i + 1}</span>
                <span><b>{SERIES[k].name}</b><small>{SERIES[k].short}</small></span>
              </button>
            ))}
          </nav>
          <div className="win-body" ref={body}>
            {!series && (
              <div className="float-grid">
                {SERIES_KEYS.map((k, i) => (
                  <button type="button" className="float-card" key={k} onClick={() => open(k)} style={{ animationDelay: `${i * -1.3}s` }}>
                    <span className="note">0{i + 1}</span>
                    <b>{SERIES[k].name}</b>
                    <span>{SERIES[k].blurb}</span>
                    <span className="btn light">Open window</span>
                  </button>
                ))}
              </div>
            )}
            {series === "undergrad" && <Undergrad />}
            {series === "preu" && <PreU />}
            {series === "tour" && <Tour />}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
