import { useEffect, useRef, useState, type RefObject } from "react";
import logoCi from "../assets/img/codeverse-logo-ci.webp";
import markCi from "../assets/img/codeverse-mark-ci.webp";
import pekomLogo from "../assets/img/pekom-logo.webp";
import { CV } from "../data/content";
import { useAudience } from "../lib/audience";
import { Go } from "../lib/series";
import { Home } from "../pages/Home";
import { Ext, Tbc } from "../lib/format";
import { gsap, reduceMotion, ScrollTrigger, SplitText, useGSAP } from "../lib/gsap";

// one page: each link jumps to its section, as in the wireframe
const NAV: { to: string; label: string }[] = [
  { to: "#home", label: "Home" },
  { to: "#survey", label: "Who are you" },
  { to: "#series", label: "Series" },
  { to: "#timeline", label: "Timeline" },
  { to: "#sponsors", label: "Sponsors" },
  { to: "#committee", label: "Committee" },
  { to: "#faq", label: "FAQ" },
  { to: "#footer", label: "Contact" }
];

/** Marks the nav link of the section on screen. */
const useActiveSection = () => {
  const [cur, setCur] = useState("home");
  useEffect(() => {
    const ids = NAV.map((n) => n.to.slice(1));
    const pick = () => {
      let at = "home";
      for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.35) at = id; }
      setCur(at);
    };
    pick();
    addEventListener("scroll", pick, { passive: true });
    return () => removeEventListener("scroll", pick);
  }, []);
  return cur;
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const cur = useActiveSection();
  return (
    <>
      {CV.draftBanner && <div className="draft-strip">Draft site. Anything marked TBC is a placeholder until the department responsible confirms it.</div>}
      <header className="site-head">
        <div className="wrap head-in">
          <Go className="brand" to="#home"><img src={markCi} alt="CodeVerse home" /><span className="brand-name">CodeVerse 2027</span><span className="brand-x" aria-hidden="true">×</span><img className="brand-pekom" src={pekomLogo} alt="PEKOM" /></Go>
          <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main" onClick={() => setOpen(false)}>
            {NAV.map((n) => <Go key={n.to} to={n.to} className={cur === n.to.slice(1) ? "active" : undefined} aria-current={cur === n.to.slice(1) ? "true" : undefined}>{n.label}</Go>)}
            <Go className="nav-cta" to="#survey">Register</Go>
          </nav>
          <button className="btn light menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>Menu</button>
        </div>
      </header>
    </>
  );
};

const Footer = () => {
  const L = CV.links;
  return (
    <footer className="site-foot" id="footer">
      <div className="wrap">
        <div className="foot-big">
          <div className="wm">CodeVerse</div>
          <div className="foot-logos"><img className="foot-logo" src={logoCi} alt="CodeVerse logo" loading="lazy" /><div><span className="note">Hosted by</span><img className="foot-pekom" src={pekomLogo} alt="PEKOM, the Computer Club of Universiti Malaya" loading="lazy" /></div></div>
          <p>CodeVerse 2027 by PEKOM, the Computer Club of Universiti Malaya. Organised by students of the Faculty of Computer Science and Information Technology (FSKTM).</p>
        </div>
        <div className="foot-contact">
          <div><span className="note">Address</span><p>Faculty of Computer Science and Information Technology, Universiti Malaya, 50603 Kuala Lumpur</p></div>
          <div><span className="note">Email</span><p>{L.email ?? <Tbc>Email TBC</Tbc>}</p></div>
          <div><span className="note">Contact</span><p><Tbc>Phone TBC</Tbc></p></div>
        </div>
        <div className="socials" aria-label="Follow CodeVerse">
          <Ext url={L.instagram}>Instagram</Ext><Ext url={L.linkedin}>LinkedIn</Ext><Ext url={L.discord}>Discord</Ext>
          {L.email ? <a href={`mailto:${L.email}`}>Email</a> : <Ext url={null}>Email</Ext>}
          <Ext url={L.tiktok}>TikTok</Ext><Ext url={L.whatsappGroup}>WhatsApp group</Ext><Ext url={L.merch}>Merch</Ext>
        </div>
        <div className="foot-row">{NAV.map((n) => <Go key={n.to} to={n.to}>{n.label}</Go>)}<Go to="series:undergrad/hackathon#submit">Submit a project</Go></div>
        <div className="foot-row" style={{ border: 0 }}><span>2027 CodeVerse, PEKOM UM</span><span>Brand from CND's CodeVerse corporate identity</span></div>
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

export const Layout = () => {
  const main = useRef<HTMLElement>(null);
  const { aud } = useAudience();
  useGlow();
  useLetterReveal(main, "one-page");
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
      <main ref={main}><Home /></main>
      <Footer />
    </>
  );
};
