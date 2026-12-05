# AGENTS.md — VBKD Website

> This file captures key principles, tech choices, and best practices for any
> human or AI agent working on this codebase.

---

## 1. Project Overview

Website for the **Verein Botanische Kunst Deutschland (VBKD) e.V.** — a German
non-profit association for botanical art and artists. The site content is
mostly in German (with some English translations inline) and presents the
association's mission, member galleries, news, and membership information.
It is a statically pre-rendered React SPA deployed to GCore Object
Storage / Edge CDN (not Netlify).

---

## 2. Tech Stack

| Layer            | Technology                            | Version / Notes                                                                  |
| ---------------- | ------------------------------------- | -------------------------------------------------------------------------------- |
| Framework        | React                                 | 19.x                                                                             |
| Language         | TypeScript                            | ~5.9                                                                             |
| Build tool       | Vite                                  | 7.x                                                                              |
| SSR / SSG        | Vike                                  | Pre-rendered (SSG) by default                                                    |
| Styling          | Tailwind CSS                          | v4 (via `@tailwindcss/vite`)                                                     |
| MDX pages        | MDX                                   | `@mdx-js/rollup` + `@mdx-js/react` (`MDXProvider` + remark-frontmatter)          |
| Gallery lightbox | react-photoswipe-gallery / photoswipe | Full-size image viewer for member galleries                                      |
| Image hosting    | GCore Object Storage                  | S3-compatible; images served via CDN URL, no on-the-fly transforms               |
| Hosting          | GCore Object Storage + Edge CDN       | Static deploy via custom S3-compatible upload script                             |
| Deploy tooling   | `@aws-sdk/client-s3`                  | Used in `scripts/deploy-gcore.mjs` to push `dist/client/` and `images/` to GCore |
| Package manager  | npm                                   | lockfile committed                                                               |

There is **no Netlify, no Mux video, no shop, and no blog** in this project —
those belonged to an earlier, unrelated template and do not apply here.

---

## 3. Folder Structure

```
├── AGENTS.md                  ← You are here
├── pages/                      ← Vike file-system routing (URLs mirror the old verein-botanischekunst.de site)
│   ├── +config.ts              ← Global Vike config (prerender, title, description, lang: 'de')
│   ├── +Head.tsx                ← Default <head> meta tags (OpenGraph / Twitter)
│   ├── +Layout.tsx              ← Root layout (imports RootLayout)
│   ├── _error/+Page.tsx         ← 404 / error page
│   ├── index/
│   │   ├── +Page.tsx            ← Home page (/) — renders HomePage
│   │   └── +config.ts           ← Home page title & description
│   ├── uber-uns/+Page.tsx        ← Über uns (/uber-uns)
│   ├── was-ist-botanische-kunst/+Page.tsx ← About botanical art (/was-ist-botanische-kunst)
│   ├── mitglieder/+Page.tsx      ← Gallery index (/mitglieder) — lists all members as GalleryCards
│   ├── @slug/                    ← Individual member gallery pages at root (e.g. /maxim-shirshin)
│   │   ├── +route.ts              ← Route string: /@slug (lowest precedence — literal pages always win)
│   │   ├── +Page.tsx              ← Renders `<MemberGallery member={gallery} />`
│   │   └── +onBeforePrerenderStart.ts ← Provides slugs to prerender, from `galleries` registry
│   ├── news/+Page.mdx             ← News (/news) — card grid, content edited directly in MDX
│   ├── mitgliedschaft/+Page.mdx   ← Membership info (/mitgliedschaft), German + English
│   ├── kontakt/+Page.tsx          ← Contact page (/kontakt) — email, postal address, Instagram link
│   ├── impressum/+Page.mdx        ← Legal notice (/impressum)
│   ├── datenschutz/+Page.mdx      ← Privacy policy (/datenschutz)
│   ├── workshops-and-shows/+Page.mdx    ← Workshops index (/workshops-and-shows)
│   ├── workshops-in-hessen/+Page.mdx    ← Regional workshop pages (also -bayern, -niedersachsen, -thueringen)
│   ├── botanische-aquarellmalerei/+Page.mdx ← Online workshop page
│   ├── ausstellung-marz-2023/+Page.mdx  ← Founding exhibition (Gründungs-Ausstellung)
│   ├── vbkd-ausstellung-2024-in-seligenstadt/+Page.mdx ← "Ein Klostergarten" 2024 exhibition
│   ├── botanische-zeichnungen-von-bettina-bucker/+Page.mdx ← Guest exhibition
│   ├── baw-2025/+Page.mdx               ← Botanical Art Worldwide 2025
│   ├── orchids-orchids-orchids/+Page.mdx ← WOC 2026 Dresden exhibition
│   └── orchideen-ausstellung/+Page.mdx  ← Exhibitor CV list (links to CDN-hosted PDFs)
├── public/                     ← Static assets (Satzung-VBKD.pdf)
├── images/                     ← Local image directory (tracked in git); served at /images/* in dev & uploaded to GCore
├── scripts/                    ← Maintenance & build/snapshot Node scripts (see Section 9)
├── snapshots/                  ← Generated isolated pure HTML + CSS Header/Footer snapshots for the Members Area
├── src/
│   ├── components/
│   │   ├── Header.tsx           ← Site nav (`Header` + pure `HeaderView` for snapshot export)
│   │   ├── Footer.tsx           ← Dark #1C2B24 site footer (Kontakt, Verein, Rechtliches)
│   │   ├── HomePage.tsx         ← Composes sections under `src/components/home/`
│   │   ├── gallery/
│   │   │   └── MemberGallery.tsx ← Shared data-driven member gallery layout
│   │   ├── home/                ← Landing page section components & shared home primitives
│   │   ├── mdx/
│   │   │   └── MdxProvider.tsx  ← `@mdx-js/react` provider with element mappings & UI shortcodes
│   │   └── ui/                  ← Small design-system components
│   │       ├── ButtonLink.tsx    ← Shared editorial CTA link (`primary`, `secondary`, `outline`, `outline-light`)
│   │       ├── CDNImage.tsx      ← Renders `${VITE_CDN_URL}/images/{srcPath}` (or `/images/{srcPath}` in dev)
│   │       ├── GalleryCard.tsx    ← Card used on the gallery index
│   │       ├── GalleryLightbox.tsx← PhotoSwipe wrapper + item (`GalleryLightboxWrapper`/`GalleryLightboxItem`)
│   │       ├── Heading.tsx
│   │       ├── Layout.tsx         ← `Grid`/`Col` helpers for page & gallery layouts
│   │       ├── PageShell.tsx      ← Shared MDX page title + optional `<Prose>` shell
│   │       ├── Prose.tsx
│   │       └── Quote.tsx
│   ├── data/
│   │   ├── galleries.ts         ← Single typed registry of all member galleries, artworks, bios & home showcases
│   │   ├── membership.ts        ← Membership types and benefits for the landing page
│   │   ├── news.ts              ← Featured news cards for the landing page
│   │   └── workshops.ts         ← Regional workshop links for the landing page
│   ├── layouts/
│   │   └── RootLayout.tsx       ← Header + MdxProvider(main) + Footer wrapper
│   ├── lib/
│   │   └── cdn.ts               ← `cdnFileUrl()` helper for local dev vs CDN image URLs
│   ├── styles/
│   │   ├── theme.css            ← Shared Tailwind `@theme` design tokens
│   │   └── global.css           ← Fontsource imports, Tailwind, theme import, and `@layer base` element rules
│   └── types/
│       └── mdx.d.ts             ← TypeScript declarations for .mdx imports (`title`, `description`, `lang?`)
├── refactoring-plan.md          ← Planned structural refactors & medium/long-term improvements
├── vite.config.ts               ← Vite plugins: react, tailwind, mdx, vike
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── package.json
```

There is no `src/data/blogPosts.ts`, `shopItems.ts`, or `heroCards.ts` — those
data files do not exist in this project.

---

## 4. Routing (Vike)

- **File-system based**: `pages/uber-uns/+Page.tsx` → `/uber-uns`
- **Parameterised routes**: `pages/@slug/+route.ts` exports the route string `/@slug`
- **Rendering mode**: SSG globally (`prerender: true` in `pages/+config.ts`). Site language is set to `lang: 'de'`.
- **Switching to SSR later**: Remove `prerender: true` and deploy a Node.js server (no adapter is currently configured).
- **Navigation**: Use standard `<a href="...">` tags — Vike handles client-side navigation automatically.
- **Active link detection**: Use `usePageContext()` from `vike-react/usePageContext` to get `urlPathname` / `routeParams`.
- **URLs mirror the old WordPress site** (`verein-botanischekunst.de`) wherever a page was migrated, e.g. `/uber-uns`, `/kontakt`, `/mitglieder`, `/maxim-shirshin`. This was a deliberate migration decision — don't rename these back to English/generic paths.

### Root-level member gallery routing

Member galleries live at root URLs (e.g. `/maxim-shirshin`) via a parameterised
Route String `/@slug` in `pages/@slug/+route.ts`. Per [Vike's routing
precedence](https://vike.dev/routing-precedence), plain Filesystem Routing
pages (like `pages/kontakt/`) always take priority over a parameterised Route
String, so this can never collide with any other literal top-level page.

`pages/@slug/+onBeforePrerenderStart.ts` reads slugs from the `galleries`
array in `src/data/galleries.ts` and returns `/{slug}` for each. Adding a new
member gallery means adding a typed `GalleryMember` entry (with `slug`, `title`,
`description`, `coverImage`, `artworks`, `bioBlocks`, optional `links` and
`portrait`) to `src/data/galleries.ts`.

All consumers (gallery index at `/mitglieder`, the `@slug` page via
`MemberGallery`, the homepage showcases via `getFeaturedArtworks`, and the
prerender list) import from this single registry.

---

## 5. MDX Pages

MDX is used for **16 static content pages** — there is no blog:

- `pages/news/+Page.mdx`
- `pages/mitgliedschaft/+Page.mdx`
- `pages/impressum/+Page.mdx`, `pages/datenschutz/+Page.mdx`
- `pages/workshops-and-shows/+Page.mdx`, `pages/workshops-in-hessen/+Page.mdx`,
  `pages/workshops-in-bayern/+Page.mdx`, `pages/workshops-in-niedersachsen/+Page.mdx`,
  `pages/workshops-in-thueringen/+Page.mdx`, `pages/botanische-aquarellmalerei/+Page.mdx`
- `pages/ausstellung-marz-2023/+Page.mdx`,
  `pages/vbkd-ausstellung-2024-in-seligenstadt/+Page.mdx`,
  `pages/botanische-zeichnungen-von-bettina-bucker/+Page.mdx`,
  `pages/baw-2025/+Page.mdx`, `pages/orchids-orchids-orchids/+Page.mdx`,
  `pages/orchideen-ausstellung/+Page.mdx`

Shared UI components (`Heading`, `Prose`, `Grid`, `Col`, `CDNImage`,
`GalleryLightboxWrapper`/`GalleryLightboxItem`, `Quote`, `ButtonLink`,
`PageShell`) and standard Markdown elements (`h1`–`h4`, `hr`, external `a`) are
provided globally via `MdxProvider` (`src/components/mdx/MdxProvider.tsx`) in
`RootLayout.tsx`. Each `.mdx` page defines YAML frontmatter (`title`,
`description`) and wraps its content in `<PageShell title={frontmatter.title}>`.

The MDX pipeline uses two remark plugins and `providerImportSource: '@mdx-js/react'`
configured in `vite.config.ts`:

1. `remark-frontmatter` — parses the YAML frontmatter block.
2. `remark-mdx-frontmatter` (with `{ name: 'frontmatter' }`) — exposes parsed
   YAML as a named export called `frontmatter`.

TypeScript types for `.mdx` imports are declared in `src/types/mdx.d.ts`
(`title`, `description`, `lang?`).

---

## 6. Member Galleries

Member galleries are data-driven in `src/data/galleries.ts` and rendered
through `src/components/gallery/MemberGallery.tsx` from `pages/@slug/+Page.tsx`.

- `preview` / `full` (mapped to `localPreview` / `localFull`) are image paths
  relative to the CDN's `/images/` root (matching files under the local `images/`
  staging folder).
- `GalleryLightboxItem` renders the preview via `CDNImage` and opens a
  PhotoSwipe lightbox with the full-resolution image when `localFull` is set;
  if omitted, the image is not clickable.
- `Grid`/`Col` (in `src/components/ui/Layout.tsx`) provide simple responsive
  column spans (`sm`/`md`/`lg` props map to Tailwind `col-span-*` classes).
- Artworks marked with `featuredOnHome` (`slot: 'hero' | 'works'`) are also
  surfaced on the homepage via `getFeaturedArtworks()`.

---

## 7. Images & GCore Object Storage

Unlike a Cloudinary-style SDK, images here are served as **plain static
files** from GCore Object Storage/CDN — there is no URL-based transform API in
use (no `f_auto`, `q_auto`, resizing, gravity, etc.).

- `src/components/ui/CDNImage.tsx` builds URLs as
  `${VITE_CDN_URL}/images/{srcPath}` and renders a plain `<img>` with
  `loading="lazy"`.
- `VITE_CDN_URL` (set in `.env`) must point at the CDN/origin serving the
  bucket contents, e.g. `https://www.verein-botanischekunst.de` or a
  `.gcdn.co` edge URL.
- The local `images/` folder mirrors the `gallery/<slug>/...`
  paths referenced by gallery components and is uploaded verbatim.

### Deployment (`npm run deploy`)

`scripts/deploy-gcore.mjs` uses `@aws-sdk/client-s3` against GCore's
S3-compatible Object Storage API to upload both `dist/client/` (the built
site) and the local `images/` directory, computing MIME types
(`mime-types`) and setting aggressive `Cache-Control` headers. Before
uploading each file, it checks the remote object's `ETag` (MD5 of a plain
`PutObject`) against the local file's MD5 and skips the upload if they
match, so re-running `npm run deploy` only pushes changed files. Pass
`--force` (`node scripts/deploy-gcore.mjs --force`) to re-upload everything
regardless. Requires a
`.env` with:

```
VITE_CDN_URL=...
GCORE_S3_ENDPOINT=...
GCORE_S3_REGION=...
GCORE_S3_BUCKET=...
GCORE_S3_ACCESS_KEY=...
GCORE_S3_SECRET_KEY=...
```

There is no Netlify config, no `_redirects`/`netlify.toml`, and no
serverless functions in this project.

### Important: use `vike build`, not `vite build`

The npm `build` script (`tsc -b && vike build`) uses Vike's CLI wrapper so
pre-rendering actually runs and produces static HTML in `dist/client/`, plus a
`dist/server/` entry that is not used in this SSG-only setup.

---

## 8. Contact Page

`pages/kontakt/+Page.tsx` lists the association's e-mail address (with a
GDPR/privacy processing notice), postal address, and Instagram link directly.
There is no contact form, serverless function, or third-party form backend in
the project.

---

## 9. Maintenance Scripts

`scripts/` contains utilities for deployment, asset downloads, and embed snapshot generation:

| Script                        | Purpose                                                                                                                                             |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deploy-gcore.mjs`            | Uploads `dist/client/` + `images/` to GCore Object Storage (`npm run deploy`)                                                                       |
| `download-assets.mjs`         | Generic downloader: takes a JSON manifest of `{ url, dest }` pairs and saves files under `images/`. Useful for fetching any future image/PDF assets |
| `generate-embed-snapshots.mjs`| Generates standalone scoped HTML + CSS snapshots of `HeaderView` and `Footer` into `snapshots/` (`npm run generate:snapshots`)                      |

The one-off scraping scripts and raw scraped source data used to migrate
content from the previous WordPress-based VBKD site
(`https://www.verein-botanischekunst.de`) have been removed, and `src/data/galleries.ts`
is the source of truth going forward.

---

## 10. Styling Conventions

- **Tailwind CSS v4** — use utility classes in JSX.
- **CSS variables** for theme colours and container width — defined in
  `src/styles/theme.css` under `@theme` (imported by `src/styles/global.css`
  and `scripts/generate-embed-snapshots.mjs`). Reference as
  `var(--color-primary)`, `var(--container-max)`, etc., or via Tailwind tokens
  (`bg-background`, `text-primary-dark`, `border-accent/30`, `font-heading`).
- Base element styles (`body`, `h1`–`h6`, `a`) are wrapped in `@layer base` in
  `src/styles/global.css` so Tailwind utilities apply without `!important`.

---

## 11. Key Principles

1. **Content-first, non-profit tone**: This is an association's public site,
   not a commercial product — copy is in German (with English translations on
   some pages, e.g. home and membership), plain and informational.
2. **Member galleries are the core content**: Every gallery is registered in
   `src/data/galleries.ts` and rendered through the shared `Grid`/`Col`/
   `GalleryLightbox` primitives for visual consistency.
3. **Static-only**: No backend, no forms API, no CMS. Content changes mean
   editing `.tsx`/`.mdx` files directly and redeploying.
4. **Performance**: Pre-render everything; lazy-load below-the-fold images (use
   `loading="eager"` for above-the-fold hero/header assets); keep the image
   pipeline simple (no runtime transforms) since GCore Object Storage serves
   files as-is.
5. **Accessibility**: Semantic HTML, meaningful `alt` text on images, safe
   external links (`rel="noopener noreferrer"`), and ARIA attributes on
   interactive elements.
6. **Legal pages required**: `impressum` (legal notice) and `datenschutz`
   (privacy policy) are required under German law and must stay accurate.

---

## 12. Development Workflow

| Command                      | What it does                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| `npm run dev`                | Starts Vite dev server (default `localhost:5173`)               |
| `npm run build`              | Type-check (`tsc -b`) + `vike build` (SSG pre-render all pages) |
| `npm run preview`            | Preview the production build locally (`vite preview`)           |
| `npm run lint`               | Run ESLint                                                      |
| `npm run format`             | Run Prettier over `**/*.{ts,tsx,css,json,md,mdx}`               |
| `npm run generate:snapshots` | Generate isolated HTML + CSS Header/Footer snapshots in `snapshots/` |
| `npm run deploy`             | Upload `dist/client/` + `images/` to GCore Object Storage       |

ESLint is configured with `eslint-plugin-react-hooks`,
`eslint-plugin-react-refresh`, and `eslint-plugin-prettier`/
`eslint-config-prettier` for Prettier integration.

---

## 13. TypeScript Configuration

- **Solution-style tsconfig**: `tsconfig.json` references `tsconfig.app.json`
  (app code) and `tsconfig.node.json` (Vite config, build scripts).
- **Path alias `@` → `./src`**: Configured in **two** places that must stay in
  sync:
  - `vite.config.ts` → `resolve.alias` (for build resolution)
  - `tsconfig.app.json` → `paths` + `baseUrl` (for type-checking & IDE)
- **Include scope**: `tsconfig.app.json` includes `["src", "pages"]`.
- **Strict mode**: Enabled, with `noUnusedLocals` and `noUnusedParameters`.

---

## 14. Git & Repository

- **Repository**: `maxshirshin/vbkd-static` on GitHub.
- **Branch**: `master` is both the local and default branch.

---

## 15. Current Project State

Most of the old verein-botanischekunst.de site has been migrated, with URLs
preserved. Deliberately **not** migrated: `/test-resource/` (unlinked WP test
page) and `/vbkd-2023-archived/` / `/online2025/` (excluded per instruction —
the latter's images lived on an external GitHub Pages repo, not the old site
itself).

| Area                              | Status                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Page shells & routing             | ✅ Complete — home (`HomePage`), uber-uns, was-ist-botanische-kunst, mitglieder (+ per-member), news, mitgliedschaft, kontakt, legal |
| About / Home / Membership content | ✅ Real VBKD copy (German + English)                                                                                                 |
| Layout (Header/Footer)            | ✅ Complete — editorial `#F7F6F2` header with 7 nav links + dark `#1C2B24` footer                                                    |
| Member galleries                  | ✅ 10 members registered in `src/data/galleries.ts`, images via GCore CDN                                                            |
| News page                         | ✅ MDX card grid (`pages/news/+Page.mdx`), all known entries migrated                                                                |
| Workshops & Shows                 | ✅ Index + 4 regional pages + 1 online workshop, all MDX                                                                             |
| Exhibition/history pages          | ✅ Gründungs-Ausstellung, Seligenstadt 2024, Bettina Bücker, BAW 2025, WOC 2026 Orchids + CV list                                    |
| Contact page                      | ✅ Direct e-mail, postal address, and Instagram link (no form backend)                                                               |
| `pages/+Head.tsx`                 | ✅ VBKD OpenGraph / Twitter meta tags in place (favicon & per-page metadata tracked in `refactoring-plan.md`)                        |
| GCore Object Storage/CDN          | ✅ Deploy script (`scripts/deploy-gcore.mjs`) configured and working                                                                 |
| shadcn/ui, Mux, blog, shop        | ❌ Not part of this project                                                                                                          |

See `refactoring-plan.md` for planned structural refactors and medium/long-term
codebase improvements.
