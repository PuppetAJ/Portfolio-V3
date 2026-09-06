# Portfolio

The personal site of Adrian Jimenez, a full-stack developer in Atlanta, GA.
Built with Astro, React islands and Tailwind, with a hand-written design
system on top.

## Running it

```sh
pnpm install
pnpm dev          # local server on http://localhost:4321
pnpm build        # static output in dist/
pnpm preview      # serve the build
pnpm lint         # eslint
pnpm format       # prettier --write .
```

## How the source is laid out

```
src/
├── components/
│   ├── sections/     one file per page section, with a folder for its own pieces
│   ├── chrome/       navbar, scroll rail, social sidebar, cursor
│   ├── common/       shared across sections
│   └── vendor/       ported third-party effects, not hand-edited
├── layouts/          the page shell and every meta tag
├── lib/              project data, socials, theme, scroll spy
├── scripts/          the scroll reveal that runs outside React
└── styles/
    ├── base/         tokens, reset, type scale, motion
    ├── layout/       shell, nav, rails, page transition
    └── sections/     one stylesheet per section
```

Imports use path aliases rather than relative paths. `@components`, `@layouts`,
`@lib`, `@styles` and `@scripts` are declared in `jsconfig.json`, which Astro
reads directly.

Anything under `components/vendor/` is ported from React Bits or Aceternity UI.
Each file names its upstream at the top. Prefer wrapping those over editing
them, the way `sections/Hero/Topography.jsx` wraps the raw canvas.

## Design system

Colour and type live in `styles/base/tokens.css`, and the shared text roles in
`styles/base/typography.css`. Two rules keep the page readable:

- **Four ink tiers.** `--ink-bright` for section and case titles, `--ink` for
  entry titles, values and emphasis, `--ink-muted` for body copy and resting
  links, `--ink-dim` for labels, dates and metadata. Every tier clears 4.5:1
  against the page in both themes.
- **One scale.** Sizes come from the `--fs-*` tokens, and only two of them are
  monospace. Adding a new one-off size is how the hierarchy erodes.

Accent only appears at rest on index numerals, case kickers, the contact email
and stack pills. Everywhere else it is a hover state.

## Conventions

- Asset directories under `public/resources/` are lowercase. macOS will not
  catch a capitalized path, but a Linux host will 404 on it.
- Set `site` in `astro.config.mjs` before deploying. The canonical, Open Graph
  and Twitter image tags render only once it has a value.

## Notes

`docs/` holds the working notes behind the current design and structure.
