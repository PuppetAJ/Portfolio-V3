# Organization sweep

Audit of repo layout, `src/components`, and ignore rules. Ordered by whether
it can actually break something.

---

## 1. Fix now: favicon will 404 in production

Git tracks the favicon under a **capitalized** directory:

```
public/resources/Favicon/favicon.ico     <- what git has
/resources/favicon/favicon.ico           <- what Layout.astro requests
```

macOS has a case-insensitive filesystem, so this resolves locally and looks
fine. Vercel, Netlify, Cloudflare Pages, and any Linux CI check out
`Favicon/` literally and the request 404s. The new `favicon.svg` was added
under lowercase `favicon/`, so the two now disagree inside one directory.

The same capitalization exists on `public/resources/Fonts/` (tracked, though
those files are already deleted on disk).

Fix, using a two-step rename so git records the case change:

```sh
git mv public/resources/Favicon public/resources/favicon-tmp
git mv public/resources/favicon-tmp public/resources/favicon
```

Then normalize the whole tree to lowercase. Current casing is mixed:
`Favicon`, `Fonts`, `icons`, `images`, `resume`. Pick lowercase everywhere and
add it to the README as a convention.

**Also missing:** `Layout.astro` has no `og:image`, `twitter:card`, or
`canonical` tag. The tracked `images/preview.png` looks like it was the
intended OG image and is now deleted on disk. Either restore it and wire up
the tags, or drop the file for good. Right now the link preview on LinkedIn
or Slack will be blank.

---

## 2. `.gitignore` review

### What is already correct

- `.DS_Store` is ignored, and **no `.DS_Store` is tracked**. Confirmed clean.
  Five exist on disk (root, `public/`, `public/resources/`, and two under
  `dist/`); all correctly ignored.
- `dist/`, `.astro/`, `node_modules/`, `.idea/` all covered.
- The resume negation works. I verified with `git check-ignore` that
  `public/resources/resume/adrian-jimenez-resume.pdf` is **not** ignored and
  will commit normally. The `*.pdf` blanket rule plus the two `!` lines
  behave as intended.

### There is only one `.gitignore` in the repo

No nested ones, no `core.excludesfile` set globally, and `.git/info/exclude`
is untouched boilerplate. So this single file is the whole story.

### Gaps to add

```gitignore
# environment variables  (replaces the two existing .env lines)
.env
.env.*
!.env.example

# host / deploy caches
.vercel
.netlify
.cache/
.output/

# editor + os strays
*.local
Thumbs.db
*.swp
.DS_Store?

# agent tooling
.claude/
```

Notes on each:

- The current rules only cover `.env` and `.env.production`. A `.env.local`
  or `.env.development` would be committed today. `.env.*` with an
  `!.env.example` negation is the safer shape.
- `.vercel` and `.netlify` appear the first time you link the project to a
  host and contain project IDs. Worth pre-empting.
- `.claude/` does not exist yet, but will the moment anyone adds project
  agent config.

### Keep `.vscode/` tracked

All four files are genuine shared config: the Astro extension
recommendation, a dev-server launch target, ESLint validation for `.astro`,
and pnpm task definitions. That is the case where committing `.vscode/` is
correct. Leave it.

---

## 3. Dead assets to delete

Cross-referenced every file in `public/` against `src/`.

**On disk, referenced nowhere:**

```
public/resources/images/blog.webp
public/resources/images/jate.webp
public/resources/images/roade.webp
public/resources/images/runbuddy.webp
public/resources/images/profile-placeholder.svg
public/resources/icons/desktop.svg
public/resources/icons/figma-logo.svg
public/resources/icons/layers.svg
```

The four `.webp` files are project screenshots from the 2024 portfolio whose
entries no longer exist in `projects.js`. The three SVG icons predate the
switch to `react-icons`. The placeholder is superseded by `profile.png`.

**Tracked but already deleted on disk** (the deletions just need committing):
the nine `Fonts/*.woff2` files, `icons/email.svg`, `icons/github-logo.svg`,
`icons/linkedin-logo.svg`, and `images/preview.png`. Fonts now come from
Google Fonts in `Layout.astro`, and the social icons come from `react-icons`,
so those removals are correct.

**No dead components.** I checked every file in `src/components` for imports;
all 27 are reachable from `index.astro`. `Topography.jsx` is only reachable
through `HeroTopography.jsx`, which is the intended wrapper, not an orphan.

---

## 4. `src/components` — the part that bothers you

You are right that it feels off. Twenty-five files sit flat in one directory
and they are four genuinely different kinds of thing:

| Kind              | Files                                                                                                                                                                 | Why it is different                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Page sections     | `Hero`, `About`, `Projects`, `Contact`, `Footer`                                                                                                                      | rendered directly by `index.astro`, one per `<section>` |
| Section internals | `HeroClock`, `HeroSocials`, `HeroTypewriter`, `HeroStackMarquee`, `HeroTopography`, `ProjectCard`, `ProjectCase`, `ProjectFigure`, `ProjectDiagram`, `SkillsCarousel` | only ever used by one parent section                    |
| Site chrome       | `Navbar`, `SocialSidebar`, `ScrollRail`, `TargetCursor`                                                                                                               | live outside any section, persist across the page       |
| Vendored effects  | `Topography` (479 lines), `ui/background-beams`, `ui/decrypted-text`, `CloseBeams`                                                                                    | ported from React Bits / Aceternity, not your code      |
| Primitives        | `ui/sheet`, `SectionLabel`, `SectionTitle`, `DecryptHeading`                                                                                                          | reused across sections                                  |

The `Hero*` and `Project*` prefixes are doing the job a folder should do.
That prefix-as-namespace pattern is the tell that the directory wants
subdirectories.

### Proposed layout

```
src/
├── components/
│   ├── sections/          # one folder per page section
│   │   ├── Hero.astro
│   │   ├── Hero/
│   │   │   ├── Clock.jsx
│   │   │   ├── Socials.jsx
│   │   │   ├── StackMarquee.jsx
│   │   │   ├── Topography.jsx       # the theme-aware wrapper
│   │   │   └── Typewriter.jsx
│   │   ├── About.astro
│   │   ├── About/
│   │   │   └── SkillsCarousel.jsx
│   │   ├── Projects.astro
│   │   ├── Projects/
│   │   │   ├── Card.astro
│   │   │   ├── Case.astro
│   │   │   ├── Diagram.jsx
│   │   │   └── Figure.jsx
│   │   ├── Contact.astro
│   │   └── Footer.astro
│   ├── chrome/            # persistent, outside the section flow
│   │   ├── Navbar.jsx
│   │   ├── ScrollRail.jsx
│   │   ├── SocialSidebar.jsx
│   │   └── TargetCursor.jsx
│   ├── common/            # reused across sections
│   │   ├── SectionLabel.astro
│   │   ├── SectionTitle.jsx
│   │   └── DecryptHeading.jsx
│   └── vendor/            # ported, do not hand-edit
│       ├── Topography.jsx          # React Bits
│       ├── background-beams.jsx    # Aceternity
│       ├── decrypted-text.jsx      # React Bits
│       └── sheet.jsx               # Radix-style primitive
├── layouts/Layout.astro
├── lib/                   # unchanged, already correct
├── scripts/reveal.js
└── styles/
```

Two judgement calls worth naming:

- **`vendor/` over `ui/`.** The current `ui/` folder means "shadcn-style
  primitive" in most codebases, but here it holds two ported visual effects
  and one primitive. Renaming it to `vendor/` says the useful thing: this is
  third-party code, upstream has a URL in the header comment, do not
  refactor it casually. `CloseBeams.jsx` is your thin wrapper around
  `background-beams`, so it stays out of `vendor/` and moves next to Contact.
- **Sibling folder, not nested index.** `Hero.astro` next to `Hero/` keeps
  the section file one click away instead of buried as `Hero/index.astro`.
  Astro has no index convention here, so this reads better in the sidebar.

### Do this with `git mv`, and add aliases first

The rename touches roughly 30 import statements. Add path aliases before
moving so the new imports do not become `../../../lib/utils`. One relative
import already goes two levels up (`ui/sheet.jsx`), and the proposed depth
would make that worse.

In `jsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/base",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"],
  "compilerOptions": {
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@lib/*": ["src/lib/*"],
      "@styles/*": ["src/styles/*"]
    }
  }
}
```

Astro reads `paths` from `jsconfig.json` directly, so no `astro.config.mjs`
change is needed. Imports then read `@lib/utils.js` and
`@components/common/SectionTitle.jsx` regardless of nesting depth.

---

## 5. `src/styles` is inconsistent

`foundation.css` is **3,708 lines** with six section banners in it, while
`styles/components/` holds exactly one 65-line file. The split says a
convention was started and abandoned.

The banners already mark the seams. Split along them:

```
src/styles/
├── foundation.css      # @import the rest; keeps the single entry point
├── base/
│   ├── reset.css       # the @layer base block          (~lines 24-88)
│   ├── tokens.css      # :root + html.light             (~lines 88-167)
│   └── typography.css  # new home for the design sweep's scale + utilities
├── layout/
│   ├── shell.css       # container, section, page-wipe  (~lines 167-320)
│   └── nav.css
├── sections/
│   ├── hero.css        (~lines 1849-2584)
│   ├── about.css
│   ├── work.css        (~lines 998-1680)
│   ├── contact.css     (~lines 1680-1849)
│   └── footer.css
└── components/
    └── target-cursor.css   # already here
```

`foundation.css` becomes a short list of `@import` lines with the Tailwind
import first. Worth doing **before** the design sweep, not after: that sweep
edits rules scattered across all 3,708 lines, and doing it in a file per
section is far easier to review.

---

## 6. Tooling gaps

- **No Prettier and no `.editorconfig`.** The result is already visible:
  three files use double-quoted imports (`Navbar.jsx`, `HeroTopography.jsx`,
  `ui/background-beams.jsx`) and twenty-four use single quotes. Two files
  import `../lib/utils` without the `.js` extension while everything else
  includes it. Add `prettier` plus `prettier-plugin-astro`, a `format`
  script, and settle the quote style once.
- **README is still the Astro starter boilerplate.** It documents a `Card.astro`
  that does not exist and says nothing about this project. It is the first
  thing a recruiter opens on GitHub, which makes it the highest-leverage file
  in the repo for a portfolio.
- **Move both planning docs into `docs/`.** `DESIGN-SWEEP.md` and
  `ORGANIZATION-SWEEP.md` at the root will crowd out the README on the GitHub
  landing page. `docs/design-sweep.md` and `docs/organization-sweep.md`.

---

## 7. Suggested order

1. `git mv` the `Favicon` directory to lowercase. This is a live bug.
2. Extend `.gitignore` with the section 2 additions.
3. Delete the eight unused assets; commit the already-deleted fonts and icons.
4. Decide on `og:image`: restore `preview.png` and add the meta tags, or drop it.
5. Add path aliases to `jsconfig.json`.
6. Add Prettier, run it once, commit the reformat on its own so it does not
   pollute later diffs.
7. Split `foundation.css`.
8. Restructure `src/components` with `git mv`, updating imports to aliases.
9. Rewrite the README, move both sweep docs into `docs/`.
10. Then start the design sweep.

Steps 1 through 4 are quick and independent. Steps 5 through 8 are one
sitting and should land as a single "restructure, no behavior change" commit
so the diff is reviewable.

One thing to be aware of: this branch has a large uncommitted change set.
Every new component, `lib/`, and the whole current stylesheet are still
untracked, while git's index holds the old 2024 structure. Commit the
existing work before starting any of the moves above, or `git mv` will have
nothing to track and the renames will show up as unrelated adds and deletes.
