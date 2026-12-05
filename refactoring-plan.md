# Refactoring & Optimization Plan

> Follow-up architectural, styling, accessibility, and performance improvements
> identified during the post-migration review of `vbkd-static`.
>
> Quick wins (removing dead UI components/assets, pruning unused npm
> dependencies, fixing `rel="noopener noreferrer"` on external links,
> forwarding `width`/`height` in `GalleryLightboxItem`, eager-loading the header
> logo, and syncing `AGENTS.md`) and all **Section 1 Structural Refactors**
> (1.1–1.4) have already been completed.

---

## 1. Structural Refactors (Completed)

### 1.1 Decompose `src/components/HomePage.tsx` & Separate Data from Presentation

- **Files**: `src/components/HomePage.tsx`, `src/data/galleries.ts`
- **Current state**:
  - `HomePage.tsx` (484 lines) mixes 6 hardcoded data arrays (`heroTriptych`, `memberWorks`, `newsCards`, `regionalWorkshops`, `membershipTypes`, `membershipBenefits`) with 5 full-width landing sections in one component.
  - `heroTriptych` and `memberWorks` duplicate artist names, titles, image paths, `width`/`height`, and slugs instead of pulling from a shared gallery/artwork registry.
  - Repeated UI patterns appear inline across the file: CTA button-styled `<a>` elements (with inconsistent corner styling — sharp edges in Hero/Works/News/Workshops vs `rounded` in the Membership card), section header rows, and framed artwork cards.
- **Plan**:
  1. Extract homepage content arrays (`newsCards`, `regionalWorkshops`, `membershipTypes`, `membershipBenefits`) into typed modules under `src/data/` (e.g. `src/data/home.ts`, or domain files `news.ts`, `workshops.ts`, `membership.ts` that can also back `/news`, `/workshops-and-shows`, and `/mitgliedschaft`).
  2. Derive `heroTriptych` and `memberWorks` from the shared gallery dataset (see Section 1.3).
  3. Split `HomePage.tsx` into focused section components under `src/components/home/` (`HeroSection.tsx`, `AboutBotanicalArtSection.tsx`, `MemberWorksSection.tsx`, `NewsSection.tsx`, `WorkshopsMembershipSection.tsx`) plus reusable `ArtworkCard` and `SectionHeader` primitives.

### 1.2 Unify Design Tokens & Wrap Base Element Rules in `@layer base`

- **Files**: `src/styles/global.css`, `src/components/HomePage.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/ui/GalleryCard.tsx`, `src/components/ui/Prose.tsx`
- **Current state**:
  - `src/styles/global.css` defines bare element rules (`body`, `h1`–`h6`, `a`, `a:hover` with `@apply underline`) outside `@layer base`. In Tailwind CSS v4, unlayered styles override `@layer utilities`, forcing `HomePage.tsx`, `Header.tsx`, `Footer.tsx`, and `GalleryCard.tsx` to rely on `!important` utility overrides (`!font-['Cormorant_Garamond']`, `!text-...`, `!no-underline`, `no-underline!`).
  - Two palettes coexist: legacy `@theme` tokens (`#2d4a3e`, `#1a2e26`, `#c4956a`, `#faf8f5`, `#e5e0d8`, `#6b6b6b`) used by `ui/*` and inner pages vs hardcoded hex values from the newer editorial design (`#F7F6F2` paper cream, `#1C2B24` forest ink, `#295641` botanical green, `#7E5134` terracotta accent/border, `#E9EFEA` sage surface, `#4E5B54` muted ink, `#D5E0D9` light footer ink) plus arbitrary `font-['Inter']` / `font-['Cormorant_Garamond']` utilities.
  - Inner pages (`GalleryCard.tsx` using `aspect-square object-cover`, older border/surface tokens) visually diverge from the homepage's `object-contain` terracotta-framed card style, and `HomePage.tsx` mixes sharp corners with `rounded` in its membership card.
- **Plan**:
  1. Wrap base `body`, `h1`–`h6`, and `a` rules in `@layer base { ... }` inside `src/styles/global.css` (or scope default underline styling to `.prose` / `Prose`) so Tailwind utilities apply cleanly without `!important` prefixes.
  2. Consolidate the editorial palette and font families into `@theme` tokens in `src/styles/global.css` and replace raw hex/`font-[...]` classes and `!` overrides across `Header.tsx`, `Footer.tsx`, `HomePage.tsx`, and `ui/*`.
  3. Introduce a single `ButtonLink` primitive aligned with the editorial palette (`primary`, `secondary`, `outline`, `outline-light`) and update `GalleryCard.tsx` (e.g. `object-contain` inside `aspect-[4/5]` with subtle terracotta border) to match the homepage artwork cards.

### 1.3 Data-Driven Member Galleries

- **Files**: `src/data/galleries.ts`, `pages/@slug/+Page.tsx`, `content/gallery/*.tsx` (10 files)
- **Current state**:
  - All 10 files in `content/gallery/` repeat the same two-grid structure (`GalleryLightboxWrapper` + `GalleryLightboxItem` + `<Prose>` captions, followed by a bio + portrait/links `Grid`).
  - Copy-paste inconsistencies exist across files: `BettinaBuecker.tsx` and `MargittaBaum.tsx` include an extra `<h2>` inside `<Prose>` (duplicating the `<h1>` rendered by `pages/@slug/+Page.tsx`) and use `text-base` instead of `text-sm md:text-sm`; `BettinaBuecker.tsx` renders its portrait with `<CDNImage>`, 6 others use `<GalleryLightboxItem localFull={undefined}>`, and 3 have no portrait.
- **Plan**:
  1. Define a typed `GalleryMember` model in `src/data/galleries.ts` (or per-member data modules) covering `slug`, `title`, `description`, `coverImage`, `artworks` (`preview`, `full?`, `title`, `scientific?`, `alt`, `width`, `height`, `featuredOnHome?`), `bioParagraphs`, `links`, `portrait?`, and optional `workshopsHref`.
  2. Build a shared `<MemberGallery member={gallery} />` component in `src/components/gallery/MemberGallery.tsx` and render it from `pages/@slug/+Page.tsx`.
  3. Source `HomePage` artwork showcases from the same `artworks` registry to eliminate duplication.

### 1.4 Standardize MDX Pages with `MDXProvider` & YAML Frontmatter

- **Files**: `vite.config.ts`, `package.json`, `src/types/mdx.d.ts`, `src/layouts/RootLayout.tsx`, and all 14 `pages/**/*.mdx` files
- **Current state**:
  - `vite.config.ts` enables `remarkFrontmatter` and `remarkMdxFrontmatter`, and `src/types/mdx.d.ts` declares `frontmatter`, yet no `.mdx` file defines frontmatter.
  - Every `.mdx` page manually imports `Heading`, `Prose`, `Grid`, `Col`, `CDNImage`, etc., and wraps its own `export default function Page({ children })` layout, with inconsistent `<Prose>` wrapping across pages.
- **Plan**:
  1. Re-add `@mdx-js/react` and configure `providerImportSource: '@mdx-js/react'` in `vite.config.ts`.
  2. Wrap rendered pages in `MDXProvider` inside `RootLayout.tsx` (or an MDX layout wrapper) mapping standard Markdown elements and exposing shared UI shortcodes.
  3. Add YAML frontmatter (`title`, `description`) to each `.mdx` page, update `src/types/mdx.d.ts` to match the real frontmatter fields (removing unused `slug`, `date`, `excerpt`), and extract a shared `<PageShell>` component.

---

## 2. Medium / Long-Term Improvements

### 2.1 Per-Page Metadata, Favicon, and Improved `_error` Page

- **Files**: `pages/+Head.tsx`, `pages/+config.ts`, `pages/@slug/+Page.tsx`, `pages/_error/+Page.tsx`, `pages/**/*.mdx`
- **Current state**:
  - Only `pages/+config.ts` and `pages/index/+config.ts` set `title` and `description`; the remaining 25+ pre-rendered routes inherit the global title and description.
  - `pages/+Head.tsx` includes `og:type`, `og:site_name`, and `twitter:card`, but has no `<link rel="icon">` favicon and no `og:title` / `og:description` / `og:image`.
  - `pages/_error/+Page.tsx` renders only `<p>Seite nicht gefunden.</p>` without a page heading, container layout, or links back to `/` or `/mitglieder`.
- **Plan**:
  1. Set per-page `title` and `description` via `+config.ts` or `useConfig()` from `vike-react/useConfig` (dynamically from `gallery` in `pages/@slug/+Page.tsx` and from `frontmatter` in MDX pages).
  2. Add a site favicon (`<link rel="icon">`) and OpenGraph metadata (`og:title`, `og:description`, default `og:image`) in `pages/+Head.tsx`.
  3. Upgrade `pages/_error/+Page.tsx` with `<Grid>/<Col>`, `<Heading as="h1">`, and clear navigation links.

### 2.2 Accessibility Hardening

- **Files**: `src/components/ui/GalleryLightbox.tsx`, `src/components/Header.tsx`, `src/layouts/RootLayout.tsx`, `pages/@slug/+Page.tsx`, `content/gallery/*.tsx`, `pages/**/*.mdx`
- **Current state**:
  - `GalleryLightbox.tsx` wraps images in `<a ref={ref} onClick={...}>` without an `href` attribute, making lightbox triggers unreachable via keyboard `Tab` and wrapping non-clickable portraits (`localFull === undefined`) in a dead `<a>` tag.
  - 7 of 10 member galleries pass `alt=""` on artwork and portrait images even when titles are present.
  - Heading hierarchy skips occur in several MDX pages: `pages/mitgliedschaft/+Page.mdx` contains a second `<h1>` (`# Möchtest du Mitglied werden?`); `pages/news/+Page.mdx`, `ausstellung-marz-2023/+Page.mdx`, `baw-2025/+Page.mdx`, `vbkd-ausstellung-2024-in-seligenstadt/+Page.mdx`, `workshops-in-bayern/+Page.mdx`, and `workshops-in-thueringen/+Page.mdx` jump from `<h1>` to `<h3>`; `impressum` and `datenschutz` repeat the `<h1>` text immediately as `<h2>`.
  - `RootLayout.tsx` has no skip-to-content link, `pages/@slug/+Page.tsx` breadcrumb `<nav>` has no `aria-label="Breadcrumb"`, and the external `'Für Mitglieder'` nav item in `Header.tsx` has no visual/screen-reader external-link indicator.
- **Plan**:
  1. Render `<button type="button">` (with accessible label) inside `GalleryLightboxItem` when `localFull` is provided, and render `<CDNImage>` directly without a link/button wrapper when `localFull` is omitted.
  2. Populate descriptive `alt` text for all member artworks and portraits (simplest once Section 1.3 data-driven galleries are in place).
  3. Normalize heading levels across MDX pages, add `aria-label="Breadcrumb"` on the gallery breadcrumb nav, add a skip link to `#main-content` in `RootLayout.tsx`, and indicate external navigation links accessibly.

### 2.3 Image Performance & CLS Prevention

- **Files**: `src/components/HomePage.tsx`, `src/components/ui/GalleryCard.tsx`, `src/components/ui/CDNImage.tsx`, `pages/**/*.mdx`, `images/gallery/`
- **Current state**:
  - Several `<CDNImage>` calls in `HomePage.tsx` (`banner.jpg`, `newsCards` images), `Header.tsx` (`logo.png`), `GalleryCard.tsx`, and `.mdx` pages omit explicit `width` and `height` attributes.
  - Because GCore Object Storage serves raw static files with no on-the-fly resizing, high-resolution files are currently downloaded as grid previews (e.g. `gallery/kailin-weitkamper/insular-woodiness-tenerife.jpg` at `4968×7026` on the homepage and `compositae.jpg` declared at `9921×14031` in `KailinWeitkamper.tsx`).
- **Plan**:
  1. Generate web-optimized preview derivatives (~1200–1600px max edge in WebP/JPEG) for oversized gallery images while keeping full-res files only for `localFull` lightbox targets.
  2. Add explicit `width` and `height` attributes to remaining `<CDNImage>` usages (or store dimensions in a central asset manifest) to eliminate layout shifts.

### 2.4 External Asset Audit

- **Files**: `images/home-intro.png`, `images/news/journal-11.png`, `images/news/journal-12.png`, `images/news/journal-13.jpg`
- **Current state**:
  - These 4 files in `images/` are not referenced by any page or component in `src/`, `pages/`, or `content/`, though `scripts/deploy-gcore.mjs` still uploads them to GCore Object Storage.
- **Plan**:
  1. Confirm they are not linked from external newsletters, social posts, or the members portal before deleting them from `images/` (and optionally pruning them from the GCore bucket).
