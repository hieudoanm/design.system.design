# 11 — Deployment

See [`agents/07-deployment.md`](agents/07-deployment.md) for details.

- **Build:** `pnpm build` → `packages/landing/out` (static export).
- **Deploy:** GitHub Pages via CI; production base path
  `/@design.system.design/landing`; `pnpm start` serves `out/` locally.
- **Custom domains:** supported via Pages settings per the agents guide.
