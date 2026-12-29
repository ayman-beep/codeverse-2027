import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, NavLink, Outlet, useLocation, useSearchParams } from "react-router-dom";
import logoCi from "../assets/img/codeverse-logo-ci.webp";
import markCi from "../assets/img/codeverse-mark-ci.webp";
import { CV, type Aud } from "../data/content";
import { useAudience } from "../lib/audience";
import { Ext, Tbc } from "../lib/format";
import { gsap, reduceMotion, ScrollTrigger, SplitText, useGSAP } from "../lib/gsap";
import { titleFor } from "../App";

const NAV: { to: string; label: string; for?: Aud; end?: boolean }[] = [
  { to: "/", label: "Home", end: true },
  { to: "/workshops", label: "Workshop", for: "school" },
  { to: "/hackathon", label: "Hackathon" },
  { to: "/ctf", label: "CTF", for: "uni" },
  { to: "/schedule", label: "Schedule" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/committee", label: "Committee" },
  { to: "/faq", label: "FAQ" }
];

const Switch = () => {
  const { aud, setAud } = useAudience();
  return (
    <div className="switch" role="group" aria-label="Show content for">
      <button type="button" aria-pressed={aud === "school"} onClick={() => setAud("school")}><span className="long">School / Pre-U</span><span className="short">Pre-U</span></button>
      <button type="button" aria-pressed={aud === "uni"} onClick={() => setAud("uni")}><span className="long">Undergrad</span><span className="short">Uni</span></button>
    </div>
  );
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      {CV.draftBanner && <div className="draft-strip">Draft site. Anything marked TBC is a placeholder until the department responsible confirms it.</div>}
      <header className="site-head">
        <div className="wrap head-in">
          <Link className="brand" to="/"><img src={markCi} alt="CodeVerse home" /><span>CodeVerse 2027<br />20 Feb to 27 Mar<br />FSKTM, UM</span></Link>
          <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main">
            {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.end} data-for={n.for}>{n.label}</NavLink>)}
            <NavLink className="nav-cta" to="/register">Register</NavLink>
          </nav>
          <Switch />
          <button className="btn light menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>Menu</button>
        </div>
      </header>
    </>
  );
};

const Footer = () => {
  const L = CV.links;
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-row"><span>Follow us</span><Ext url={L.instagram}>Instagram</Ext><Ext url={L.tiktok}>TikTok</Ext><Ext url={L.linkedin}>LinkedIn</Ext><Ext url={L.whatsappGroup}>WhatsApp group</Ext><Ext url={L.merch}>Merch</Ext></div>
        <div className="foot-big">
          <div className="wm">CodeVerse</div>
          <img className="foot-logo" src={logoCi} alt="CodeVerse logo" loading="lazy" />
          <p>Organised by students of the Faculty of Computer Science and Information Technology (FSKTM), Universiti Malaya. Contact: {L.email ?? <Tbc>email TBC</Tbc>}</p>
        </div>
        <div className="foot-row">{NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}<Link to="/register">Register</Link><Link to="/submit">Submit a project</Link></div>
        <div className="foot-row" style={{ border: 0 }}><span>2027 CodeVerse, FSKTM UM</span><span>Brand from CND's CodeVerse 2026/2027 corporate identity</span></div>
      </div>
    </footer>
  );
};

// Pictures and cards that get the purple glow under the mouse.
const GLOW = ".ph-box, .ev-art, .sticker, .tour-stop, #map, .team-shot, .venue-img, .logo, .agenda-row, .reminder";

/** A soft purple light that glides after the mouse over pictures and cards. */
const useGlow = () => {
  useEffect(() => {
    if (reduceMotion()) return;
    const fx = document.createElement("span");
    fx.className = "glow-fx";
    fx.setAttribute("aria-hidden", "true");
    const pos = { x: 0, y: 0 };
    const draw = () => { fx.style.setProperty("--mx", `${pos.x.toFixed(1)}px`); fx.style.setProperty("--my", `${pos.y.toFixed(1)}px`); };
    const toX = gsap.quickTo(pos, "x", { duration: 0.5, ease: "power3.out", onUpdate: draw });
    const toY = gsap.quickTo(pos, "y", { duration: 0.5, ease: "power3.out", onUpdate: draw });
    let host: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // touch screens never see it
      let h = (e.target as Element | null)?.closest?.<HTMLElement>(GLOW) ?? null;
      while (h?.parentElement?.closest(GLOW)) h = h.parentElement.closest<HTMLElement>(GLOW); // the outermost card
      if (h !== host) {
        host?.classList.remove("glow-on");
        host = h;
        if (!host) { fx.classList.remove("on"); return; }
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
        host.classList.add("glow-host", "glow-on");
        host.classList.toggle("glow-light", !host.closest(".band.violet, .hero-zone, .page-hero, .tour-zone") && !host.matches(".ph-box, .ev-art, #map, .team-shot, .venue-img"));
        host.append(fx);
        const r = host.getBoundingClientRect();
        pos.x = e.clientX - r.left; pos.y = e.clientY - r.top;
        toX(pos.x, pos.x); toY(pos.y, pos.y);
        fx.classList.remove("on"); void fx.offsetWidth; fx.classList.add("on");
      }
      const cur = host;
      if (!cur) return;
      if (!cur.contains(fx)) cur.append(fx); // the card's content was redrawn
      const r = cur.getBoundingClientRect();
      toX(e.clientX - r.left); toY(e.clientY - r.top);
    };
    const leave = () => { host?.classList.remove("glow-on"); fx.classList.remove("on"); host = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      leave(); fx.remove();
    };
  }, []);
};

/** Big headings appear letter by letter, in a random order, as they scroll in. */
const useLetterReveal = (main: RefObject<HTMLElement | null>, key: string) => {
  useGSAP(() => {
    const root = main.current;
    if (!root || reduceMotion()) return;
    const heads = root.querySelectorAll<HTMLElement>("[data-reveal], .page-hero h1, h2");
    heads.forEach((el) => {
      SplitText.create(el, {
        type: "words,chars", wordsClass: "sw", charsClass: "sc", ignore: ".tbc, .no-split", aria: "auto",
        onSplit: (self) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 92%", once: true } });
          self.chars.forEach((c) => {
            const ch = c.textContent ?? "";
            tl.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, gsap.utils.random(0, 0.5))
              .to(c, { scrambleText: { text: ch, chars: "01<>/_#*", speed: 0.6 }, duration: 0.55, ease: "none" }, "<");
          });
          return tl;
        }
      });
    });
  }, { scope: main, dependencies: [key], revertOnUpdate: true });
};

/** Reads ?aud= and ?at= from the address, and scrolls to the top on a new page. */
const useRouteEffects = () => {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const { setAud } = useAudience();
  useEffect(() => {
    document.title = titleFor(pathname);
    const aud = params.get("aud");
    if (aud === "school" || aud === "uni") setAud(aud);
    const at = params.get("at");
    window.scrollTo(0, 0);
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (at) document.getElementById(at)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, search]); // eslint-disable-line react-hooks/exhaustive-deps
};

export const Layout = () => {
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const { aud } = useAudience();
  useRouteEffects();
  useGlow();
  useLetterReveal(main, pathname);
  // the other version's blocks change size when the switch flips
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 30); return () => clearTimeout(t); }, [aud]);
  // pictures load late and push the page down
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);
  return (
    <>
      <Header />
      <main ref={main}><Outlet /></main>
      <Footer />
    </>
  );
};
