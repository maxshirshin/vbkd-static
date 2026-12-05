# VBKD Embed Snapshots

Self-contained static HTML fragments and a shared scoped stylesheet for the VBKD site header and footer, generated directly from [Header.tsx](../src/components/Header.tsx) and [Footer.tsx](../src/components/Footer.tsx) for embedding into the separate Membership area website (`https://mitgliederbereich.vereinbotanischekunst.de/`).

## Files

- `header.html` — Standalone Header markup (wrapped in `.vbkd-embed.vbkd-header-embed`)
- `footer.html` — Standalone Footer markup (wrapped in `.vbkd-embed.vbkd-footer-embed`)
- `vbkd-embed.css` — Single combined, deduplicated stylesheet scoped under `.vbkd-embed`
- `preview.html` — Local test page embedding both fragments with `vbkd-embed.css` alongside aggressive host-page styles to verify isolation

## Integration

1. Include `vbkd-embed.css` in your document `<head>` (or inline it in a `<style>` tag).
2. Insert the HTML contents of `header.html` at the top of `<body>` and `footer.html` at the bottom of `<body>`.

### Design & Isolation Guarantees

- **Single deduplicated stylesheet**: Shared utilities (`mx-auto`, `max-w-7xl`, `font-body`, `font-heading`, `no-underline`, etc.), theme variables, and base64-inlined `Inter` / `Cormorant Garamond` `@font-face` rules are emitted once in `vbkd-embed.css` instead of being duplicated across separate header and footer CSS files.
- **Self-contained GDPR-safe fonts**: `vbkd-embed.css` inlines base64-encoded `woff2` subsets (`latin`) of `Inter` (400, 500, 600) and `Cormorant Garamond` (600) directly via `@font-face` — no external font requests or Google Fonts CDN calls are made.
- **Scoped CSS isolation**: All rules and resets are scoped under `.vbkd-embed` with all `@layer` wrappers removed, preventing host-page styles (`body`, `a`, `h2`, `ul`, `p`, etc.) from leaking in and preventing VBKD styles from leaking out.
- **Absolute main-site URLs**: Every main-site navigation link, PDF link, and logo image `src` points to `https://verein-botanischekunst.de/...`.
- **Active navigation state**: The `Für Mitglieder` link (`https://mitgliederbereich.vereinbotanischekunst.de/`) is pre-marked with `aria-current="page"` and the active surface background without `target="_blank"`.

## Regenerating

Run the snapshot generator whenever `Header.tsx`, `Footer.tsx`, or `src/styles/theme.css` changes:

```bash
npm run generate:snapshots
```
