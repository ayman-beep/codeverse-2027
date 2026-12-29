import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHero } from "../components/Shared";
import { CV, type Aud } from "../data/content";
import { useAudience } from "../lib/audience";
import { Tbc } from "../lib/format";
import { useLocalForm } from "../lib/useLocalForm";

type Kind = "workshop" | "hackathon" | "ctf";
const LEVELS: Record<Aud, string[]> = {
  school: ["Form 4", "Form 5", "Pre-U / Foundation / Matriculation", "Other"],
  uni: ["Year 1", "Year 2", "Year 3", "Year 4 or above"]
};

export const Register = () => {
  const [params] = useSearchParams();
  const { aud } = useAudience();
  const asked = params.get("event");
  const [kind, setKind] = useState<Kind>(asked === "hackathon" || asked === "ctf" ? asked : "workshop");
  const [hack, setHack] = useState<string>(aud);
  const [level, setLevel] = useState("");
  const { onSubmit, err, result } = useLocalForm();

  // the switch at the top picks the hackathon and the levels on offer
  useEffect(() => { setHack(aud); setLevel((l) => (LEVELS[aud].includes(l) ? l : "")); }, [aud]);

  const show = (k: Kind) => kind === k;
  const school = show("hackathon") && hack === "school";
  return (
    <>
      <PageHero seed={85} byte="hi">
        <span className="chip sky">No login needed</span>
        <h1 style={{ marginTop: 18 }}>Register</h1>
        <p className="lead">One form for everything. Pick what you're signing up for and the form shows the right fields.</p>
      </PageHero>
      <section className="band alt">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <form className="sticker" id="reg-form" noValidate onSubmit={onSubmit}>
            <div className="form-warn"><strong>Preview.</strong><span>This form isn't connected yet, so nothing you enter is saved or sent.</span></div>
            <fieldset>
              <legend>I'm registering for</legend>
              <div className="seg">
                {(["workshop", "hackathon", "ctf"] as Kind[]).map((k) => (
                  <label key={k}><input type="radio" name="event" value={k} checked={kind === k} onChange={() => setKind(k)} /> {k === "ctf" ? "CTF" : k[0].toUpperCase() + k.slice(1)}</label>
                ))}
              </div>
            </fieldset>

            <h3 style={{ marginTop: 30 }}>About you</h3>
            <div className="form-grid">
              <label>Full name<input name="name" required autoComplete="name" />{err("name")}</label>
              <label>Email<input name="email" type="email" required autoComplete="email" />{err("email")}</label>
              <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="01x-xxx xxxx" />{err("phone")}</label>
              <label>School, college or university<input name="institution" required autoComplete="organization" />{err("institution")}</label>
              <label>Level
                <select name="level" required value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="">Choose one</option>
                  {LEVELS[aud].map((o) => <option key={o}>{o}</option>)}
                </select>{err("level")}
                <small>Changes with the School / Pre-U and Undergrad switch at the top.</small>
              </label>
            </div>

            <div hidden={!show("workshop")}>
              <h3 style={{ marginTop: 30 }}>Workshop</h3>
              <div className="form-grid">
                <label className="full">Tour stop
                  <select name="workshop_stop" required disabled={!show("workshop")} defaultValue="">
                    <option value="">Choose one</option>
                    {CV.workshops.map((s) => <option key={s.slug} value={s.slug}>{s.title}: {s.school}, {s.state}</option>)}
                  </select>{err("workshop_stop")}
                </label>
              </div>
            </div>

            <div hidden={!show("hackathon")}>
              <h3 style={{ marginTop: 30 }}>Hackathon team</h3>
              <div className="form-grid">
                <label>Which hackathon
                  <select name="hackathon" required disabled={!show("hackathon")} value={hack} onChange={(e) => setHack(e.target.value)}>
                    <option value="">Choose one</option><option value="school">Pre-U &amp; School Hackathon</option><option value="uni">Undergrad Hackathon</option>
                  </select>{err("hackathon")}
                </label>
                <label>Team name<input name="team_name" required disabled={!show("hackathon")} autoComplete="off" />{err("team_name")}</label>
                <label className="full" hidden={!school}>Track
                  <select name="track" required={school} disabled={!school} defaultValue="">
                    <option value="">Choose one</option><option>Track 1 (name TBC)</option><option>Track 2 (name TBC)</option>
                  </select>{err("track")}
                </label>
                <p className="note full" style={{ margin: 0 }}>You're member 1. Team size is TBC, so the form takes up to 4 for now.</p>
                <label>Member 2 name<input name="member2_name" required disabled={!show("hackathon")} autoComplete="off" />{err("member2_name")}</label>
                <label>Member 2 email<input name="member2_email" type="email" required disabled={!show("hackathon")} autoComplete="off" />{err("member2_email")}</label>
                {[3, 4].map((n) => (
                  <span key={n} style={{ display: "contents" }}>
                    <label>Member {n} name <small>(optional)</small><input name={`member${n}_name`} disabled={!show("hackathon")} autoComplete="off" /></label>
                    <label>Member {n} email <small>(optional)</small><input name={`member${n}_email`} type="email" disabled={!show("hackathon")} autoComplete="off" />{err(`member${n}_email`)}</label>
                  </span>
                ))}
              </div>
            </div>

            <div hidden={!show("ctf")}>
              <h3 style={{ marginTop: 30 }}>CTF</h3>
              <div className="form-grid">
                <label>Team name <small>(leave empty to play solo; team rules TBC)</small><input name="ctf_team" disabled={!show("ctf")} autoComplete="off" /></label>
                <label>Experience
                  <select name="ctf_experience" required disabled={!show("ctf")} defaultValue="">
                    <option value="">Choose one</option><option>First CTF</option><option>Played a few</option><option>Regular player</option>
                  </select>{err("ctf_experience")}
                </label>
              </div>
            </div>

            <div className="form-grid" style={{ marginTop: 22 }}>
              <label className="full">Anything we should know? <small>(optional: dietary needs, accessibility, questions)</small><textarea name="notes"></textarea></label>
              <label className="full" style={{ display: "flex", gap: 12, alignItems: "start", fontWeight: 400 }}>
                <input type="checkbox" name="agree" value="yes" required style={{ width: 22, height: 22, minHeight: 0, marginTop: 2, accentColor: "var(--orchid)" }} />
                <span>I agree that CodeVerse can use these details to organise the event. <Tbc>privacy notice TBC</Tbc>{err("agree")}</span>
              </label>
            </div>
            <div className="row" style={{ marginTop: 26 }}><button className="btn" type="submit">Register</button></div>
            {result}
          </form>
        </div>
      </section>
    </>
  );
};
