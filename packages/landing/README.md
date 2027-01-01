# @design.system.design/landing

Static site for [@design.system.design/landing](https://hieudoanm.github.io/@design.system.design/landing/) —
two subjects sharing a word: **Design System** (how to build one) and
**System Design** (interview problems), plus interactive Exhibit demos.

Next.js 16 App Router, static export (`output: "export"`), Tailwind CSS v4 +
DaisyUI 5, deployed to GitHub Pages under `/@design.system.design/landing/`.

## Commands

```bash
pnpm install
pnpm dev        # dev server on :3000
pnpm build      # static export → out/
pnpm lint
pnpm typecheck
pnpm test       # vitest
pnpm e2e        # playwright (against exported site)
```

## Routes

- `/` — home: both subjects, index cards
- `/design-system/` — chapters + `/design-system/exhibits/` demos +
  `/design-system/laws-of-ux/`
- `/system-design/` — interview problems by topic
- Dynamic `[slug]` routes under both subjects; content lives in
  `src/content/` (Markdown + TS)

## Conventions

- Keep `output: "export"` — static HTML only.
- `basePath`/`assetPrefix` come from `site.config.json`; raw asset URLs go
  through `src/lib/paths.ts`.
- `src/exhibit/` is vendored boilerplate — do not reformat; `exhibit.css`
  maps its DaisyUI classes onto site tokens under `.exhibit`.
- Server components by default; client islands: Navbar, Hero,
  AnimatedCard, IndexCard, TopicsTemplate, Qa, Diagram, ThemeToggle, Init,
  error boundaries, Exhibit demos.
