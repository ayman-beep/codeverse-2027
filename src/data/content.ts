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
export type Stop = { slug: string; title: string; school: string; schools: string[]; state: string; lon: number; lat: number; date: Maybe };
/** One stop on the full event timeline, in date order. */
export type TimelineEvent = { start: string; end?: string; label: string; name: string; detail: string; series: "undergrad" | "preu" | "tour" | "all"; href: string };
export type Phase = { name: string; date: Maybe };
export type ListItem = { id: string; name: string; blurb: string; href: string };
export type Version = { label: string; list: ListItem[]; words: string[][] };
export type Sponsor = { name: string; url: string; logo: string };
export type Department = { dept: string; people: Maybe[]; photo?: string };
export type Winner = { place: string; team: string; idea: string; score: Maybe; repo?: string };
export type Repo = { team: string; title: string; url: string };

export type Content = {
  draftBanner: boolean;
  eventEnded: boolean;
  dates: { kickoff: EventDate; domainReveal: EventDate; preuDay: EventDate; ctfDay: EventDate; hackathonDay: EventDate; finale: EventDate; registrationCloses: EventDate | null; sponsorClose: EventDate | null };
  links: Record<"whatsappGroup" | "instagram" | "tiktok" | "linkedin" | "discord" | "email" | "sprEmail" | "sponsorDeck" | "merch" | "ctfPlatform", string | null>;
  stats: { label: string; value: Maybe }[];
  announcements: { date: Maybe; text: string }[];
  activities: Activity[];
  timeline: { name: string; start: string; end: string; placeholder?: boolean; for?: Aud }[];
  events: TimelineEvent[];
  workshops: Stop[];
  workshopIntro: string;
  tourRoad: [number, number][];
  workshopAgenda: { mins: number; name: string; detail: string }[];
  workshopChecklist: string[];
  workshopMaterials: { name: string; file: string | null }[];
  speakers: Person[];
  hackathon: {
    school: { intro: string; eligibility: string[]; tracks: { name: string; detail: string }[]; guidelines: string[]; rules: string[] };
    uni: { intro: string; facts: { label: string; value: Maybe }[]; schedule: Phase[]; rules: string[]; domains: string[]; repos: Repo[] };
    rubric: { name: string; weight: number | null }[];
    prizes: { place: string; prize: Maybe }[];
    judges: Person[];
  };
  ctf: { intro: string; categories: string[]; schedule: Phase[]; scoring: string[]; rules: string[]; prizes: { place: string; prize: Maybe }[]; checklist: string[]; tutorials: { name: string; url: string }[]; creators: Person[] };
  packages: { name: string; perks: string[] }[];
  sponsors: Sponsor[];
  committee: Department[];
  leads: Person[];
  faq: Record<Aud, { q: string; a: string }[]>;
  topFaq: { q: string; a: string }[];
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
    preuDay: { at: "2027-03-13T08:00:00+08:00", label: "CodeVerse Pre-U mini hackathon", tentative: true },
    ctfDay: { at: "2027-03-20T08:00:00+08:00", label: "UM undergraduate CTF day", tentative: true },
    hackathonDay: { at: "2027-03-26T08:00:00+08:00", label: "UM internal hackathon", tentative: true },
    finale: { at: "2027-03-27T23:59:00+08:00", label: "Last day of the master timeline", tentative: true },
    registrationCloses: null, // TBC by PNP
    // When the sponsorship application period closes (SPR). Until then the
    // sponsors section shows the deck; after it, the sponsor logos.
    sponsorClose: null
  },

  links: {
    whatsappGroup: null, // official WhatsApp group link (Publicity)
    instagram: null,
    tiktok: null,
    linkedin: null,
    email: null, // official contact email (Publicity)
    sprEmail: null, // SPR team email for sponsor enquiries
    sponsorDeck: null, // sponsorship proposal / deck link (SPR)
    discord: null, // Discord server invite (TBC)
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
      href: "series:tour",
      date: "TBC", venue: "Partner schools (list from Logistics)", time: "TBC"
    },
    {
      id: "school-hackathon",
      for: "school",
      kind: "Hackathon", tagline: "Your first hackathon, two tracks",
      name: "Pre-U & School Hackathon",
      blurb: "A beginner-friendly mini hackathon for school and Pre-U students, with an Explorer track and a Builder track.",
      href: "series:preu",
      date: "TBC", venue: "TBC", time: "TBC"
    },
    {
      id: "uni-hackathon",
      for: "uni",
      kind: "Hackathon", tagline: "Build around a domain revealed on 22 Feb",
      name: "Undergrad Hackathon",
      blurb: "Teams of undergraduates build a working project. The domain is revealed on 22 Feb (tentative).",
      href: "series:undergrad/hackathon",
      date: "TBC", venue: "FSKTM, Universiti Malaya", time: "TBC"
    },
    {
      id: "ctf",
      for: "uni",
      kind: "CTF", tagline: "Find the flags, beat the clock",
      name: "Internal CTF",
      blurb: "A capture-the-flag security challenge for undergraduates, with a prep checklist and tutorials before the day.",
      href: "series:undergrad/ctf",
      date: "TBC", venue: "TBC", time: "TBC"
    }
  ],

  // Master timeline, 20 Feb to 27 Mar 2027 (tentative). Each phase is a
  // placeholder block until PNP sends the dates.
  timeline: [
    { name: "Workshop Tour", start: "2027-02-20", end: "2027-03-07", placeholder: true },
    { name: "Pre-U Mini Hackathon", start: "2027-03-06", end: "2027-03-13", placeholder: true },
    { name: "Undergrad Hackathon", start: "2027-02-22", end: "2027-03-27", placeholder: true },
    { name: "Internal CTF", start: "2027-03-20", end: "2027-03-20", placeholder: true }
  ],

  // Every event in date order, from the team's 8-section wireframe (tentative).
  events: [
    { start: "2027-02-20", label: "20 Feb, day 1", name: "CodeVerse kick-off and Selangor tour", detail: "Opening announcement, and Workshop Tour station 1 at Selangor schools.", series: "tour", href: "series:tour#map" },
    { start: "2027-02-22", label: "22 Feb", name: "Hackathon domain reveal", detail: "The UM internal hackathon domain unlocks in the Undergraduate series.", series: "undergrad", href: "series:undergrad/hackathon" },
    { start: "2027-02-27", end: "2027-02-28", label: "27 to 28 Feb", name: "Workshop Tour: Penang", detail: "Computer Science and hackathon intro workshops at Penang schools.", series: "tour", href: "series:tour#map" },
    { start: "2027-03-06", end: "2027-03-07", label: "6 to 7 Mar", name: "Workshop Tour: Johor and Pahang", detail: "Outreach stops in Johor and Pahang, and the Pre-U registration deadline.", series: "tour", href: "series:tour#map" },
    { start: "2027-03-13", label: "13 Mar", name: "CodeVerse Pre-U mini hackathon", detail: "Pre-U and school teams build and pitch in the Explorer and Builder tracks.", series: "preu", href: "series:preu" },
    { start: "2027-03-20", label: "20 Mar", name: "UM undergraduate CTF day", detail: "The internal Jeopardy-style CTF for UM undergraduate teams.", series: "undergrad", href: "series:undergrad/ctf" },
    { start: "2027-03-26", end: "2027-03-27", label: "26 to 27 Mar, finale", name: "UM internal hackathon and closing", detail: "The 24-hour hackathon, final pitching, prize giving and closing ceremony.", series: "undergrad", href: "series:undergrad/hackathon" }
  ],

  // Workshop Tour stations: the four states from the team's wireframe, in its
  // order. Map coordinates are longitude/latitude. Schools come from Logistics.
  workshops: [
    { slug: "stop-1", title: "Station 1", school: "Schools TBC", schools: ["SMK Damansara Utama", "SMK Subang Jaya", "SAM Bestari"], state: "Selangor", lon: 101.52, lat: 3.07, date: "20 to 22 Feb 2027 (tentative)" },
    { slug: "stop-2", title: "Station 2", school: "Schools TBC", schools: ["Penang Free School", "SMJK Chung Ling", "SMK Bukit Jambul"], state: "Penang", lon: 100.33, lat: 5.41, date: "27 to 28 Feb 2027 (tentative)" },
    { slug: "stop-3", title: "Station 3", school: "Schools TBC", schools: ["Maktab Sultan Abu Bakar", "SMK Infant Jesus Convent", "SMK Taman Universiti"], state: "Johor", lon: 103.6, lat: 1.6, date: "6 Mar 2027 (tentative)" },
    { slug: "stop-4", title: "Station 4", school: "Schools TBC", schools: ["SMK Abdul Rahman Talib", "SMK Sultan Abu Bakar", "SBP Integrasi Kuantan"], state: "Pahang", lon: 103.33, lat: 3.82, date: "7 Mar 2027 (tentative)" }
  ],
  workshopIntro: "The PEKOM committee visits high schools across Malaysia to run Computer Science workshops, introduce hackathons and share the pathways into Universiti Malaya.",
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
  // Workshop flow from the team's 8-section wireframe. Minutes TBC.
  workshopAgenda: [
    { mins: 0, name: "Ice breaking", detail: "A quick game to get every team talking." },
    { mins: 0, name: "CS and hackathon intro", detail: "What you learn in Computer Science, future tech careers, how AI works in simple terms, and what a hackathon is." },
    { mins: 0, name: "Hands-on mini activity", detail: "Teams sketch an idea, research it online, then use AI tools to build a small product, such as a game." },
    { mins: 0, name: "UM sharing and Q&A", detail: "Studying Computer Science at Universiti Malaya, PEKOM, and your questions." }
  ],

  // Simple guidelines from the team's 8-section wireframe
  workshopChecklist: [
    "Form a team of 4 participants.",
    "Bring a handphone for the interactive activities.",
    "Bring at least one PC or laptop for each team."
  ],

  workshopMaterials: [
    { name: "Slide deck and intro to hackathons (PDF)", file: null },
    { name: "Hands-on CS activity starter kit", file: null },
    { name: "UM Computer Science and PEKOM info booklet", file: null }
  ],

  speakers: [
    { name: TBC, role: "Workshop speaker" },
    { name: TBC, role: "Workshop speaker" },
    { name: TBC, role: "Workshop speaker" }
  ],

  hackathon: {
    school: {
      intro: "CodeVerse Pre-U is a mini hackathon made for beginners and aspiring builders. Pick a track, build with your team and show what you made.",
      eligibility: [
        "Pre-U students: Matrikulasi, STPM, Asasi, A-Level and Diploma",
        "Secondary school students",
        "Team size TBC"
      ],
      // The two tracks from the team's 8-section wireframe
      tracks: [
        { name: "Explorer (non-tech)", detail: "Idea pitching, with a no-code and design thinking focus." },
        { name: "Builder (tech)", detail: "A technical prototype, with a coding focus." }
      ],
      guidelines: [
        "Mentors support every team during the hackathon (details TBC).",
        "Submission format TBC.",
        "Key dates TBC."
      ],
      rules: [
        "Open to secondary school and Pre-U students (eligibility details TBC).",
        "Team size TBC.",
        "Full rulebook from the Technical team (TBC)."
      ]
    },
    uni: {
      intro: "An internal hackathon for Universiti Malaya undergraduates. Teams build a working project around a domain that's revealed on 22 February (tentative).",
      facts: [
        { label: "Theme", value: "Domain revealed on 22 Feb" },
        { label: "Team size", value: TBC },
        { label: "Who can join", value: "UM undergraduates" }
      ],
      schedule: [
        { name: "Registration", date: TBC },
        { name: "Opening", date: TBC },
        { name: "Domain reveal", date: "22 Feb 2027, tentative" },
        { name: "Hacking phase", date: TBC },
        { name: "Pitching", date: TBC },
        { name: "Closing", date: TBC }
      ],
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
    intro: "An internal capture-the-flag contest for Universiti Malaya undergraduates. Solve security puzzles to find hidden flags. The challenges run on a separate CTF platform, linked here.",
    // Planned categories from the team's wireframe. The final list comes from the Technical team.
    categories: ["Web", "Crypto", "Pwn", "Forensics", "Reverse"],
    schedule: [
      { name: "Briefing", date: TBC },
      { name: "Jeopardy CTF window", date: TBC },
      { name: "Writeup submission", date: TBC },
      { name: "Awards", date: TBC }
    ],
    scoring: [
      "Dynamic scoring: a challenge is worth less as more teams solve it (details TBC).",
      "Flag format TBC."
    ],
    prizes: [
      { place: "1st place", prize: TBC },
      { place: "2nd place", prize: TBC },
      { place: "3rd place", prize: TBC },
      { place: "First Blood bonus", prize: TBC }
    ],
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
    // { name: "Company", url: "https://...", logo: "assets/img/sponsors/company.png" }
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

  // The 4 key roles shown first on the committee board (team's wireframe)
  leads: [
    { name: TBC, role: "Event Director" },
    { name: TBC, role: "Deputy Director" },
    { name: TBC, role: "Technical and CTF Lead" },
    { name: TBC, role: "Outreach and Tour Lead" }
  ],

  // Top 10 questions. A draft until High Com picks the final 10.
  topFaq: [
    { q: "Who can join CodeVerse Undergraduate, and who can join CodeVerse Pre-U?", a: "CodeVerse Undergraduate is only for Universiti Malaya undergraduate students. CodeVerse Pre-U is open to Pre-U, matriculation and secondary school students." },
    { q: "Is there a registration fee?", a: "Answer TBC from High Com: fees, any deposit, and what participants get." },
    { q: "Do I need an account to register?", a: "No. Each series has its own form on this page, with no login." },
    { q: "Do I need to know how to code?", a: "Not for the Pre-U Explorer track, which is about ideas and design. The Builder track and the undergraduate events expect some coding. Details TBC from the Technical team." },
    { q: "How big can a team be?", a: "Workshop Tour teams have 4 people. Team sizes for the hackathons and the CTF are TBC from the Technical team." },
    { q: "What should students prepare for the Workshop Tour?", a: "Form a team of 4, bring a handphone, and bring at least one PC or laptop per team. The materials are in the Workshop Tour series." },
    { q: "Which schools does the Workshop Tour visit?", a: "Selangor, Penang, Johor and Pahang. The schools on the map are placeholders until Logistics confirms them." },
    { q: "When is the hackathon domain revealed?", a: "On 22 February 2027 (tentative). It unlocks in the Undergraduate series." },
    { q: "How do we submit our hackathon project?", a: "Use the project form in the Undergraduate series, with your GitHub repository link." },
    { q: "How can my company sponsor CodeVerse?", a: "See the sponsorship section for the deck and the enquiry form to the Sponsorship & PR team." }
  ],

  faq: {
    school: [
      { q: "Do I need an account to register?", a: "No. Registration is one form on this page, with no login." },
      { q: "Do I need to know how to code?", a: "Answer TBC from the Technical team." },
      { q: "Is it free?", a: "Answer TBC from PNP." },
      { q: "Which schools are on the Workshop Tour?", a: "The list will be in the Workshop Tour series once Logistics confirms it." },
      { q: "What should I bring to the workshop?", a: "See the preparation checklist in the Workshop Tour series." }
    ],
    uni: [
      { q: "Do I need an account to register?", a: "No. Registration is one form on this page, with no login." },
      { q: "When is the hackathon domain revealed?", a: "On 22 February 2027 (tentative). The Undergraduate series unlocks it then." },
      { q: "How do I submit my project?", a: "Use the project submission form in the Undergraduate series, with your GitHub repository link." },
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
        { id: "workshop", name: "Workshop Tour", blurb: "We visit secondary schools and Pre-U centres with a hands-on session on Computer Science and AI.", href: "series:tour" },
        { id: "school-hackathon", name: "Pre-U Hackathon", blurb: "A beginner-friendly mini hackathon with an Explorer and a Builder track, made for school and Pre-U students.", href: "series:preu" },
        { id: "bring", name: "What to bring", blurb: "The workshop guidelines: a team of 4, a handphone and one laptop per team.", href: "series:tour#bring" },
        { id: "schedule", name: "Schedule", blurb: "Tour stops, hackathon day and every date in one place.", href: "#schedule" },
        { id: "faq", name: "Questions", blurb: "Answers for students, parents and teachers.", href: "#faq" }
      ],
      words: [["Workshop Tour", "Pre-U Hackathon", "School", "Pre-U"], ["Computer Science", "AI in action", "Tech careers", "Build a game"], ["Sketch it", "Research it", "Build it with AI", "Show it"]]
    },
    uni: {
      label: "Undergrad",
      list: [
        { id: "uni-hackathon", name: "Undergrad Hackathon", blurb: "Teams build a working project around a domain that's revealed on 22 Feb (tentative).", href: "series:undergrad/hackathon" },
        { id: "ctf", name: "Internal CTF", blurb: "Security puzzles with hidden flags, plus a prep checklist and practice sites.", href: "series:undergrad/ctf" },
        { id: "reveal", name: "Domain reveal", blurb: "The hackathon domain unlocks in the Undergraduate series, with a countdown until then.", href: "series:undergrad/hackathon" },
        { id: "submit", name: "Submit a project", blurb: "One form per team with your GitHub repository and demo.", href: "series:undergrad/hackathon#submit" },
        { id: "schedule", name: "Schedule", blurb: "Every date, time and venue in one place.", href: "#schedule" }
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
