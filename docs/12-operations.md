# 12 — Operations

- **Content updates:** edit `src/content` modules; build validates registries —
  broken content fails `pnpm build`.
- **Exhibit vendoring:** `src/exhibit/` is vendored — do not reformat;
  `exhibit.css` scopes its DaisyUI classes onto site tokens.
- **Regression checks:** `pnpm build && pnpm test && pnpm e2e` before shipping
  content or component changes.
- **Rollback:** Pages redeploys from `master`; content is versioned in git —
  revert the commit.
- **No runtime ops:** static site — no servers, databases, or secrets.

---

## Commands

```bash
pnpm dev         # :3000/@design.system.design/landing
pnpm typecheck && pnpm lint && pnpm test
pnpm e2e         # Playwright against exported site
pnpm mcp         # MCP content tools (stdio)
pnpm build       # lint + format check + next build -> out/
pnpm start       # serve out/
```

## Content workflow

- Chapters/problems are added in `src/content` following `agents/02-content.md`;
  registries are validated at build time.
- Figures/diagrams follow the block conventions in the same guide.

## Deployment

- CI builds `out/` and deploys to GitHub Pages under
  `/@design.system.design/landing` (`agents/07-deployment.md`).

## Gotchas

See `agents/08-gotchas.md` — params, exports, base path, scripts, coverage
traps.
