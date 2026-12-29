import { useState, type FormEvent } from "react";
import { Jump } from "../components/Jump";
import { PageHero, Ticks } from "../components/Shared";
import { CV, type Sponsor } from "../data/content";
import { Tbc } from "../lib/format";

const Wall = ({ list, n }: { list: Sponsor[]; n: number }) => (
  <div className="logo-wall">
    {list.length
      ? list.map((s) => <a className="sticker" key={s.name} href={s.url} target="_blank" rel="noopener"><img src={s.logo} alt={s.name} /></a>)
      : Array.from({ length: n }, (_, i) => <div className="ph-box" key={i}>Logo <Tbc /></div>)}
  </div>
);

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
      <h2 style={{ fontSize: 32 }}>Email the sponsorship team</h2>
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

export const Sponsors = () => (
  <>
    <PageHero seed={74} byte="wave">
      <span className="chip sky">Partner with us</span>
      <h1 style={{ marginTop: 18 }}>Sponsors</h1>
      <p className="lead">CodeVerse reaches school, Pre-U and university students who are starting out in computing. Here's how your organisation can be part of it.</p>
      <div className="row">
        {CV.links.sponsorDeck
          ? <a className="btn" href={CV.links.sponsorDeck} target="_blank" rel="noopener">Open the sponsorship deck</a>
          : <span className="btn off">Sponsorship deck <Tbc /></span>}
        <Jump className="btn light" to="contact">Email our sponsorship team</Jump>
      </div>
    </PageHero>
    <section className="band alt">
      <div className="wrap">
        <div className="section-head"><div><h2>Sponsorship packages</h2><p className="lead">A short overview. The full details are in the deck.</p></div></div>
        <div className="grid">{CV.packages.map((p, i) => <div className={`sticker ${i === 1 ? "purple" : ""}`} key={p.name}><h3>{p.name}</h3><Ticks list={p.perks} /></div>)}</div>
      </div>
    </section>
    <section className="band">
      <div className="wrap">
        <h2>CodeVerse 2027 sponsors</h2><Wall list={CV.sponsors.filter((s) => !s.past)} n={6} />
        <h2 style={{ marginTop: 48, fontSize: 30 }}>Past sponsors</h2><Wall list={CV.sponsors.filter((s) => s.past)} n={4} />
      </div>
    </section>
    <section className="band violet" id="contact">
      <div className="wrap" style={{ maxWidth: 860 }}><SprForm /></div>
    </section>
  </>
);
