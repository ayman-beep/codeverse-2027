import { Byte3D } from "./Byte3D";
import type { ReactNode } from "react";
import { CV, type Aud, type Person } from "../data/content";
import { useAudience } from "../lib/audience";
import { isTbc, Tbc } from "../lib/format";
import type { Pose } from "./Byte";
import { HeroArt, Lock, Stars } from "./Decor";
import { WarpGrid } from "./WarpGrid";

/** The purple title band at the top of every page but the home page. */
export const PageHero = ({ seed, children, onlyFor, byte }: { seed: number; children: ReactNode; onlyFor?: [Aud, string]; byte?: Pose }) => (
  <section className="page-hero">
    <HeroArt cx={1380} cy={620} />
    <WarpGrid />
    <Stars seed={seed} />
    {byte && <Byte3D pose={byte} className="byte-hero" />}
    <div className="wrap">
      {children}
      {onlyFor && <AudNote aud={onlyFor[0]} text={onlyFor[1]} />}
    </div>
  </section>
);

/** Tells visitors of the other version that this page isn't meant for them. */
const AudNote = ({ aud, text }: { aud: Aud; text: string }) => {
  const { setAud } = useAudience();
  const other: Aud = aud === "uni" ? "school" : "uni";
  const name = (a: Aud) => (a === "uni" ? "Undergrad" : "School / Pre-U");
  return (
    <div className="aud-note" data-for={other}>
      <span>{text} You're viewing the {name(other)} version.</span>
      <button type="button" onClick={() => setAud(aud)}>Switch to {name(aud)}</button>
    </div>
  );
};

export const People = ({ list }: { list: Person[] }) => (
  <>
    {list.map((p, i) => (
      <div className="sticker person" key={i}>
        <div className="avatar"></div>
        <h3>{isTbc(p.name) ? "To be announced" : p.name}</h3><p className="note" style={{ margin: 0 }}>{p.role}</p>
      </div>
    ))}
  </>
);

export const Ticks = ({ list }: { list: string[] }) => <ul className="ticks">{list.map((t) => <li key={t}>{t}</li>)}</ul>;

/** Winners, scores and repositories, locked until the event is over. */
export const Spotlight = () => {
  if (!CV.eventEnded) {
    return <div className="sticker locked"><Lock /><h3>Spotlight unlocks after the event</h3><p>Finalists, winners, their project ideas, scores and GitHub repositories will appear here.</p></div>;
  }
  const w = CV.spotlight.winners;
  return w.length ? (
    <div className="grid">
      {w.map((x) => (
        <div className="sticker" key={x.team}>
          <span className="chip purple">{x.place}</span><h3 style={{ marginTop: 12 }}>{x.team}</h3><p>{x.idea}</p>
          <p className="note">Score: {isTbc(x.score) ? <Tbc /> : x.score}</p>
          {x.repo && <a href={x.repo} target="_blank" rel="noopener">GitHub repository</a>}
        </div>
      ))}
    </div>
  ) : <div className="sticker"><p>Winners will be added soon.</p></div>;
};

export const Agenda = () => (
  <div className="sticker agenda">
    {CV.workshopAgenda.map((r, i) => (
      <div className="agenda-row" key={r.name}>
        <div className="mins">{r.mins || String(i + 1).padStart(2, "0")}<small>{r.mins ? "minutes" : "step, time TBC"}</small></div>
        <div><h3>{r.name}</h3><p style={{ margin: 0 }}>{r.detail}</p></div>
      </div>
    ))}
  </div>
);

export const Materials = () => (
  <div className="row">
    {CV.workshopMaterials.map((m) => m.file
      ? <a key={m.name} className="btn light" href={m.file} download>{m.name}</a>
      : <span key={m.name} className="btn light off">{m.name} <Tbc /></span>)}
  </div>
);
