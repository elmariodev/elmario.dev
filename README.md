# elmario.dev

Mario Montano's portfolio, built with Astro, React 19 islands, TypeScript, Tailwind CSS v4, and shadcn/ui source components. It is a static site served by Cloudflare Workers static assets.

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321).

## Checks

```bash
pnpm check
pnpm build
pnpm format:check
pnpm audit
```

`pnpm preview` builds the site and serves `dist/` with `wrangler dev`, including the headers in `public/_headers`.

## Deployment

`wrangler.jsonc` deploys `dist/` as the Worker `elmario-dev` with no server code, on the custom domain `elmario.dev` (Cloudflare creates its DNS record). The workers.dev URL is off.

```bash
pnpm exec wrangler login   # once per machine
pnpm run deploy
```

Use `pnpm run deploy`, not `pnpm deploy`, which is a different pnpm command.

## shadcn/ui

`components.json` keeps the New York style, neutral tokens, CSS variables, and Lucide icons. Components are local source files under `src/components/ui`, so review registry changes before applying them.

```bash
pnpm dlx shadcn@latest add button --diff
```

Do not run `shadcn init` again.
