# 12 — Operations

- **Content updates:** edit `src/content` modules; build validates
  registries — broken content fails `pnpm build`.
- **Exhibit vendoring:** `src/exhibit/` is vendored — do not reformat;
  `exhibit.css` scopes its DaisyUI classes onto site tokens.
- **Regression checks:** `pnpm build && pnpm test && pnpm e2e` before
  shipping content or component changes.
- **Rollback:** Pages redeploys from `master`; content is versioned in
  git — revert the commit.
- **No runtime ops:** static site — no servers, databases, or secrets.
