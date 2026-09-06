# Design sweep: text hierarchy

Scope: a quick pass over every section of `index.astro` to give the copy a
clear reading order, using shade, size, and weight. No layout or motion
changes. References: Brittany Chiang (brittanychiang.com) and Ilan Lenzner
(ilans.net).

---

## 1. What the references actually do

Both sites read as "calm" because they use a small, fixed set of text roles
and never improvise a new size. Pulled from their live CSS / markup.

### Brittany Chiang (Tailwind, Inter, slate palette)

| Role                    | Classes                                                                                   | Reads as                             |
| ----------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------ |
| Name (h1)               | `text-4xl sm:text-5xl font-bold tracking-tight text-slate-200`                            | brightest thing on the page          |
| Tagline (h2)            | `text-lg sm:text-xl font-medium tracking-tight text-slate-200`                            | same shade as the name, much smaller |
| Body                    | `text-slate-400` (page default), `text-sm leading-normal` inside entries                  | the resting tone                     |
| Inline emphasis in body | `font-medium text-slate-200`                                                              | pops because body is slate-400       |
| Section label (mobile)  | `text-sm font-bold uppercase tracking-widest text-slate-200`                              |                                      |
| Nav                     | `text-xs font-bold uppercase tracking-widest text-slate-500` → `text-slate-200` on active |                                      |
| Dates                   | `text-xs font-semibold uppercase tracking-wide text-slate-500`                            | quietest tier                        |
| Entry title (h3)        | `font-medium leading-snug text-slate-200` (base size, not large)                          |                                      |
| Entry secondary roles   | `text-slate-500`                                                                          |                                      |
| Tags                    | `rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300`       | only place teal appears at rest      |
| Hover                   | teal on title text + arrow; siblings drop to `opacity-50`                                 | hierarchy through interaction        |

Key takeaways: **three slate tiers** (200 / 400 / 500), **entry titles are
body-sized but brighter**, dates are the smallest and dimmest, and the accent
colour is reserved for tags and hover.

### Ilan Lenzner (hand-written CSS, Inter + JetBrains Mono + Instrument Serif)

Our tokens (`--ink #ededea`, `--ink-muted #a0a0a8`, `--ink-dim #80808a`,
`--accent #8a7bff`, `--accent-ink #b9afff`, `--line-strong #2e2e35`) are
literally the same values as his. The difference is in the mapping.

| Role              | His rule                                                                       |
| ----------------- | ------------------------------------------------------------------------------ |
| h1                | `clamp(44px, 7.4vw, 84px)`, 600, `-0.03em`, **`#fff`** (brighter than `--ink`) |
| Section title     | `clamp(34px, 4.6vw, 52px)`, 600, `-0.02em`, `#fff`                             |
| Case title        | `clamp(28px, 3vw, 38px)`, 600, `#fff`                                          |
| Hero description  | 18px, `--ink-muted`, lh 1.75; `strong { color: var(--ink); font-weight: 600 }` |
| Hero minor line   | 13px `--ink-dim`; links inside `--ink-muted` 600                               |
| Proof line        | mono 11.5px, `0.04em`, `--ink-dim`; separators coloured **`--line-strong`**    |
| Section label     | mono 12px, 500, `0.14em`, uppercase, `--ink-dim`; index in `--accent-ink`      |
| Case kicker       | mono 11.5px, 500, `0.12em`, uppercase, `--accent-ink`                          |
| Case body         | 15.5px `--ink-muted` lh 1.75                                                   |
| Case meta / stack | mono 11.5px `--ink-dim`                                                        |
| Plain link        | 13.5px 600 `--ink-muted` → `--ink` on hover                                    |
| Timeline role     | 17px 600 `#fff`                                                                |
| Timeline company  | 14px `--ink-muted`                                                             |
| Timeline dates    | mono 11.5px `--ink-dim`                                                        |
| Timeline impact   | 13.5px `--ink-dim` lh 1.75                                                     |
| Stat number       | serif 44px `--ink`; stat label mono 11px `--ink-dim`                           |
| Skill list        | mono 13px `--ink-muted`; `.skill.core` is `--ink` 500                          |
| Footer            | mono 11.5px `--ink-dim`                                                        |

Key takeaways: **four tiers, not three** (`#fff` titles, `--ink`, `--ink-muted`,
`--ink-dim`) plus `--line-strong` for separators. **Only two mono sizes**
(11.5px and 12–13px). Body copy gets inline `strong` in `--ink`. Anything
"meta" (dates, stack, proof) is mono + dim. Accent is index numerals,
kickers, and hover.

---

## 2. Audit of the current page

Pulled from `src/styles/foundation.css`. Problems, most important first.

1. **Headings and values share one shade.** `.section-title`,
   `.work-case__title`, `.about-role__title`, `dd` values, `.work-case__links a`,
   and `.contact-links a` are all `var(--ink)`. There is no "brightest" tier,
   so titles do not lead.
2. **Too many near-identical sizes.** Mono labels alone use 0.58, 0.62, 0.66,
   0.68, 0.70, 0.72, 0.78rem, 11.5px, and 14px. Body copy uses 0.92, 0.95,
   1.02, 1.05, 1.2rem. Ten steps that differ by a pixel read as no scale at all.
3. **`.section-label` is 14px while every sibling label is ~11px**, so the
   section label out-shouts the kickers and captions around it.
4. **No inline emphasis in body copy.** Hero blurb, about blurb, ledes, and
   role points are flat `--ink-muted` with nothing pulled forward.
5. **Timeline titles are display-sized** (`clamp(1.4rem, 2.5vw, 1.85rem)`,
   Outfit 600). They sit only one step below the section title, so the
   experience list feels like three more sections. Both references keep entry
   titles at body size and win with shade + weight instead.
6. **Accent is spread thin.** `--accent-ink` is used on `.idx`, org line,
   tab numerals, every spec icon box, card jump arrows, contact email, and the
   rail. When everything is lavender nothing is.
7. **Uppercase mono links compete with titles.** `.work-case__links a`,
   `.work-compact__label a`, and `.contact-links a` are `--ink` uppercase mono.
   References render links one tier below the body (`--ink-muted` 600) and
   brighten them on hover.
8. **Hero role line is the heaviest text after the name** (700, up to 2.15rem,
   `--ink`) while the blurb underneath is 1.2rem. The typewriter and the blurb
   fight. Ilan's equivalent is 18px muted body with `strong` phrases.
9. **Separators are text-coloured.** `.work-case__kicker .sep` is `--ink-dim`,
   the same as the label it separates. Ilan pushes separators to
   `--line-strong` so they vanish.
10. **Light theme has the same flat mapping**, so every fix must be checked
    with `html.light` too.

---

## 3. The system to install

### 3a. Four ink tiers

Add one token so titles can sit above body, and a name for separators.

```css
:root {
  --ink-bright: #ffffff; /* titles only */
  --ink: #ededea; /* values, strong, link hover, entry titles */
  --ink-muted: #a0a0a8; /* body copy, plain links */
  --ink-dim: #80808a; /* labels, dates, meta, captions */
  --ink-sep: var(--line-strong); /* · | / separators inside text */
}
html.light {
  --ink-bright: #0e0e12; /* one step darker than --ink #16161a */
  --ink-sep: var(--line-strong);
}
```

Rules:

- `--ink-bright` only on h1, `.section-title`, `.work-case__title`.
- `--ink` on entry titles (`h3`), `dd` values, inline `strong`, and hover
  state of any link.
- `--ink-muted` is the resting body colour and the resting colour of plain
  text links.
- `--ink-dim` for anything mono/uppercase/meta.
- `--accent-ink` at rest only on: `.idx` numerals, case kickers, the contact
  email, and tag pills. Everything else gets it on hover only.

### 3b. Type scale (replace the ad-hoc sizes)

| Token          | Value                                    | Font                                    | Used for                                                    |
| -------------- | ---------------------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| `--fs-display` | `clamp(2.85rem, 10vw + .4rem, 10.25rem)` | Outfit 700                              | hero name (unchanged)                                       |
| `--fs-h2`      | `clamp(2.1rem, 4vw, 3rem)`               | Outfit 600, `-0.02em`, lh 1.08          | `.section-title` (drop the `.work-head` override)           |
| `--fs-h3`      | `clamp(1.6rem, 2.6vw, 2.15rem)`          | Outfit 600, lh 1.1                      | `.work-case__title`                                         |
| `--fs-lede`    | `1.125rem` (18px)                        | Inter 400, lh 1.7                       | hero blurb, about blurb, case lede, contact lede            |
| `--fs-body`    | `0.9375rem` (15px)                       | Inter 400, lh 1.65                      | role points, case points, card description, footer bio      |
| `--fs-entry`   | `1.0625rem` (17px)                       | Inter 600                               | `.about-role__title`, `.work-card__head h3`, footer name    |
| `--fs-small`   | `0.8125rem` (13px)                       | Inter 400/600                           | company line, plain links, `dd` values in spec panels       |
| `--fs-mono`    | `0.75rem` (12px)                         | JetBrains Mono 500, `0.12em`, uppercase | section label, kickers, nav, spec `dt`, footer kickers      |
| `--fs-meta`    | `0.6875rem` (11px)                       | JetBrains Mono 400, `0.04em`            | dates, stack chips, clock, captions, footer bar, proof line |

Two mono sizes only. Everything at 0.58 / 0.62 / 0.66 / 0.68 / 0.70 / 0.72 /
0.78rem collapses into `--fs-mono` or `--fs-meta`.

### 3c. Shared utility rules

```css
.t-lede {
  font-size: var(--fs-lede);
  line-height: 1.7;
  color: var(--ink-muted);
}
.t-lede strong,
.t-body strong {
  color: var(--ink);
  font-weight: 600;
}
.t-body {
  font-size: var(--fs-body);
  line-height: 1.65;
  color: var(--ink-muted);
}
.t-mono {
  font: 500 var(--fs-mono)/1.4 var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-dim);
}
.t-meta {
  font: 400 var(--fs-meta)/1.5 var(--mono);
  letter-spacing: 0.04em;
  color: var(--ink-dim);
}
.t-link {
  font-size: var(--fs-small);
  font-weight: 600;
  color: var(--ink-muted);
}
.t-link:hover {
  color: var(--ink);
}
.t-sep {
  color: var(--ink-sep);
}
.tag {
  font: 500 var(--fs-meta)/1.4 var(--mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-ink);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  padding: 0.3em 0.7em;
  border-radius: 999px;
}
```

(Names are suggestions. Keep them as plain classes in `foundation.css`; no
Tailwind config change needed.)

---

## 4. Section-by-section sweep

Each item is a small CSS or markup change. "Copy" items are one-line edits to
the Astro files.

### Navbar (`Navbar.jsx`)

- `.site-nav__link` → `.t-mono`, rest `--ink-dim`, active `--ink`. Drop the
  compact-state size override (0.66rem) so links never change size.
- `.site-nav__name` stays `--ink`; `.site-nav__role` → `.t-meta`.
- Clock → `.t-meta`. It is ambient, not a nav item.

### Hero (`Hero.astro`, `HeroTypewriter.jsx`)

- Kicker `// 01 Hero` → `.t-mono` (currently 0.72rem).
- **Role line**: drop from 700 → 500, cap at `clamp(1.2rem, 2vw, 1.5rem)`,
  colour `--ink-muted` with the typed word in `--accent-ink`. It becomes a
  subtitle instead of a second headline. (Brittany's h2 is `text-xl
font-medium`, one tier under the name.)
- **Blurb** → `.t-lede` with two `<strong>` phrases:
  "Full-stack work in **React and Node**, from APIs to
  **high-frame-rate interfaces**". This is the single biggest hierarchy win
  on the page.
- **Add a proof line** under the actions in `.t-meta`, separators in
  `.t-sep`: `2+ yrs shipping · CKAD certified · Atlanta, GA`. Ilan's
  `.hero-proof` pattern; it gives the eye a quiet landing after the CTAs.
- `.site-hero__work` (Selected work link) → `.t-link` sized 0.95rem; chevron
  stays `--ink-dim`.
- `.site-hero__stack li` and the marquee → `.t-meta` (currently `--ink-muted`
  0.68rem; muted is too loud for a chip list).
- Corner label "Atlanta, GA" and "Scroll" → `.t-meta`.

### About (`About.astro`)

- `.section-label` → `.t-mono`. This alone fixes the 14px oddity.
- `.section-title` → `--ink-bright`, `--fs-h2`.
- `.about-identity__cap` → `.t-meta`.
- `.about-blurb` → `.t-lede` with `<strong>PERN/MERN</strong>` and
  `<strong>Kubernetes</strong>`.
- Spec panel: `dt` → `.t-mono` (11px is too small for a label next to an
  icon; 12px with tracking reads better), `dd` → `--fs-small` 600 `--ink`.
  Icon boxes: change rest colour to `--ink-dim`, `--accent-ink` on row hover.
- `.about-history__label` → `.t-mono`.
- **Timeline rework** (Brittany's entry pattern, Ilan's sizes):
  - `.about-role__title` → Inter, `--fs-entry`, 600, `--ink`. Not Outfit, not
    display-sized.
  - `.about-role__org` → `--fs-small`, Inter, `--ink-muted`. Remove accent;
    the accent line under every title was reading as a link.
  - `.about-role__dates` → `.t-meta`, keep uppercase, right-aligned in the
    head row. On mobile drop above the title (Brittany puts dates first).
  - `.about-role__points li` → `.t-body`. Optionally bold one phrase per
    role, e.g. "**Built and deployed the company site in Astro**".
  - Hover: title → `--accent-ink`, matching the card hover in Work.
- Skills carousel `.about-stack__item span` → `.t-meta`, icons stay 42% ink.
  Optional (Ilan's `.skill.core`): give React, Node, PostgreSQL, Kubernetes
  a `is-core` class that renders in `--ink`, so the carousel has a foreground.

### Work: featured cases (`ProjectCase.astro`, `ProjectFigure.jsx`)

- `.work-stack__caption` "MY STACK" → `.t-mono` (currently `--ink-muted`; it
  should sit with the other labels in `--ink-dim`).
- `.work-case__kicker` → `.t-mono`; the `.idx` stays `--accent-ink`, the
  `.sep` → `.t-sep`, the subtitle text `--ink-dim`.
- `.work-case__title` → `--ink-bright`, `--fs-h3`.
- `.work-case__lede` → `.t-lede`, one `<strong>` each:
  Chunk'd: "build in a **Three.js editor**"; Ecommerce: "**Stripe
  checkout**". Move the strong phrases into `projects.js` as small inline
  HTML or split fields; either is fine for two entries.
- Spec panel: same as About (`dt` mono dim, `dd` 13px 600 ink, icon boxes
  dim at rest).
- `.work-case__points li` → `.t-body`.
- `.work-case__stack li` → `.tag` pills (Brittany's `bg-teal-400/10
text-teal-300`). This is the one place accent shows at rest in the case,
  and it separates "stack" from "meta" visually.
- `.work-case__links a` → `.t-link` in sentence case with the arrow icon.
  Drop uppercase; keep the underline-on-hover. "Live soon" → `.t-meta`.
- Tabs `01 Preview / 02 Figure` → `.t-meta`; selected → `--ink`.
- Preview veil kicker → `.t-meta`; veil title → Outfit `--fs-entry`.

### Work: compact cards (`ProjectCard.astro`)

- "View all Projects" → `.t-link` (sentence case, arrow, hover `--ink`).
- `h3` → Inter `--fs-entry` 600 `--ink` (drop Outfit; cards are entries, not
  sections). Hover → `--accent-ink`.
- `p` → `.t-body`.
- `.work-card__stack li` → `.tag`.
- Jump arrow → `--ink-dim` at rest, `--accent-ink` on card hover.
- Optional (Brittany): on `.work-compact:hover`, non-hovered cards drop to
  `opacity: .55`. Cheap, and makes the hovered card the obvious focal point.

### Contact (`Contact.astro`)

- `.section-title` → `--ink-bright`, `--fs-h2`.
- `.contact-lede` → `.t-lede`, `<strong>Email is the fastest way
through</strong>`.
- Email address stays Outfit + `--accent-ink`: it is the one intentional
  accent focal in this section. Copy button → `.t-meta` with a hairline
  border, hover `--ink`.
- `.contact-links a` → `.t-link`, sentence case, arrow icon. Three
  uppercase-mono links in `--ink` currently outrank the lede.
- Availability panel: same spec treatment; `Status: Open to opportunities`
  `dd` → `--ok` to echo the hero pill (Ilan's `.contact-status`).

### Footer (`Footer.astro`)

- `.site-footer__name` → Inter `--fs-entry` 600 `--ink` (not Outfit
  uppercase; the footer should not carry a heading).
- `.site-footer__role`, `.site-footer__kicker`, `.site-footer__stack li`,
  `.site-footer__top`, `.site-footer__bar` → `.t-meta`. The whole footer is
  meta, like Ilan's `footer p`.
- `.site-footer__bio` → `.t-body`.
- Nav links → `--fs-small` `--ink-muted`, `.idx` accent, hover `--ink`.

### Rails and chrome

- `.scroll-rail__dot`, `.social-sidebar`, `.site-hero__frame-label` →
  `.t-meta`. Active rail item `--accent-ink` as today.

---

## 5. Order of work

1. **Tokens + utilities** in `foundation.css` (section 3). ~30 lines. Nothing
   visible changes yet.
2. **Section label / title / kicker pass**: `.section-label`, `.section-title`,
   `.work-case__kicker`, `.work-case__title`, hero kicker. Fixes items 1 and 3
   from the audit in one go.
3. **Body + lede pass**: apply `.t-lede` / `.t-body` and add the `<strong>`
   phrases listed above (hero, about, two ledes, contact).
4. **Meta pass**: every remaining mono rule → `.t-mono` or `.t-meta`. Delete
   the per-class `font-size` lines as you go so the old sizes cannot creep back.
5. **Entries**: timeline titles, card titles, footer name → `--fs-entry`
   Inter. Tags → `.tag`. Links → `.t-link`.
6. **Accent audit**: grep `accent-ink` in `foundation.css`; anything not on
   the allow-list in 3a moves to a hover state.
7. **Verify**
   - Toggle `html.light`; check `--ink-bright` and `.tag` tint on the cream
     background. Tag background may need 16% instead of 12% in light.
   - Contrast: `--ink-dim #80808a` on `#0b0b0d` is ~4.6:1, fine at 11px
     mono 500 but not at 400. Keep `.t-meta` at 500 if it fails a squint test.
   - 375px width: hero role line and timeline head row (dates above title).
   - Reduced motion still shows decrypt headings in the new colours
     (`.decrypted-text__char.is-encrypted` uses `currentColor`, so it will).

Rough effort: steps 1–4 are an afternoon; 5–7 a second session.

---

## 6. Optional, after the sweep

- **Serif italic for the emphasised word** in section titles. Ilan uses
  Instrument Serif at `1.06em` for the `em`; ours is Inter italic 400, which
  reads as a lighter weight rather than a deliberate voice change. One
  font-face and one rule.
- **Sibling dimming on hover** for the timeline (Brittany's
  `group-hover/list:opacity-50`).
- **Stat block** in About: `2+` / `CKAD` / `Atlanta` as Ilan's
  `.stat-number` (serif 44px ink) over `.stat-label` (meta). Would replace
  the icon spec panel with something with more contrast between number and
  label.
- **Skill "core" tier** in the carousel, as noted under About.
