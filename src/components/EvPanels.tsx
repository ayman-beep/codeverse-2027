import { useEffect, useState, type ReactNode } from "react";
import { CV } from "../data/content";
import { Go } from "../lib/series";

/* The picture beside each row of "Your CodeVerse". Each one is a small live window in the
   same style as the series window, so every row shows something real, not a line icon. */

const useNow = (ms = 1000) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(t); }, [ms]);
  return now;
};

const left = (iso: string, now: number) => {
  const d = Math.max(0, new Date(iso).getTime() - now);
  return { d: Math.floor(d / 86400000), h: Math.floor(d / 3600000) % 24, m: Math.floor(d / 60000) % 60, s: Math.floor(d / 1000) % 60 };
};

const Clock = ({ iso }: { iso: string }) => {
  const t = left(iso, useNow());
  return (
    <div className="ep-clock">
      {([["d", "days"], ["h", "hours"], ["m", "mins"], ["s", "secs"]] as const).map(([k, l]) => (
        <span key={k}><b>{String(t[k]).padStart(2, "0")}</b><small>{l}</small></span>
      ))}
    </div>
  );
};

const Frame = ({ file, to, cta, children }: { file: string; to: string; cta: string; children: ReactNode }) => (
  <Go className="ev-map ep" to={to}>
    <span className="ep-win">
      <span className="ep-bar"><i></i><i></i><i></i><span>{file}</span></span>
      <span className="ep-body">{children}</span>
    </span>
    <span className="ev-map-cta">{cta}</span>
  </Go>
);

const Heads = ({ n = 4 }: { n?: number }) => (
  <span className="ep-heads" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.15}s` }}></i>)}</span>
);

const day = (iso: string) => new Date(iso).toLocaleDateString("en-MY", { day: "numeric", month: "short", timeZone: "Asia/Kuala_Lumpur" });

const PreU = () => {
  const tracks = CV.hackathon.school.tracks;
  return (
    <Frame file="pre-u_hackathon.exe" to="series:preu" cta="See the Pre-U hackathon">
      <span className="ep-kicker">Mini hackathon day, tentative</span>
      <span className="ep-big">{day(CV.dates.preuDay.at)}</span>
      <span className="ep-tracks">
        {tracks.map((t, i) => (
          <span className={`ep-track${i ? " alt" : ""}`} key={t.name}>
            <span className="ep-glyph" aria-hidden="true">{i ? "</>" : "?!"}</span>
            <b>{t.name}</b>
          </span>
        ))}
      </span>
      <span className="ep-row"><Heads /><span>Teams of 4, pick a track</span></span>
      <Clock iso={CV.dates.preuDay.at} />
    </Frame>
  );
};

const Bring = () => (
  <Frame file="what_to_bring.txt" to="series:tour#bring" cta="See the guidelines">
    <span className="ep-kicker">Pack this for the workshop</span>
    <span className="ep-checks">
      <span className="ep-check" style={{ animationDelay: "0s" }}><Heads /><b>A team of 4</b></span>
      <span className="ep-check" style={{ animationDelay: ".25s" }}>
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="12" y="4" width="16" height="32" rx="4" /><path d="M18 31h4" /></svg><b>A handphone</b>
      </span>
      <span className="ep-check" style={{ animationDelay: ".5s" }}>
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="9" width="26" height="17" rx="2" /><path d="M3 31h34" /></svg><b>One PC or laptop per team</b>
      </span>
    </span>
  </Frame>
);

const Schedule = () => {
  const now = useNow(60000);
  const next = CV.events.findIndex((e) => now < new Date(e.end ?? e.start).getTime() + 86400000);
  return (
    <Frame file="schedule.log" to="#timeline" cta="See the full schedule">
      <span className="ep-kicker">Every CodeVerse date, tentative</span>
      <span className="ep-steps">
        {CV.events.map((e, i) => (
          <span key={e.name} className={`ep-step${i === next ? " next" : ""}${next >= 0 && i < next ? " done" : ""}`}>
            <i aria-hidden="true"></i><small>{e.label.replace(", day 1", "")}</small><b>{e.name}</b>
          </span>
        ))}
      </span>
    </Frame>
  );
};

const Faq = () => {
  // one real question and its answer, so it's clear what the FAQ gives you
  const f = CV.topFaq.find((x) => !/TBC/.test(x.a)) ?? CV.topFaq[0];
  const short = f.a.split(/(?<=\.)\s/)[0];
  return (
    <Frame file="questions.chat" to="#faq" cta="Read all 10 questions">
      <span className="ep-kicker">How the FAQ works</span>
      <span className="ep-chat">
        <span className="ep-who">You ask</span>
        <span className="ep-msg">{f.q}</span>
        <span className="ep-who me">Byte answers</span>
        <span className="ep-msg me" style={{ animationDelay: ".4s" }}>{short}</span>
      </span>
      <span className="ep-row"><span>{CV.topFaq.length - 1} more questions in the FAQ</span></span>
    </Frame>
  );
};

const UniHack = () => (
  <Frame file="undergrad_hackathon.exe" to="series:undergrad/hackathon" cta="See the hackathon">
    <span className="ep-kicker">Internal hackathon, UM only</span>
    <span className="ep-lock"><span className="ep-locked">domain: ▒▒▒▒▒▒▒▒</span><small>Unlocks on {day(CV.dates.domainReveal.at)}</small></span>
    <span className="ep-row"><Heads /><span>Build a working project as a team</span></span>
    <Clock iso={CV.dates.domainReveal.at} />
  </Frame>
);

const Ctf = () => (
  <Frame file="ctf_terminal" to="series:undergrad/ctf" cta="See the CTF">
    <span className="ep-term">
      <span>$ connect ctf.codeverse</span>
      <span className="ok">connected. {CV.ctf.categories.length} categories loaded</span>
      <span className="ep-chips">{CV.ctf.categories.map((c) => <em key={c}>{c}</em>)}</span>
      <span>$ submit flag{"{"}<span className="ep-cursor">_</span>{"}"}</span>
    </span>
    <span className="ep-row"><span>Opens on {day(CV.dates.ctfDay.at)}, tentative</span></span>
  </Frame>
);

const Reveal = () => (
  <Frame file="domain_reveal.lock" to="series:undergrad/hackathon" cta="Wait for the reveal">
    <span className="ep-kicker">The hackathon domain unlocks in</span>
    <svg className="ep-padlock" viewBox="0 0 64 64" aria-hidden="true"><path d="M20 28v-8a12 12 0 0 1 24 0v8" /><rect x="12" y="28" width="40" height="28" rx="4" /><circle cx="32" cy="41" r="4" /><path d="M32 45v5" /></svg>
    <Clock iso={CV.dates.domainReveal.at} />
    <span className="ep-row"><span>{day(CV.dates.domainReveal.at)}, tentative</span></span>
  </Frame>
);

const Submit = () => (
  <Frame file="submit_project.form" to="series:undergrad/hackathon#submit" cta="Submit a project">
    <span className="ep-form">
      <span><small>Team name</small><b>team-byte</b></span>
      <span><small>GitHub repository</small><b>github.com/team-byte/project</b></span>
      <span><small>Demo video</small><b>a link to your demo<span className="ep-cursor">_</span></b></span>
      <span className="ep-send">Submit</span>
    </span>
  </Frame>
);

const PANELS: Record<string, () => JSX.Element> = { "school-hackathon": PreU, bring: Bring, schedule: Schedule, faq: Faq, "uni-hackathon": UniHack, ctf: Ctf, reveal: Reveal, submit: Submit };

export const EvPanel = ({ id }: { id: string }) => { const P = PANELS[id]; return P ? <P /> : null; };
export const hasPanel = (id: string) => id in PANELS;
