# Portfolio Site — Build Plan

**Owner:** Rohith Anand (`lemonredwood`) · **Created:** 2026-07-09
**Execution model:** Fable 5 orchestrates · Opus 4.8 writes the code
**Status:** In build — all §9 items resolved 2026-07-09; Phase 0 dispatched

---

## 1. Goal & locked decisions

A personal portfolio site for Rohith Anand.

| Decision | Choice |
|---|---|
| Aesthetic | **Dark techy** — near-black, glowing accents, terminal motifs |
| Stack | **Next.js 15** (App Router) + TypeScript + Tailwind CSS |
| Hosting | **Vercel** (auto-deploy from GitHub `main`) |
| Sections | Hero · About + Skills · Experience · Projects · Contact |
| Repo root | `~/Projects/portfolio/` (this folder becomes the Next.js app + git repo) |

> **2026-12-16:** the aesthetic, sections and type above were replaced by the
> night-metro redesign. See §11.

This `docs/` folder is intentionally the only content here — `create-next-app`
whitelists `docs/` in an otherwise-empty directory, so Phase 0 scaffolds in place.

---

## 2. Content inventory (source of truth: `~/Downloads/Resume.pdf`, July 2026)

### Identity
- **Rohith Anand** — AI Research Associate @ Stryker Global Technology Center (SGTC), Bangalore
- BTech CS, spec. AI/ML @ VIT Chennai, CGPA 8.96, Sept 2022 – July 2026
- Email `anandro@tcd.ie` · GitHub `lemonredwood` · LinkedIn `linkedin.com/in/lemonredwood`
- LeetCode `leetcode.com/u/lemonredwood` · Kaggle slug assumed `lemonredwood` (verify at QA)
- **Hero tagline (final):** *"I build ML systems that ship — deep learning, computer vision, and NLP, from research to production."* — general ML framing, do **not** pitch healthcare-only.
- **Phone number (updated 2026-12-16):** fine to show on the site and in the downloadable
  resume PDF. This replaces the original no-phone rule; the phone checks in §6, §7 and §9 Q7
  are retired.
- **Contact email (2026-12-16):** use the TCD address `anandro@tcd.ie` everywhere.

### Experience — Stryker SGTC, AI Research Associate (Feb 2025 – Present)
Three workstreams, rendered as sub-cards under one role:
1. **Battery Prognostics (Li-ion health forecasting)** — Physics-Informed Neural
   Networks in PyTorch with electrochemical constraints; **0.0301 MAE** on RUL
   prediction; regression/polynomial-fit lifecycle analysis.
2. **Procuity (pressure-injury reduction)** — owned ML pipeline inception →
   feasibility exit; sensor-based pose estimation + ensemble of 4 deep models +
   CatBoost, **96.24% posture-classification accuracy**; 75+ spatial/temporal/
   respiratory features via dual-window processing.
3. **Hospital Status Automation & Archer** — orchestrated large-scale biomedical
   data annotation; high-fidelity CV dataset of live surgical workflows.

### Projects (showcase order)
1. **The Grind** — live multiplayer LeetCode tracker. Supabase realtime,
   GitHub Pages. Repo `lemonredwood/the-grind`. **Deployed + live** → featured
   first with a `LIVE` badge → `https://lemonredwood.github.io/the-grind/`.
2. **DraupECHO** — real-time audio danger detection (Intel GenAI Hackathon).
   AssemblyAI STT + HF Transformers emotion/tone classification (**93.4%**),
   keyword risk pipelines, Twilio + geolocation emergency alerts.
3. **Spatial Speak** — voice assistant for space-agriculture research (Cosmonova
   Hackathon). Next.js + Python, AssemblyAI, **RAG with LLaMA 3 8B via Ollama**
   over NASA/Scholar datasets.

### Achievements / badges
Kaggle **Expert** · **400+** LeetCode solved · 2nd runner-up Hacktomania (IEEE
COMPSOC) · 4 hackathons (Cosmonova, Intel GenAI, Brighter India, V-Strykathon)

### Skills (grouped for the grid)
- **Languages:** Python, Java, Kotlin, C/C++, SQL
- **ML/DL:** PyTorch, TensorFlow, Keras, scikit-learn, XGBoost, OpenCV
- **Domains:** Computer Vision, NLP, Explainable AI, Deep Learning
- **Other:** Android dev, MySQL, front-end web

### Certificates
Android Dev Masterclass (Udemy, 2024) · ML Specialization (DeepLearning.AI,
2024) · DL Fundamentals (NVIDIA, 2024)

### Education + societies (compact footer-adjacent section)
VIT Chennai (as above); DPS Nalco. Microsoft Innovators Club (competitive
programming), Ops Lead Hindi Literary Association, AR/VR Club, Linux Club.

---

## 3. Design direction — "dark techy"

> **Superseded 2026-12-16** by §11 (night metro). Kept for the record.

- **Palette:** bg `#0A0E14`, raised surface `#10151F`, border `#1F2733`,
  text `#E6EDF3`, muted `#8B949E`, accent **electric cyan `#22D3EE`** with glow
  (`box-shadow` halos on hover/focus). Dark-only in v1 — commit to the aesthetic.
- **Type:** Geist Sans for body, **Geist Mono** for section labels, tags, and
  the hero terminal (both via `next/font`, zero external requests).
- **Motifs:** hero rendered as a terminal window (`$ whoami` → typed tagline,
  blinking block cursor); numbered mono section labels (`01 // about`);
  subtle background grid; scanline-thin section dividers; tech tags as
  mono chips; glowing card borders on hover.
- **Motion:** CSS-first — typing effect, scroll-reveal via one small
  IntersectionObserver hook. **`prefers-reduced-motion` fully honored**
  (typing renders instantly, reveals become static). No animation libraries.
- **A11y:** WCAG AA contrast on every text/bg pair, visible focus rings,
  semantic landmarks, keyboard-navigable throughout.

---

## 4. Technical architecture

> The component list below is from v1. §11 has the current one.

```
portfolio/                     ← repo root, Next.js app root
├── docs/PLAN.md               ← this file (ships with repo)
├── app/
│   ├── layout.tsx             ← fonts, metadata, JSON-LD Person schema
│   ├── page.tsx               ← composes all sections (single page, anchors)
│   ├── globals.css            ← design tokens as CSS vars + Tailwind
│   ├── opengraph-image.tsx    ← generated OG card (terminal-styled)
│   ├── sitemap.ts / robots.ts
├── components/
│   ├── nav.tsx                ← sticky, anchor links, active-section highlight
│   ├── section.tsx            ← shared shell (numbered mono label)
│   ├── hero.tsx  about.tsx  skills.tsx
│   ├── experience.tsx  projects.tsx  contact.tsx
│   └── hooks/use-in-view.ts  use-typing.ts
├── content/
│   ├── types.ts               ← Profile/Role/Project interfaces
│   └── profile.ts             ← ALL site copy, populated from §2
└── public/resume.pdf          ← downloadable resume
```

Principles:
- **Content lives only in `content/profile.ts`** — components never hard-code
  copy; future edits touch one typed file.
- No CMS, no DB, no env vars. Static-first; Vercel builds on push to `main`.
- SEO: Metadata API, generated OG image, sitemap, robots, JSON-LD `Person`.

---

## 5. Orchestration model — Fable 5 × Opus 4.8

**Fable 5 (orchestrator, this session):**
- Decomposes phases into self-contained task briefs; spawns workers via the
  Agent tool with **`model: "opus"`** (→ Opus 4.8).
- Reviews every worker diff before the next phase; runs build/lint/verify;
  resolves integration issues; talks to Rohith; owns all git/deploy gates.
- Never lets a worker commit, push, or deploy.

**Opus 4.8 (workers):** one per task brief; codes exactly the brief's scope;
reports files created + how acceptance criteria were verified.

**Rules of engagement**
1. Sequential phases; parallel workers only when file sets are disjoint (Phase 2).
2. Every brief carries: scope, files owned, design tokens, acceptance criteria,
   and "do not touch" list.
3. Worker output is reviewed + build-tested by Fable 5 before merge into the
   next phase's baseline.
4. Deploy requires Rohith's explicit OK (matches existing push-to-main-after-
   confirmation workflow).

**Worker brief template**
```md
## Task: <name>            ## Model: opus
**Own these files:** <paths>   **Do not touch:** <paths>
**Context:** stack, tokens (§3), data model (content/types.ts)
**Build:** <exact requirements>
**Acceptance:** `npm run build` clean · no placeholder copy ·
responsive 360–1440px · reduced-motion honored · report back file list + notes
```

> ⚙️ Session-model gotcha: `/model` set Fable 5 as the default, but
> `.claude/settings.json` pins **Opus 4.8 on restart**. To keep Fable 5 as
> orchestrator across restarts, update the `model` pin in settings.json
> (or re-run `/model claude-fable-5` per session).

---

## 6. Phase plan

| # | Phase | Owner | Deliverable |
|---|---|---|---|
| 0 | Scaffold & theme | Opus W0 | create-next-app (TS/Tailwind/App Router) in repo root; Geist fonts; §3 tokens in `globals.css`; dark `<html>`; nav + empty section shells. **AC:** clean build, dark page renders. |
| 1 | Content model | Opus W1 | `content/types.ts` + `profile.ts` fully populated from §2 verbatim. **AC:** typecheck passes, zero placeholders. *(The original "phone number absent" check was retired 2026-12-16.)* |
| 2a | Hero/About/Skills | Opus W2a ∥ | Terminal hero with typing tagline, About, Skills grid. Files disjoint from W2b. |
| 2b | Exp/Projects/Contact | Opus W2b ∥ | Experience timeline (3 Stryker sub-cards), Projects grid (The Grind first, LIVE badge), Contact + footer. **AC (both):** real content renders, anchors work, responsive. |
| 3 | Polish & SEO | Opus W3 | Scroll-reveal, hover glows, grid bg, focus states; metadata + OG image + sitemap + robots + JSON-LD; `public/resume.pdf` + download button. **AC:** Lighthouse ≥95 all four categories (mobile). |
| 4 | QA & review | **Fable 5** | `/code-review` on full diff; verify pass (drive the real site); §7 checklist; fix-ups as micro-briefs to Opus. |
| 5 | Ship | **Fable 5** + Rohith | git init → push → Vercel → live. Runbook in §8. |

Estimated: one focused session for Phases 0–3, then QA + ship.

---

## 7. QA checklist (Phase 4 gate)

- [ ] `npm run build` — zero errors/warnings that matter
- [ ] Lighthouse mobile ≥95: Performance / Accessibility / Best Practices / SEO
- [ ] Responsive at 360 / 768 / 1024 / 1440 px — no horizontal scroll
- [ ] Keyboard-only pass: nav, anchors, all links reachable, focus visible
- [ ] `prefers-reduced-motion`: no typing animation, no reveals, content intact
- [ ] Every external link resolves (The Grind live, repos, LinkedIn, Kaggle, LeetCode)
- [ ] Resume PDF downloads (a phone number in it is fine, see §2 Identity)
- [ ] OG image renders (check via social-preview tool)
- [ ] Favicon + tab title correct

---

## 8. Deployment runbook (Phase 5)

Constraint from setup: **no `gh` CLI/token locally; SSH auth works.**

1. Rohith creates an empty repo `lemonredwood/portfolio` on github.com
   (no README — keeps first push clean).
2. Fable 5: `git init && git add -A && git commit` → remote
   `git@github.com:lemonredwood/portfolio.git` → push `main`
   (after explicit OK, per existing workflow).
3. Rohith imports the repo at vercel.com/new (one-time GitHub OAuth; framework
   auto-detected). Alternative: `npx vercel login` + `npx vercel --prod` via
   `!` command in-session.
4. Smoke test the `*.vercel.app` URL against §7.
5. Optional: attach custom domain (§9 Q6); Vercel handles DNS + TLS.
6. Ongoing: every push to `main` auto-deploys — same confirm-then-push
   convention as The Grind.

---

## 9. Decisions from Rohith — resolved 2026-07-09

1. **LinkedIn:** `https://www.linkedin.com/in/lemonredwood`
2. **The Grind live URL:** `https://lemonredwood.github.io/the-grind/`
3. **Headshot:** text-only v1 (no photo).
4. **Tagline (final):** *"I build ML systems that ship — deep learning,
   computer vision, and NLP, from research to production."*
   Rohith's direction: general ML-systems positioning, **not** healthcare-limited.
5. **Profile links:** yes to both — `leetcode.com/u/lemonredwood` +
   Kaggle (`kaggle.com/therohithanand`, verified 200).
6. **Domain:** ship on the Vercel URL; custom domain later.
7. **Resume PDF:** generate a phone-free version for the download button;
   Rohith reviews it before ship. **Superseded 2026-12-16:** Rohith is fine with the
   phone number appearing on the site and in the PDF.

---

## 10. Risks & notes

- **Vercel account** — needed at Phase 5; if none exists, sign up with GitHub (free Hobby tier).
- **create-next-app drift** — pin behavior by passing explicit flags
  (`--ts --tailwind --app --eslint --no-src-dir --import-alias "@/*"`).
- **Scope discipline** — v1 is a single page + PDF. Blog, dark/light toggle,
  i18n, CMS: all explicitly out of scope until v1 is live. (v1 is live; a
  Night/Paper toggle shipped with the §11 redesign.)
- Plan doc ships with the repo (`docs/PLAN.md`) as living documentation;
  update it as decisions land.

---

## 11. Redesign: night metro (2026-12-16)

Replaces the "dark techy" direction in §3. Chosen from three mockups (refined
dark, metro map, 3D avatar hub). The metro map won, made darker because the
first light version felt too bright.

- **Idea:** the page is a metro map. The career is the white main line
  (VIT → Stryker → Trinity), and each area of work is a coloured branch:
  red = machine learning, amber = search & NLP, blue = LLM evaluation,
  green = data engineering. The map, project rows and skill groups all use
  the same line colours.
- **Themes:** Night (default) and Paper (warm off-white, never pure white).
  The sun/moon button in the nav switches them, and the choice is saved in
  `localStorage` under `theme`. An inline script in `app/layout.tsx` applies
  it before first paint, so there's no flash. Tokens are in
  `app/globals.css`. Every text/background pair meets WCAG AA in both themes
  (lowest is about 4.6:1).
- **Type:** Figtree via `next/font/google`, self-hosted at build. The root
  font size grows with the window (16–21px), so the page doesn't look small
  on large screens.
- **Sections:** hero with the career map → Selected work (three featured rows,
  each with a headline number, then three smaller cards) → Experience (a rail
  that fills as you scroll) → Skills (each group says where it was used) →
  Contact ("Let's talk.") → footer with Education, Recognition,
  Certifications, Volunteering and Societies.
- **Motion:** the map draws itself on load (lines, stations, labels, then a
  train runs to "Next stop"), metric numbers count up, the experience rail
  fills on scroll, and hovering a line dims the others. Built with CSS, SMIL
  and two small client components, with no animation library. Everything is
  visible without JavaScript, with `prefers-reduced-motion` (fully drawn,
  nothing moving, no train) and in print.
- **Small screens:** the map keeps a readable size and scrolls sideways inside
  its own focusable region instead of shrinking. The nav links move to a
  second row.
- **Content model:** all copy still lives in `content/profile.ts`. New fields:
  `lines` (branch names), `map` (map labels), `contact`, `recognition`, and
  per-project `line`, `metric` and `featured`, plus per-workstream `metric`.
  Removed: `status`, `highlights`, `focusAreas`, `about` and `timeline`, since
  the map replaces them. The old About, Journey, Projects, Section and
  looping-GIF components were deleted (they're in git history).
- **Hero copy** (`headline`, `role`, `tagline`, `intro`) is a worked example,
  to be rewritten by Rohith.
- **Structured data:** `jobTitle` follows the headline, Stryker is no longer
  listed as a current employer (`worksFor` removed), and Trinity is the
  current `affiliation`.
- **Favicon and share card** are redrawn in the metro style.
- **Visuals (added the same day):**
  - The current station on the map holds Rohith's illustrated portrait
    (`content/portrait.jpg`, cropped from Rohith's avatar image) under a "You are
    here" tag, with the branches leaving from under it. It turns towards the
    mouse, and on narrow screens the map scrolls itself to it.
  - Each featured project has a small chart under its metric, built from real
    numbers or the real design: Lucene's five scores from its README, ClinJudge's
    16-variant design, and TenderLens's pipeline as a mini metro line (planned
    stops dashed).
  - ProCuity has a distribution-shift schematic that slides into place when
    the experience rail reaches it. It is labelled as a schematic; both
    accuracies are measured.
  - The hero top has more colour: a metro line in the four line colours draws
    itself under the name, and a station departure board (amber letters on
    black, live Dublin time) shows availability. Its letters flip into place on
    load. The `intro` paragraph moved below the map, so the top reads at a
    glance.
  - The board has visible column headings (time, destination, status) and
    small print under each departure: 2027 internships, boarding now,
    "calling at" the four lines (in their colours); full-time roles from Sep
    2027, on time, with a Stamp 1G tag and note. An "Enquiries" line gives the
    email. Everything on it lives in `profile.departures`.
  - The portrait looks around. Once its picture loads, a WebGL copy
    (`portrait-gl.ts`) turns the face towards a gaze point by warping the
    picture over a hand-placed depth model (head dome, face, eyes, shoulders;
    re-measure it if `content/portrait.jpg` changes). The gaze follows the
    pointer over the map and returns ahead when it leaves; once, after it pops
    in, it glances round the map by itself (phones too). Reduced motion and
    print show the plain picture.
- **Bottom of the page (added the same day):**
  - The contact section shows a terminus beside the heading: the career line
    and the four project lines run in from the left, bundle together and stop
    at "Dublin, 2027" (`profile.contact.terminus`) as a train pulls in. It draws
    when it scrolls into view and is drawn finished otherwise.
  - Each footer column sits under a run of line with a station, in the order
    of the name line (white, red, amber, blue, green), with headings to match.
    Where the browser supports scroll-driven animation, each run draws itself
    as it scrolls in. The colophon gains the favicon mark and a "Back to the
    start" link.
- **Components:** `nav`, `theme-toggle`, `hero`, `departures` (the board),
  `metro-map`, `portrait` (+ `portrait-gl.ts`), `work`, `project-visual`,
  `experience`, `shift-figure`, `track` (scroll rail), `skills`, `contact`,
  `terminus`, `footer`, `count-up`, `reveal`, `json-ld`, `lines.ts` (line
  colours), and `hooks/use-in-view.ts`.
