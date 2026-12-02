# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Project Overview

Mario Montano's portfolio: a single static page built with Astro, React 19 islands, TypeScript, and Tailwind CSS v4, served by Cloudflare Workers static assets.

## Architecture

- `src/pages/index.astro` - the page, in this order: Header, Hero, Experience, Projects, About, Stack (`#capabilities`), Contact, Footer. `src/pages/404.astro` is the not-found page.
- `src/layouts/BaseLayout.astro` - `<head>` metadata, JSON-LD, fonts, and the theme script.
- `src/components/sections/*.astro` - static sections. They render to HTML at build time and ship no JavaScript.
- React islands (hydrated with `client:visible`): `hero/agent-orchestration.tsx`, `experience/automation-relay.tsx`, `sections/projects-section.tsx` (with `ui/lightbox.tsx`), and `contact/copy-email-button.tsx`. Keep a component static unless it needs state or effects in the browser.
- `src/components/ui/` - shadcn/ui source components. In `.astro` files use `cn(buttonVariants(...), "...")` on a plain `<a>` instead of `<Button asChild>`.
- `src/lib/` - `cn()`, social links, the reduced-motion hook, and `buildImageSets()`.

### Theme

Dark is the default. An inline script in `BaseLayout.astro` sets the `dark` class on `<html>` before first paint from `localStorage.theme` (`"light"`, `"dark"` or `"system"`). `src/components/theme/ThemeToggle.astro` flips it. Style both themes with the CSS variables in `src/styles/globals.css` and the `dark:` variant; do not add another theme library.

### Images

Project screenshots live in R2 behind `https://assets.elmario.dev`. `buildImageSets()` (`src/lib/remote-images.ts`) downloads them during the build and writes resized WebP copies to `dist/_astro`; `RemoteImage` renders them with `srcset`. A new remote image must be added to the list in `index.astro`. Videos still stream from `assets.elmario.dev`.

### Fonts

Montserrat, Archivo Black, and JetBrains Mono come from the Astro fonts API (`fonts` in `astro.config.mjs`, Google provider). The build downloads and self-hosts them; `<Font>` in the layout adds the `@font-face` rules and preloads.

### Static files

Cloudflare Web Analytics loads from a script tag at the end of `BaseLayout.astro`, only in production builds.

`public/` holds icons, `manifest.json`, `robots.txt`, `sitemap.xml`, `og-image.png` (1200x630 share image), and `_headers` (security headers and CSP, applied by Cloudflare). Update the CSP in `_headers` when the page loads something from a new origin.

### Path aliases

`@/*` maps to `src/*`. Use it instead of relative imports.

## Commands

```bash
pnpm dev            # http://localhost:4321
pnpm check          # astro check (types for .astro and .tsx)
pnpm build          # static site in dist/
pnpm preview        # build, then serve dist/ with wrangler dev like production
pnpm run deploy     # build and deploy to Cloudflare
pnpm format
```
