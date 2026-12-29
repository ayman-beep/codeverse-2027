import { Link } from "react-router-dom";
import { PageHero, People, Spotlight, Ticks } from "../components/Shared";
import { CV } from "../data/content";
import { Tbc } from "../lib/format";

export const Ctf = () => {
  const C = CV.ctf;
  return (
    <>
      <PageHero seed={33} byte="phone" onlyFor={["uni", "The internal CTF is for undergraduates."]}>
        <span className="chip purple">Undergrad</span>
        <h1 style={{ marginTop: 18 }}>Internal CTF</h1>
        <p className="lead">Solve security puzzles to find hidden flags. The challenges run on a separate CTF platform, linked here.</p>
        <p className="note">Categories and theme are being finalised by the Technical team. <Tbc /></p>
        <div className="row">
          <Link className="btn" to="/register?event=ctf">Register for the CTF</Link>
          {CV.links.ctfPlatform
            ? <a className="btn sky" href={CV.links.ctfPlatform} target="_blank" rel="noopener">Open the CTF platform</a>
            : <span className="btn sky off">CTF platform link <Tbc /></span>}
        </div>
      </PageHero>

      <section className="band alt">
        <div className="wrap grid" style={{ alignItems: "start" }}>
          <div className="sticker"><h3>Rules and regulations</h3><Ticks list={C.rules} /></div>
          <div className="sticker sky"><h3>Key dates</h3><p>Registration closes <Tbc /></p><p>CTF opens <Tbc /></p><p style={{ margin: 0 }}>Winners announced <Tbc /></p></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid" style={{ alignItems: "start" }}>
          <div className="sticker purple"><h2 style={{ fontSize: 32 }}>Get ready</h2><p>Set this up before the day so you can start straight away.</p><Ticks list={C.checklist} /></div>
          <div>
            <h2 style={{ fontSize: 32 }}>Practise first</h2>
            <p className="lead">Free sites to warm up on. Suggested picks, the Technical team may change them.</p>
            <div className="grid" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
              {C.tutorials.map((t) => (
                <a className="sticker" key={t.url} href={t.url} target="_blank" rel="noopener" style={{ textDecoration: "none" }}><h3>{t.name}</h3><p className="note" style={{ margin: 0 }}>Opens {new URL(t.url).host}</p></a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band violet">
        <div className="wrap"><h2>Challenge creators</h2><div className="grid"><People list={C.creators} /></div></div>
      </section>

      <section className="band">
        <div className="wrap"><h2>Winners</h2><Spotlight /></div>
      </section>
    </>
  );
};
