# 08 — Tech Stack

| Layer       | Technology                                               |
| ----------- | -------------------------------------------------------- |
| Framework   | Next.js 16 App Router, React, TypeScript                 |
| Rendering   | Static export (`output: "export"`)                       |
| Styling     | Tailwind CSS + DaisyUI tokens (`globals.css`)            |
| Content     | `src/content` modules (chapters, problems, blocks)       |
| //          | Demos                                                    | Vendored Exhibit (`src/exhibit`, `.exhibit` scope) |
| MCP         | `pnpm mcp` stdio JSON-RPC content tools                  |
| Tests       | Vitest + Playwright e2e (`pnpm e2e`)                     |
| Deploy      | GitHub Pages, base path `/@design.system.design/landing` |
| Package mgr | pnpm                                                     |
