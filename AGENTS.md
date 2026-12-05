# AGENTS.md

Guidance for coding agents working in `dz-agency` — the marketing website for **DZ Developers** (`https://agency.dzdevelopers.com`).

## Tech Stack

- **Framework:** Astro 5 (`output: "static"`) with `<ClientRouter />` view transitions
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom tokens and component utilities in `src/styles/global.css`
- **Interactivity:** Vanilla TypeScript inside Astro `<script>` blocks and native HTML elements (e.g. `<dialog>`). Do not introduce React, Vue, Svelte, or other client frameworks unless explicitly requested.
- **Integrations:** `@astrojs/sitemap` (canonical site URL configured in `astro.config.mjs`)

## Commands

- `npm run dev` — start local Astro dev server
- `npm run build` — build static site into `dist/` (run to verify every change)
- `npm run preview` — preview the built `dist/` output locally

Node version is pinned in `.nvmrc`.

## Repository Layout

- `src/layouts/Base.astro` — HTML shell, metadata, Open Graph, Schema.org `ProfessionalService` JSON-LD, `<ClientRouter />`, and scroll-reveal script
- `src/pages/` — static routes: `index.astro`, `services.astro`, `about.astro`, `team.astro`, `contact.astro`, `404.astro`
- `src/components/` — shared UI pieces:
  - `Header.astro`, `Footer.astro`, `Logo.astro` (horizontal lockup using `/images/logo-mark.png` + `/images/logo-wordmark.png`)
  - `WorkShowcase.astro` ("Products in production" dark showcase + native `<dialog>` quick-view modal)
  - `Icon.astro` (inline 24×24 stroke SVG icons)
  - `Address.astro`, `CtaBand.astro`, `PageHeader.astro`, `PhotoStrip.astro`
- `src/data/contact.ts` — canonical `EMAIL` and `PHONE` constants (phone display, `tel:`, and WhatsApp URL)
- `src/styles/global.css` — `@theme` tokens, base rules, band/button/tile/dialog utilities, and view-transition animations
- `public/images/` — static assets served at `/images/...`
- `legacy/` — gitignored historical BeTheme reference export; do not modify or reference in `src/`

## Design & Content Conventions

- **Palette (`@theme` in `src/styles/global.css`):**
  - Dark charcoal bands: `--color-ink-900` (`#2c2c2c`)
  - Dark portfolio band: `--color-forest-950` (`#0c1613`)
  - Brand emerald accents: `--color-brand-500` (`#239963`), `--color-brand-700` (`#177d4e`), `--color-brand-400` (`#5cb88b` on dark backgrounds)
  - Light section ground: `--color-ink-50` (`#f7f7f7`); body copy: `--color-ink-700` (`#444444`)
- **Typography:**
  - `Lato` weight `300` (`font-display font-light`) for all headings — do not bold headings.
  - `Roboto` (`font-sans`) for body copy and tracked uppercase labels (`.eyebrow`, nav links, buttons).
- **Layout & Components:**
  - Reuse `.wrap`, `.section`, `.band-dark`, `.band-green`, `.band-light`, `.pattern-geo`, `.btn`, `.link-more`, `.u-title`, and `.tile` rather than inventing conflicting spacing/button styles.
  - Keep buttons and cards crisp and square-edged to match the agency aesthetic.
- **Studio Positioning:**
  - DZ Developers is a small web & mobile product studio in Hadjout, Tipaza, Algeria (office & remote work).
  - Core technical stack referenced across the site: **Django, Vue, Flutter, PostgreSQL, Docker, REST APIs**. Keep portfolio items, copy, and badges consistent with this stack.

## ClientRouter & Scripting Rules

Because `Base.astro` enables Astro's `<ClientRouter />`:

1. Always attach event listeners inside a setup function invoked on both `astro:page-load` and `astro:after-swap` (plus immediate execution when appropriate).
2. Guard bindings idempotently (e.g. `el.dataset.bound === 'true'`) so listeners are not duplicated across navigations.
3. Reset global DOM state (such as `document.body.style.overflow = ''` when a modal is open) on `astro:before-swap`.
4. Elements using `data-reveal` are only hidden when `html.js` is present (set inline in `Base.astro` and preserved on `astro:before-swap`), keeping no-JS and crawler renders visible.

## Contact Flow & Single Sources of Truth

- Contact does not use a server-side form; it directs visitors to **Email**, **Phone**, and **WhatsApp** using `src/data/contact.ts`.
- `/contact` supports `?project=<Name>` (used by `WorkShowcase.astro`'s **Request similar project** CTA) to display a dismissible banner and pre-fill the `mailto:` subject/body and WhatsApp `text` query parameter.
- When updating contact info, studio address, or brand logo, keep `src/data/contact.ts`, `src/components/Address.astro`, `src/components/Logo.astro`, and the `organization` JSON-LD object in `src/layouts/Base.astro` in sync.

## Verification & Git

- Run `npm run build` after changes and verify all static routes build without errors or broken asset paths.
- Visually verify layout or interactive changes in a headless browser across desktop and mobile viewports when possible.
- Never commit `dist/`, `node_modules/`, `legacy/`, or local agent/tooling directories. Use concise, imperative commit messages.
