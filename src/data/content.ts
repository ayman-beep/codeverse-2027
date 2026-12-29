/*
  CodeVerse 2027 — site content
  ------------------------------------------------------------------
  Everything the site shows that is likely to change lives here, so
  departments' updates are edits to this one file.

  Anything written as TBC (or null) shows on the page as a small
  "TBC" label, so nobody mistakes it for a fact. Replace it with the
  real value when the owning department sends it.

  Sources used so far (all from the Technical team chat):
  - Dec 1 website meeting notes (Ayman, Shao Ern, design notes)
  - Dec 9 High Com notes on the Pre-U workshop format (draft, still under discussion)
  ------------------------------------------------------------------
*/
export type Aud = "school" | "uni";
/** A value that may still be missing. null or "TBC" shows as a TBC label. */
export type Maybe = string | null;

export type EventDate = { at: string; label: string; tentative?: boolean };
export type Person = { name: Maybe; role: string };
export type Activity = {
  id: string; for: Aud; name: string; blurb: string; href: string; date: Maybe; venue: string; time: Maybe;
  /** Shown above the title on the Schedule page. */
  kind: string;
  /** Short line under the title, like a poster's subtitle. */
  tagline: string;
  /** CND's poster, e.g. "/img/posters/workshop.jpg" in public/. Until then a placeholder poster shows. */
  poster?: string;
};
export type Stop = { slug: string; title: string; school: string; state: string; lon: number; lat: number; date: Maybe };
export type ListItem = { id: string; name: string; blurb: string; href: string };
export type Version = { label: string; list: ListItem[]; words: string[][] };
export type Sponsor = { name: string; url: string; logo: string; past?: boolean };
export type Department = { dept: string; people: Maybe[]; photo?: string };
export type Winner = { place: string; team: string; idea: string; score: Maybe; repo?: string };
export type Repo = { team: string; title: string; url: string };

export type Content = {
  draftBanner: boolean;
  eventEnded: boolean;
  dates: { kickoff: EventDate; domainReveal: EventDate; finale: EventDate; registrationCloses: EventDate | null };
  links: Record<"whatsappGroup" | "instagram" | "tiktok" | "linkedin" | "email" | "sprEmail" | "sponsorDeck" | "merch" | "ctfPlatform", string | null>;
  stats: { label: string; value: Maybe }[];
  announcements: { date: Maybe; text: string }[];
  activities: Activity[];
  timeline: { name: string; start: string; end: string; placeholder?: boolean; for?: Aud }[];
  workshops: Stop[];
  tourRoad: [number, number][];
  workshopAgenda: { mins: number; name: string; detail: string }[];
  workshopChecklist: string[];
  workshopMaterials: { name: string; file: string | null }[];
  speakers: Person[];
  hackathon: {
    school: { tracks: { name: string; detail: string }[]; rules: string[] };
    uni: { rules: string[]; domains: string[]; repos: Repo[] };
    rubric: { name: string; weight: number | null }[];
    prizes: { place: string; prize: Maybe }[];
    judges: Person[];
  };
  ctf: { rules: string[]; checklist: string[]; tutorials: { name: string; url: string }[]; creators: Person[] };
  packages: { name: string; perks: string[] }[];
  sponsors: Sponsor[];
  committee: Department[];
  faq: Record<Aud, { q: string; a: string }[]>;
  versions: Record<Aud, Version>;
  spotlight: { finalists: string[]; winners: Winner[] };
};

const TBC = "TBC";

export const CV: Content = {
  // Shows the thin "draft build" strip at the top of every page.
  draftBanner: true,

  // Flip to true after the event to unlock the Spotlight sections.
  eventEnded: false,

  // Malaysia time. Dates marked tentative come from the Dec 1 meeting.
  dates: {
    kickoff: { at: "2027-02-20T00:00:00+08:00", label: "CodeVerse 2027 kicks off", tentative: true },
    domainReveal: { at: "2027-02-22T00:00:00+08:00", label: "Undergrad hackathon domain reveal", tentative: true },
    finale: { at: "2027-03-27T23:59:00+08:00", label: "Last day of the master timeline", tentative: true },
    registrationCloses: null // TBC by PNP
  },

  links: {
    whatsappGroup: null, // official WhatsApp group link (Publicity)
    instagram: null,
    tiktok: null,
    linkedin: null,
    email: null, // official contact email (Publicity)
    sprEmail: null, // SPR team email for sponsor enquiries
    sponsorDeck: null, // sponsorship proposal / deck link (SPR)
    merch: null, // merchandise link (Logistics)
    ctfPlatform: null // the external CTF platform link (Technical)
  },

  stats: [
    { label: "Participants", value: TBC },
    { label: "Teams", value: TBC },
    { label: "Prize pool", value: TBC },
    { label: "Schools on the tour", value: TBC }
  ],

  // Announcement board (Publicity). Newest first.
  announcements: [
    { date: TBC, text: "Registration dates will be announced here. Sample notice, replace with the real one." }
  ],

  // The four activities. "for" decides which audience sees them first.
  activities: [
    {
      id: "workshop",
      for: "school",
      kind: "Workshop", tagline: "CodeVerse comes to your school",
      name: "Workshop Tour",
      blurb: "We visit secondary schools and Pre-U centres with a hands-on session on Computer Science, AI and building something real.",
      href: "/workshops",
      date: "TBC", venue: "Partner schools (list from Logistics)", time: "TBC"
    },
    {
      id: "school-hackathon",
      for: "school",
      kind: "Hackathon", tagline: "Your first hackathon, two tracks",
      name: "Pre-U & School Hackathon",
      blurb: "A beginner-friendly hackathon for school and Pre-U students, with two tracks.",
      href: "/hackathon?aud=school",
      date: "TBC", venue: "TBC", time: "TBC"
    },
    {
      id: "uni-hackathon",
      for: "uni",
      kind: "Hackathon", tagline: "Build around a domain revealed on 22 Feb",
      name: "Undergrad Hackathon",
      blurb: "Teams of undergraduates build a working project. The domain is revealed on 22 Feb (tentative).",
      href: "/hackathon?aud=uni",
      date: "TBC", venue: "FSKTM, Universiti Malaya", time: "TBC"
    },
    {
      id: "ctf",
      for: "uni",
      kind: "CTF", tagline: "Find the flags, beat the clock",
      name: "Internal CTF",
      blurb: "A capture-the-flag security challenge for undergraduates, with a prep checklist and tutorials before the day.",
      href: "/ctf",
      date: "TBC", venue: "TBC", time: "TBC"
    }
  ],

  // Master timeline, 20 Feb to 27 Mar 2027 (tentative). Each phase is a
  // placeholder block until PNP sends the dates.
  timeline: [
    { name: "Workshop Tour", start: "2027-02-20", end: "2027-03-06", placeholder: true, for: "school" },
    { name: "Pre-U & School Hackathon", start: "2027-03-06", end: "2027-03-13", placeholder: true, for: "school" },
    { name: "Undergrad Hackathon", start: "2027-02-22", end: "2027-03-20", placeholder: true, for: "uni" },
    { name: "Internal CTF", start: "2027-03-20", end: "2027-03-27", placeholder: true, for: "uni" }
  ],

  // Workshop Tour stops. Each stop gets its own page at /workshops/<slug>.
  // Map coordinates are longitude/latitude. Schools come from Logistics.
  workshops: [
    { slug: "stop-1", title: "Tour stop 1", school: "School TBC", state: "Pulau Pinang", lon: 100.33, lat: 5.41, date: TBC },
    { slug: "stop-2", title: "Tour stop 2", school: "School TBC", state: "Perak", lon: 101.08, lat: 4.6, date: TBC },
    { slug: "stop-3", title: "Tour stop 3", school: "School TBC", state: "Selangor", lon: 101.52, lat: 3.07, date: TBC },
    { slug: "stop-4", title: "Tour stop 4", school: "School TBC", state: "Johor", lon: 103.6, lat: 1.6, date: TBC }
  ],
  // Points along the North-South Expressway, north to south. The blue route on
  // the tour map follows these between stops, so it looks like a road journey.
  // Stops in Sabah or Sarawak are joined with a dashed flight line instead.
  tourRoad: [
    [100.42, 6.38], [100.40, 6.12], [100.45, 5.75], [100.42, 5.40], [100.55, 5.12], [100.73, 4.85],
    [100.93, 4.75], [101.08, 4.60], [101.17, 4.33], [101.30, 4.05], [101.52, 3.68], [101.57, 3.32],
    [101.52, 3.07], [101.70, 2.92], [101.94, 2.72], [102.28, 2.27], [102.65, 2.10], [103.07, 2.01],
    [103.33, 1.80], [103.60, 1.60], [103.76, 1.49]
  ],

  // What a workshop session covers. Draft from High Com's Dec 9 notes,
  // still being discussed by the Technical team.
  workshopAgenda: [
    { mins: 15, name: "What is Computer Science?", detail: "What you learn in CS, future tech careers, and how AI works in simple terms. A short intro to hackathons." },
    { mins: 20, name: "AI in action", detail: "Live demos of useful AI tools, tied to the two Pre-U hackathon tracks." },
    { mins: 30, name: "Hands-on build", detail: "Sketch an idea on paper in groups, research it online, then use AI (for example Gemini Canvas) to make the final product, such as a small game." },
    { mins: 5, name: "Show and tell", detail: "Each group shows what they made." }
  ],

  workshopChecklist: [
    "A laptop with a charger (one per group is fine)",
    "A Google account, to try the AI tools",
    "Paper and a pen for sketching ideas",
    "Anything else the speakers ask for (TBC)"
  ],

  workshopMaterials: [
    { name: "Workshop slides", file: null },
    { name: "Hands-on activity sheet", file: null }
  ],

  speakers: [
    { name: TBC, role: "Workshop speaker" },
    { name: TBC, role: "Workshop speaker" },
    { name: TBC, role: "Workshop speaker" }
  ],

  hackathon: {
    school: {
      tracks: [
        { name: "Track 1 (name TBC)", detail: "Details from the CP team's Pre-U hackathon proposal." },
        { name: "Track 2 (name TBC)", detail: "Details from the CP team's Pre-U hackathon proposal." }
      ],
      rules: [
        "Open to secondary school and Pre-U students (eligibility details TBC).",
        "Team size TBC.",
        "Full rulebook from the Technical team (TBC)."
      ]
    },
    uni: {
      rules: [
        "Open to undergraduate students (eligibility details TBC).",
        "Team size TBC.",
        "All code must be written during the hackathon window and pushed to a public GitHub repository.",
        "Full rulebook from the Technical team (TBC)."
      ],
      // Shown only after the domain reveal date.
      domains: [],
      repos: [] // { team, title, url } added after the event
    },
    rubric: [
      { name: "Innovation", weight: null },
      { name: "Technical execution", weight: null },
      { name: "Impact and usefulness", weight: null },
      { name: "Presentation", weight: null }
    ],
    prizes: [
      { place: "Champion", prize: TBC },
      { place: "1st runner-up", prize: TBC },
      { place: "2nd runner-up", prize: TBC }
    ],
    judges: [
      { name: TBC, role: "Judge" },
      { name: TBC, role: "Judge" },
      { name: TBC, role: "Judge" }
    ]
  },

  ctf: {
    rules: [
      "Internal CTF for undergraduates (eligibility details TBC).",
      "Solo or team play TBC.",
      "No attacking the platform itself, other teams or anything outside the listed targets.",
      "Flag sharing between teams is not allowed.",
      "Full rulebook from the Technical team (TBC)."
    ],
    checklist: [
      "A laptop you can install software on",
      "A Linux virtual machine (for example Kali or Ubuntu in VirtualBox)",
      "A browser with developer tools you know how to open",
      "Python 3 installed",
      "A notes app for writing down what you tried"
    ],
    // Suggested public practice sites. The Technical team can swap these.
    tutorials: [
      { name: "picoCTF practice gym", url: "https://play.picoctf.org/practice" },
      { name: "OverTheWire: Bandit (Linux basics)", url: "https://overthewire.org/wargames/bandit/" },
      { name: "CTF101 handbook", url: "https://ctf101.org/" }
    ],
    creators: [
      { name: TBC, role: "Challenge creator" },
      { name: TBC, role: "Challenge creator" },
      { name: TBC, role: "Challenge creator" }
    ]
  },

  // Sponsorship packages (SPR). Names and benefits are placeholders.
  packages: [
    { name: "Package 1 (name TBC)", perks: ["Benefits from SPR's proposal"] },
    { name: "Package 2 (name TBC)", perks: ["Benefits from SPR's proposal"] },
    { name: "Package 3 (name TBC)", perks: ["Benefits from SPR's proposal"] }
  ],
  sponsors: [
    // { name: "Company", url: "https://...", logo: "assets/img/sponsors/company.png", past: false }
  ],

  // Committee (CND sends names, positions and photos).
  committee: [
    { dept: "High Committee", people: [TBC, TBC, TBC] },
    { dept: "Technical", people: [TBC, TBC, TBC] },
    { dept: "Programme & Planning (PNP)", people: [TBC, TBC] },
    { dept: "Logistics", people: [TBC, TBC] },
    { dept: "Creative & Design (CND)", people: [TBC, TBC] },
    { dept: "Publicity", people: [TBC, TBC] },
    { dept: "Sponsorship & PR (SPR)", people: [TBC, TBC] }
  ],

  faq: {
    school: [
      { q: "Do I need an account to register?", a: "No. Registration is one form on this site, with no login." },
      { q: "Do I need to know how to code?", a: "Answer TBC from the Technical team." },
      { q: "Is it free?", a: "Answer TBC from PNP." },
      { q: "Which schools are on the Workshop Tour?", a: "The list will be on the Workshop page once Logistics confirms it." },
      { q: "What should I bring to the workshop?", a: "See the preparation checklist on the Workshop page." }
    ],
    uni: [
      { q: "Do I need an account to register?", a: "No. Registration is one form on this site, with no login." },
      { q: "When is the hackathon domain revealed?", a: "On 22 February 2027 (tentative). The Hackathon page unlocks it then." },
      { q: "How do I submit my project?", a: "Use the project submission form, with your GitHub repository link." },
      { q: "Who can join the CTF?", a: "Answer TBC from the Technical team." },
      { q: "How big can a team be?", a: "Answer TBC from the Technical team." }
    ]
  },

  // The two versions of the site. The School / Pre-U and Undergrad switch
  // swaps the home page's list, scrolling words and menu between these.
  versions: {
    school: {
      label: "School / Pre-U",
      list: [
        { id: "workshop", name: "Workshop Tour", blurb: "We visit secondary schools and Pre-U centres with a hands-on session on Computer Science and AI.", href: "/workshops" },
        { id: "school-hackathon", name: "Pre-U Hackathon", blurb: "A beginner-friendly hackathon with two tracks, made for school and Pre-U students.", href: "/hackathon?aud=school" },
        { id: "bring", name: "What to bring", blurb: "The checklist for the workshop: a laptop, a Google account, paper and a pen.", href: "/workshops?at=checklist" },
        { id: "schedule", name: "Schedule", blurb: "Tour stops, hackathon day and every date in one place.", href: "/schedule" },
        { id: "faq", name: "Questions", blurb: "Answers for students, parents and teachers.", href: "/faq?aud=school" }
      ],
      words: [["Workshop Tour", "Pre-U Hackathon", "School", "Pre-U"], ["Computer Science", "AI in action", "Tech careers", "Build a game"], ["Sketch it", "Research it", "Build it with AI", "Show it"]]
    },
    uni: {
      label: "Undergrad",
      list: [
        { id: "uni-hackathon", name: "Undergrad Hackathon", blurb: "Teams build a working project around a domain that's revealed on 22 Feb (tentative).", href: "/hackathon?aud=uni" },
        { id: "ctf", name: "Internal CTF", blurb: "Security puzzles with hidden flags, plus a prep checklist and practice sites.", href: "/ctf" },
        { id: "reveal", name: "Domain reveal", blurb: "The hackathon domain unlocks on the Hackathon page, with a countdown until then.", href: "/hackathon?aud=uni" },
        { id: "submit", name: "Submit a project", blurb: "One form per team with your GitHub repository and demo.", href: "/submit" },
        { id: "schedule", name: "Schedule", blurb: "Every date, time and venue in one place.", href: "/schedule" }
      ],
      words: [["Undergrad Hackathon", "Internal CTF", "FSKTM", "Universiti Malaya"], ["Capture the flag", "Web", "Linux", "Python", "Ship it"], ["Domain reveal", "GitHub", "Judging", "Spotlight"]]
    }
  },

  // Post-event spotlight (shown when eventEnded is true).
  spotlight: {
    finalists: [],
    winners: [] // { place, team, idea, score, repo }
  }
};
