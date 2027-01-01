# 06 — API Specification

The site is fully static — no HTTP API. Programmatic surfaces:

## Routes

Static prerendered pages: home, design-system chapters, system-design problems,
exhibit demos. `trailingSlash` behaviour and base path follow the shared landing
conventions (`/@design.system.design/landing` in production).

## MCP (`pnpm mcp`)

stdio JSON-RPC server exposing content tools — search and read over the
chapter/problem corpus. Tool names/schemas are defined in the landing package's
MCP module.
