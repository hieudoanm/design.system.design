# AGENTS.md — packages/landing

Next.js 16 (App Router) static-export site for @design.system.design/landing —
Design System + System Design subjects with Exhibit demos. Deployed to
GitHub Pages at `https://hieudoanm.github.io/@design.system.design/landing/`
(project site — `basePath: "/@design.system.design/landing"` from `site.config.json`).

## Commands

```bash
pnpm install
pnpm dev        # dev server on :3000
pnpm build      # static export → out/ (uploaded to Pages by CI)
pnpm lint
pnpm typecheck
pnpm test       # vitest
pnpm e2e        # playwright, against the exported site
```

## Structure

- `src/app/` — `/`, `/design-system/`, `/system-design/` route trees with
  `[slug]` dynamics, `exhibits/`, `laws-of-ux/`.
- `src/content/` — `md/` + `ts/` content model; chapters and problems are
  data, not components.
- `src/components/` — atoms/molecules/organisms/templates split;
  `Navbar` owns all nav state.
- `src/exhibit/` — vendored Exhibit app + boilerplate kit; `exhibit.css`
  scopes its DaisyUI classes. Do not reformat it.
- `site.config.json` — `origin` + `basePath` consumed by `next.config.ts`.

## Conventions

- Keep `output: "export"` — no API routes, middleware, or request-time
  rendering.
- Server components by default; a new client component needs a reason.
- Content stays in `src/content/` — components never import each other to
  reach data.
- Tailwind utilities, not CSS files; colour comes from a token.
- `pnpm build` and `pnpm test` must pass before a change is done.

## Validation

`pnpm lint` + `pnpm typecheck` + `pnpm test` + `pnpm build` (must produce
`out/`).
