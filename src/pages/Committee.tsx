import { PageHero } from "../components/Shared";
import { CV } from "../data/content";
import { isTbc, Tbc } from "../lib/format";

export const Committee = () => (
  <>
    <PageHero seed={52} byte="cheer">
      <span className="chip sky">Meet the team</span>
      <h1 style={{ marginTop: 18 }}>Committee</h1>
      <p className="lead">The High Committee and every department behind CodeVerse 2027. Names, positions and photos come from the Creative & Design team.</p>
    </PageHero>
    <section className="band alt">
      <div className="wrap">
        {CV.committee.map((c) => (
          <section style={{ marginBottom: 44 }} key={c.dept}>
            <h2 style={{ fontSize: 30 }}>{c.dept}</h2>
            <div className="grid">
              {c.people.map((n, i) => (
                <div className="sticker person" key={i}><div className="avatar"></div><h3>{isTbc(n) ? "Name to come" : n}</h3><p className="note" style={{ margin: 0 }}>Position <Tbc /></p></div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  </>
);
