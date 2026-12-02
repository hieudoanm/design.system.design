# Operations — design.system.design

## Commands

```bash
pnpm dev         # :3000/design.system.design
pnpm typecheck && pnpm lint && pnpm test
pnpm e2e         # Playwright against exported site
pnpm mcp         # MCP content tools (stdio)
pnpm build       # lint + format check + next build -> out/
pnpm start       # serve out/
```

## Content workflow

- Chapters/problems are added in `src/content` following
  `agents/02-content.md`; registries are validated at build time.
- Figures/diagrams follow the block conventions in the same guide.

## Deployment

- CI builds `out/` and deploys to GitHub Pages under
  `/design.system.design` (`agents/07-deployment.md`).

## Gotchas

See `agents/08-gotchas.md` — params, exports, base path, scripts,
coverage traps.
