import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import { CV } from "./data/content";
import { Layout } from "./components/Layout";
import { AudienceProvider } from "./lib/audience";
import { Committee } from "./pages/Committee";
import { Ctf } from "./pages/Ctf";
import { Faq } from "./pages/Faq";
import { Hackathon } from "./pages/Hackathon";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Register } from "./pages/Register";
import { Schedule } from "./pages/Schedule";
import { Sponsors } from "./pages/Sponsors";
import { Submit } from "./pages/Submit";
import { Workshops } from "./pages/Workshops";
import { WorkshopStop } from "./pages/WorkshopStop";

// Hash addresses (#/hackathon) only for the private preview build.
const Router = __HASH_ROUTER__ ? HashRouter : BrowserRouter;

const TITLES: Record<string, string> = {
  "": "CodeVerse 2027", workshops: "Workshop Tour", hackathon: "Hackathon", ctf: "Internal CTF", schedule: "Schedule",
  sponsors: "Sponsors", committee: "Committee", faq: "FAQ", register: "Register", submit: "Submit your project"
};
export const titleFor = (path: string): string => {
  const [, first = "", slug] = path.split("/");
  const stop = first === "workshops" && slug ? CV.workshops.find((w) => w.slug === slug) : undefined;
  if (stop) return `${stop.title}: ${stop.school} | CodeVerse 2027`;
  return first === "" ? TITLES[""] : `${TITLES[first] ?? "Page not found"} | CodeVerse 2027`;
};

export const App = () => (
  <Router>
    <AudienceProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="workshops" element={<Workshops />} />
          <Route path="workshops/:slug" element={<WorkshopStop />} />
          <Route path="hackathon" element={<Hackathon />} />
          <Route path="ctf" element={<Ctf />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="sponsors" element={<Sponsors />} />
          <Route path="committee" element={<Committee />} />
          <Route path="faq" element={<Faq />} />
          <Route path="register" element={<Register />} />
          <Route path="submit" element={<Submit />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AudienceProvider>
  </Router>
);
