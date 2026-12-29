import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Aud } from "../data/content";

const KEY = "cv-aud";
const read = (): Aud | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "school" || v === "uni" ? v : null;
  } catch {
    return null;
  }
};

type AudienceValue = {
  aud: Aud;
  /** Whether the visitor has picked a version yet (the first-visit picker asks). */
  chosen: boolean;
  setAud: (a: Aud) => void;
};

const AudienceContext = createContext<AudienceValue | null>(null);

export const AudienceProvider = ({ children }: { children: ReactNode }) => {
  const saved = read();
  const [aud, setState] = useState<Aud>(saved ?? "school");
  const [chosen, setChosen] = useState(saved !== null);

  const setAud = useCallback((a: Aud) => {
    setState(a);
    setChosen(true);
    try { localStorage.setItem(KEY, a); } catch { /* private mode */ }
  }, []);

  // The stylesheet hides [data-for] blocks for the other version.
  useEffect(() => { document.documentElement.dataset.aud = aud; }, [aud]);

  const value = useMemo(() => ({ aud, chosen, setAud }), [aud, chosen, setAud]);
  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
};

export const useAudience = (): AudienceValue => {
  const v = useContext(AudienceContext);
  if (!v) throw new Error("useAudience must be used inside AudienceProvider");
  return v;
};
