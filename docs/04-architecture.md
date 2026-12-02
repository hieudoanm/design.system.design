# 04 — Architecture

See [`agents/01-architecture.md`](agents/01-architecture.md) for details.

- **`packages/landing`** — the only package; Next.js 16 App Router,
  `output: "export"`; all routes prerender.
- **Content** — lives in `src/content`; components never reach into each
  other's data (see `agents/02-content.md`).
- **Components** — atomic split; server components by default, named
  client islands only (see `agents/03-components.md`).
- **Styling** — Tailwind utilities + design tokens in `globals.css`;
  `exhibit.css` maps vendored Exhibit DaisyUI classes onto site tokens
  under `.exhibit` (see `agents/04-styling.md`).
- **MCP** — `pnpm mcp` serves content tools over stdio.
