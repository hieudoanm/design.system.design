# @design.system.design/landing — Product Specification

Product strategy · Functional requirements · Architecture · Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Detailed engineering guides live under
> [`docs/agents/`](agents/) — where they disagree with the numbered documents on
> implementation detail, the numbered documents govern.

## Normative documents

| #   | Document                                                 | Governs                                               |
| --- | -------------------------------------------------------- | ----------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                              |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                   |
| 04  | [`04-architecture.md`](04-architecture.md)               | Site structure, content model, component architecture |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Content/chapter/problem data model                    |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Routes, MCP content tools, static contract            |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Design tokens, layout, subject toggle, accessibility  |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy            |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria            |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                  |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, GitHub Pages, custom domains                      |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback            |

## Engineering guides (`docs/agents/`)

| File                                                     | Covers                                                   |
| -------------------------------------------------------- | -------------------------------------------------------- |
| [`agents/01-architecture.md`](agents/01-architecture.md) | What the site is, stack, layout, routes, templates       |
| [`agents/02-content.md`](agents/02-content.md)           | Content model, blocks, figures, adding chapters/problems |
| [`agents/03-components.md`](agents/03-components.md)     | Atomic split, key components, conventions                |
| [`agents/04-styling.md`](agents/04-styling.md)           | Design tokens, dark mode, graph paper, assets            |
| [`agents/05-testing.md`](agents/05-testing.md)           | Vitest, Playwright, coverage, test patterns              |
| [`agents/06-workflows.md`](agents/06-workflows.md)       | Local dev, checks, scripts, adding content               |
| [`agents/07-deployment.md`](agents/07-deployment.md)     | GitHub Pages, base path, custom domains                  |
| [`agents/08-gotchas.md`](agents/08-gotchas.md)           | Traps: params, exports, base path, scripts, coverage     |

---

## 1. Product vision

Two subjects that share a word, in one static site — **how to build a design
system** (26 chapters: tokens → atoms → … → pages, plus color, typography,
charts, accessibility, governance, laws of UX) and **how to answer system design
interview questions** (framework + 24 classic problems). No signup, no tracking,
no cookies — every route prerendered.

## 2. Target users

| Persona             | Primary need                    | Desired outcome                 |
| ------------------- | ------------------------------- | ------------------------------- |
| Designer/dev        | Learn design systems end-to-end | Ordered chapters + examples     |
| Interview candidate | Practise system design answers  | Problem breakdowns + follow-ups |

## 3. Scope and priorities

- **P0** — Both subject trees fully prerendered; subject toggle; fast static
  output.
- **P1** — Exhibit demos, diagrams, QA blocks, MCP content tools.

## 4–14. See the normative documents above.
