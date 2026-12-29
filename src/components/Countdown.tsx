import { useEffect, useState } from "react";
import { CV } from "../data/content";
import { fmtDate, Tbc } from "../lib/format";

const parts = (target: number) => {
  let d = Math.max(0, target - Date.now());
  return [86400000, 3600000, 60000, 1000].map((ms) => { const n = Math.floor(d / ms); d -= n * ms; return n; });
};

/** Days, hours, minutes and seconds until a date, ticking every second. */
export const Countdown = ({ at }: { at: string }) => {
  const target = new Date(at).getTime();
  const [p, setP] = useState(() => parts(target));
  useEffect(() => {
    const id = setInterval(() => setP(parts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  return (
    <div className="count" aria-live="off">
      {["Days", "Hours", "Mins", "Secs"].map((l, i) => (
        <div key={l}><b>{String(p[i]).padStart(2, "0")}</b><span>{l}</span></div>
      ))}
    </div>
  );
};

type DateKey = "kickoff" | "domainReveal" | "finale";

/** One of the event's key dates, with "tentative" when it isn't final. */
export const DateText = ({ k }: { k: DateKey }) => {
  const d = CV.dates[k];
  return d ? <>{fmtDate(d.at)}{d.tentative && <> <Tbc>tentative</Tbc></>}</> : <Tbc />;
};
