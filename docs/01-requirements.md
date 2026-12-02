# 01 — Requirements

## Functional requirements

- **FR-1** Serve the full design-system curriculum (26 chapters, six
  groups: atomic ladder + deep-dives) as static pages with examples,
  rules and worked code samples.
- **FR-2** Serve the system-design problem set (interview framework +
  24 classic problems) with requirements, estimates, architecture
  diagrams, decisions and follow-up Q&A.
- **FR-3** Floating three-button subject toggle that highlights the
  active subject.
- **FR-4** Every route prerendered — no server features, no client data
  fetching.
- **FR-5** MCP server (`pnpm mcp`) exposing content search/read tools.

## Non-functional requirements

- **NFR-1** Static export only (`output: "export"`); pages render in ms.
- **NFR-2** Server components by default; client islands only where
  interactive (navbar, Hero, cards, Qa, Diagram, ThemeToggle, Init,
  error boundaries, 10 Exhibit demos).
- **NFR-3** No tracking, no cookies, no signup.
- **NFR-4** `pnpm build` and `pnpm test` must pass.
- **NFR-5** Colour comes from tokens — never hard-code hex in components.
