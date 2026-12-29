import { Link, useParams } from "react-router-dom";
import { Agenda, Materials, PageHero, People, Ticks } from "../components/Shared";
import { CV } from "../data/content";
import { Tbc, Val } from "../lib/format";
import { NotFound } from "./NotFound";
import { SCHOOL_ONLY } from "./Workshops";

export const WorkshopStop = () => {
  const { slug } = useParams();
  const s = CV.workshops.find((w) => w.slug === slug);
  if (!s) return <NotFound />;
  return (
    <>
      <PageHero seed={9} onlyFor={SCHOOL_ONLY}>
        <Link className="crumb" to="/workshops">← All tour stops</Link>
        <h1>{s.school}</h1>
        <div className="row"><span className="chip sky">{s.title}</span><span className="chip">{s.state}</span><span className="chip">Date: <Val v={s.date} /></span></div>
        <div className="row" style={{ marginTop: 24 }}><Link className="btn" to="/register?event=workshop">Register for this workshop</Link></div>
      </PageHero>
      <section className="band alt">
        <div className="wrap">
          <h2>What we'll deliver</h2>
          <p className="lead">This plan is a draft from High Com's notes and may still change.</p>
          <Agenda />
        </div>
      </section>
      <section className="band">
        <div className="wrap"><h2>Speakers</h2><div className="grid"><People list={CV.speakers} /></div></div>
      </section>
      <section className="band violet">
        <div className="wrap grid" style={{ alignItems: "start" }}>
          <div className="sticker sky"><h2 style={{ fontSize: 32 }}>Before you come</h2><p>No coding experience needed <Tbc />. Please bring:</p><Ticks list={CV.workshopChecklist} /></div>
          <div className="sticker"><h2 style={{ fontSize: 32 }}>Materials</h2><p>Slides and files for this session.</p><Materials /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap sticker purple" style={{ textAlign: "center" }}>
          <h2>Ready to join?</h2><p style={{ marginInline: "auto" }}>Registration takes one form, no account needed.</p>
          <Link className="btn light" to="/register?event=workshop">Register for this workshop</Link>
        </div>
      </section>
    </>
  );
};
