import type { ReactNode } from "react";
import type { Maybe } from "../data/content";

export const isTbc = (v: unknown): boolean => v == null || v === "" || v === "TBC";

/** The small dotted label that marks a placeholder. */
export const Tbc = ({ children = "TBC" }: { children?: ReactNode }) => <span className="tbc">{children}</span>;

/** A value, or a TBC label when it's still missing. */
export const Val = ({ v }: { v: Maybe | number | undefined }) => (isTbc(v) ? <Tbc /> : <>{v}</>);

export const fmtDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kuala_Lumpur" });

/** A link to an outside site, or a greyed-out label with TBC when there's no link yet. */
export const Ext = ({ url, children, className = "" }: { url: string | null; children: ReactNode; className?: string }) =>
  url ? (
    <a className={className} href={url} target="_blank" rel="noopener">{children}</a>
  ) : (
    <span className={`${className} off`.trim()} title="Link not added yet">{children} <Tbc /></span>
  );
