# 00 — Overview

Product vision and scope for `@design.system.design/landing`.

- **What it is:** a small, fast static Next.js reference covering two unrelated
  disciplines side by side — design systems (26 chapters in six groups) and
  system design interview prep (framework + 24 problems).
- **Why it exists:** both topics are usually scattered across talks, videos and
  paid courses; this is one coherent free static reference.
- **Surface:** `packages/landing` — Next.js 16 App Router with
  `output: "export"`; every route prerenders into `out/` → GitHub Pages at
  `/@design.system.design/landing`.
- **Scope boundary:** no backend, no database, no client data fetching; content
  lives in `src/content`.
