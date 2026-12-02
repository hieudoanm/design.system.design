# Architecture — design.system.design

## Structure

```
packages/landing/
├── src/app/            # routes (home, chapters, problems, demos)
├── src/content/        # chapters, problems, blocks — the corpus
├── src/components/     # atoms → molecules → organisms → templates
├── src/exhibit/        # vendored Exhibit demos (.exhibit scope)
└── src/styles/         # globals.css tokens
```

## Key decisions

- **Static-first:** `output: "export"` — every route prerenders; no
  server components doing data fetching, no API routes.
- **Content as modules:** the corpus lives in `src/content`; templates
  render it — adding a chapter/problem is a content change, not a route
  change.
- **Server by default:** only named client islands hydrate (navbar,
  Hero, AnimatedCard, IndexCard, TopicsTemplate, Qa, Diagram,
  ThemeToggle, Init, error boundaries, Exhibit demos).
- **Token-driven styling:** Tailwind utilities + tokens in
  `globals.css`; `exhibit.css` bridges the vendored Exhibit kit onto the
  same tokens under `.exhibit`.
- **Subject toggle** state lives in `organisms/Navbar.tsx`.

## MCP

`pnpm mcp` exposes the content corpus (search/read) over stdio for agent
consumers — same source modules the site renders.
