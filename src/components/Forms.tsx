import { CV } from "../data/content";
import { Tbc } from "../lib/format";
import { useLocalForm } from "../lib/useLocalForm";

export type RegKind = "uni-hackathon" | "ctf" | "preu" | "workshop";

const LEVELS = {
  school: ["Form 4", "Form 5", "Pre-U / Foundation / Matriculation", "Other"],
  uni: ["Year 1", "Year 2", "Year 3", "Year 4 or above"]
};
const TITLE: Record<RegKind, string> = {
  "uni-hackathon": "Register your hackathon team",
  ctf: "Register for the CTF",
  preu: "Register for CodeVerse Pre-U",
  workshop: "Register for a workshop"
};

const Warn = () => <div className="form-warn"><strong>Preview.</strong><span>This form isn't connected yet, so nothing you enter is saved or sent.</span></div>;

/** One registration form per series. Nothing is sent yet: it shows what it would send. */
export const RegForm = ({ kind, track, onTrack }: { kind: RegKind; track?: number; onTrack?: (i: number) => void }) => {
  const { onSubmit, err, result } = useLocalForm();
  const uni = kind === "uni-hackathon" || kind === "ctf";
  const team = kind === "uni-hackathon" || kind === "preu";
  const tracks = CV.hackathon.school.tracks;
  return (
    <form className="sticker win-form" noValidate onSubmit={onSubmit} id={`form-${kind}`}>
      <h3>{TITLE[kind]}</h3>
      <Warn />
      <input type="hidden" name="event" value={kind} />
      <div className="form-grid">
        {kind === "uni-hackathon" && <label>Team name<input name="team_name" required autoComplete="off" />{err("team_name")}</label>}
        {kind === "ctf" && <label>CTF team handle <small>(leave empty to play solo; team rules TBC)</small><input name="ctf_team" autoComplete="off" /></label>}
        <label>{uni ? "Leader's full name" : "Full name"}<input name="name" required autoComplete="name" />{err("name")}</label>
        {uni && <label>UM matric number<input name="matric" required autoComplete="off" />{err("matric")}</label>}
        <label>{uni ? "UM student email" : "Email"}<input name="email" type="email" required autoComplete="email" />{err("email")}</label>
        <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="01x-xxx xxxx" />{err("phone")}</label>
        {!uni && <label>School or college<input name="institution" required autoComplete="organization" />{err("institution")}</label>}
        <label>Level
          <select name="level" required defaultValue="">
            <option value="">Choose one</option>
            {LEVELS[uni ? "uni" : "school"].map((o) => <option key={o}>{o}</option>)}
          </select>{err("level")}
        </label>
        {kind === "preu" && (
          <label>Track
            <select name="track" required value={track === undefined ? "" : String(track)} onChange={(e) => onTrack?.(Number(e.target.value))}>
              <option value="">Choose one</option>
              {tracks.map((t, i) => <option key={t.name} value={i}>Track {i + 1}: {t.name}</option>)}
            </select>{err("track")}
          </label>
        )}
        {kind === "workshop" && (
          <label className="full">Tour station
            <select name="workshop_stop" required defaultValue="">
              <option value="">Choose one</option>
              {CV.workshops.map((s) => <option key={s.slug} value={s.slug}>{s.title}: {s.state} ({s.school})</option>)}
            </select>{err("workshop_stop")}
          </label>
        )}
        {kind === "ctf" && (
          <label>Experience
            <select name="ctf_experience" required defaultValue="">
              <option value="">Choose one</option><option>First CTF</option><option>Played a few</option><option>Regular player</option>
            </select>{err("ctf_experience")}
          </label>
        )}
        {team && (
          <>
            <p className="note full" style={{ margin: 0 }}>You're member 1. Team size is TBC, so the form takes up to 4 for now.</p>
            <label>Member 2 name<input name="member2_name" required autoComplete="off" />{err("member2_name")}</label>
            <label>Member 2 email<input name="member2_email" type="email" required autoComplete="off" />{err("member2_email")}</label>
            {[3, 4].map((n) => (
              <span key={n} style={{ display: "contents" }}>
                <label>Member {n} name <small>(optional)</small><input name={`member${n}_name`} autoComplete="off" /></label>
                <label>Member {n} email <small>(optional)</small><input name={`member${n}_email`} type="email" autoComplete="off" />{err(`member${n}_email`)}</label>
              </span>
            ))}
          </>
        )}
        <label className="full">Anything we should know? <small>(optional: dietary needs, accessibility, questions)</small><textarea name="notes"></textarea></label>
        <label className="full check">
          <input type="checkbox" name="agree" value="yes" required />
          <span>I agree that CodeVerse can use these details to organise the event. <Tbc>privacy notice TBC</Tbc>{err("agree")}</span>
        </label>
      </div>
      <div className="row" style={{ marginTop: 22 }}><button className="btn" type="submit">Register</button></div>
      {result}
    </form>
  );
};

/** Hackathon project submission. */
export const SubmitForm = () => {
  const { onSubmit, err, result } = useLocalForm();
  return (
    <form className="sticker win-form" id="form-submit" noValidate onSubmit={onSubmit}>
      <h3>Submit your project</h3>
      <p className="note" style={{ marginTop: 0 }}>One submission per team, before the deadline. <Tbc>deadline TBC</Tbc></p>
      <Warn />
      <div className="form-grid">
        <label>Team name<input name="team_name" required autoComplete="off" />{err("team_name")}</label>
        <label>Contact email<input name="email" type="email" required autoComplete="email" />{err("email")}</label>
        <label className="full">Project title<input name="project_title" required autoComplete="off" />{err("project_title")}</label>
        <label className="full">GitHub repository<input name="github_repo" type="url" required placeholder="https://github.com/your-team/your-project" pattern="https://github\.com/.+" />{err("github_repo")}</label>
        <label className="full">Demo video link <small>(optional)</small><input name="demo_video" type="url" placeholder="https://" />{err("demo_video")}</label>
        <label className="full">What does it do?<textarea name="description" required></textarea>{err("description")}</label>
        <label className="full">What did you build it with? <small>(optional)</small><input name="tech_stack" autoComplete="off" /></label>
      </div>
      <div className="row" style={{ marginTop: 22 }}><button className="btn" type="submit">Submit project</button></div>
      {result}
    </form>
  );
};
