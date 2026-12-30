# CodeVerse 2027 website (React + TypeScript + GSAP)

The CodeVerse 2027 event site for FSKTM, Universiti Malaya, built with
React 18, TypeScript, Vite, GSAP (ScrollTrigger and SplitText) and Three.js.

## Run it

```bash
npm install
npm run dev            # local preview at http://localhost:5173
npm run build          # production build in dist/
npm run build:preview  # build that runs from any folder (used for GitHub Pages)
```

## Where things are

- `src/data/content.ts`: every date, link, stop, FAQ and name on the site.
  Departments' updates go here. `null` or `"TBC"` shows as a TBC label.
- The site is one page in the team's 8 sections, in `src/pages/Home.tsx`:
  1. About: hero with the logo, Byte and a swipeable countdown for each series,
     then the intro, photo strip, event list, venue, topics and numbers.
  2. Role survey. 3. Series window. 4. Full timeline that scrolls sideways and
  opens at today's date, then the master timeline, event posters and
  announcements. 5. Sponsorship: the deck until `dates.sponsorClose`, then the
  sponsor logos. 6. Committee board: 4 key roles, with every department folded
  away. 7. Top 10 FAQs (`topFaq`). 8. Contact: Instagram, the closing call and
  the footer. The header links jump to each section.
- `src/components/Sections.tsx`: the countdown carousel, the group counter above
  each form, the full timeline and the committee board.
- `src/components/SeriesWindow.tsx`: the role survey and the series window. It
  shows 3 floating buttons until a role or a button is picked, then opens that
  series. The side tab bar keeps the 3 series in a fixed order and marks the open one. Undergraduate has Hackathon and CTF
  tabs, Pre-U has the Explorer and Builder track picker, and Workshop Tour has the 4-state route map.
  `src/lib/series.tsx` holds which series is open, and `Go` links open one from
  anywhere on the page (`series:tour#map`, `series:undergrad/ctf`).
- `src/components/Forms.tsx`: the registration and project forms.
- `src/components/`: header, footer and shared pieces, the 3D planet
  (`Planet.tsx`, built in `src/lib/planet.ts`) and the tour map (`TourMap.tsx`).
- `src/lib/audience.tsx`: the School / Pre-U and Undergrad switch. The stylesheet
  hides any block marked `data-for="school"` or `data-for="uni"` for the other version.
- `src/styles/onepage.css`: the survey, the series window and the other one-page parts.
- `src/styles/site.css`: the layout and the colour and font tokens at the top.
  `src/styles/motion.css` turns off older CSS transitions where GSAP now does the
  moving. `src/styles/ci.css` is the CodeVerse brand layer from CND.

## Brand (CND's corporate identity)

- Colours: Void Purple `#12061F`, Electric Violet `#7B2FF7`, Ghost Lilac `#EDE6FF`,
  Hot Magenta `#FF2EC4`, Neon Mint `#5CE1B9`, used roughly 60/20/10/6/4 as in the
  guide's suggested usage ratio.
- Fonts: titles Jersey 10, labels Bebas Neue (subtext 1), body text Adirek Sans
  (subtext 2). Adirek Sans isn't on Google Fonts, so Barlow Semi Condensed stands
  in. To use the real font, put its files in `public/fonts/`, add an `@font-face`
  for "Adirek Sans" at the top of `ci.css`, and it takes over by itself.
- Theme: glitching hero title, headings that decode like terminal text, a warped
  grid under the titles, a wireframe shell and floating wireframe pieces around
  the planet, terminal-style labels, and broken pixel corners on picture tiles.
- Byte, the mascot: the hero and each series have a 3D Byte (`src/lib/byte3d.ts`, Three.js)
  made from CND's own drawings, so it looks exactly like the art. Each drawing is
  raised into a relief by a depth map (`src/assets/img/byte/depth/`, made with
  `python3 scripts/byte-depth.py`), with a darker back so it has thickness when it
  turns. Byte bobs, sways and turns gently on its own, dragging turns it and a tap makes it jump.
  Each series uses the drawing that matches its pose. The flat drawings are used
  everywhere else: the role survey, the questions and closing sections, and
  the forms' "Not sent" result. They also show until the 3D version loads, or if
  a browser has no WebGL. If CND sends new poses, drop them in
  `src/assets/img/byte/` and rerun the script.
- Logo: CND's logo is in the header, the footer and the favicon.

## Motion (GSAP)

- Big headings appear letter by letter (SplitText + ScrollTrigger), in `Layout.tsx`.
- Hero opening sequence, photo strip pop-ins and drift, event list and team list
  that follow the scroll, venue picture opening, gallery pop-ins and the scrolling
  words that speed up with scrolling, in `pages/Home.tsx`.
- The tour route draws leg by leg in `components/TourMap.tsx`.
- The purple glow under the mouse uses `gsap.quickTo`, in `Layout.tsx`.
- Everything respects the visitor's "reduce motion" setting.

## Adding things

- A tour stop: add it to `workshops` in `content.ts` (with longitude and latitude).
  It appears as a station in the Workshop Tour series and on the map by itself.
- A team photo: add `photo: "/img/team/technical.jpg"` to that department in
  `committee` and put the file in `public/img/team/`.
- A sponsor: add `{ name, url, logo }` to `sponsors`.

## Hosting

The site is on GitHub Pages at https://ayman-beep.github.io/codeverse-2027/.
`.github/workflows/pages.yml` builds it with `npm run build:preview` and deploys
it on every push to `main` (Settings > Pages > Source must be GitHub Actions).
The site is one page, so it needs no server setup. To take the site down, turn Pages off in Settings or delete the repo.

`netlify.toml` is kept for another host: it builds with `npm run build` and serves `dist/`.

## Still placeholder

Dates other than the tentative 20 Feb to 27 Mar and 22 Feb domain reveal, schools,
speakers, judges, prizes, sponsors, committee names and photos, social links,
event posters and the Adirek Sans font file. The forms don't send anywhere yet; they show
what they would send.
