# 09 — Testing Strategy

See [`agents/05-testing.md`](agents/05-testing.md) for patterns.

- **Vitest** — unit/component tests; coverage expectations per package
  config.
- **Playwright** — `pnpm e2e` runs against the exported site.
- **Build gate** — `pnpm build` (lint + format check + next build) and
  `pnpm test` must pass before a change is done.
- **Content tests** — chapter/problem registries are validated so missing
  or malformed content fails the build.
