# mc.esaps.net

The homepage for 喵喵ap~!, a Minecraft server. A single static Astro page: it
prerenders to plain HTML and is deployed as static files.

## Development

Uses bun.

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # static output in dist/
bun run preview  # serve dist/
bun run check    # astro check (type check)
bun run lint     # biome check
bun run format   # biome format --write
```

## Structure

- `src/pages/index.astro` — the single page, composing the sections
- `src/layouts/BaseLayout.astro` — document shell, SEO metadata, theme script
- `src/components/sections/` — hero, features, download, tutorial, rules
- `src/components/ui/` — shared button, card, badge, accordion primitives
- `src/styles/globals.css` — Tailwind v4 theme tokens and utilities
- `public/` — favicon, Open Graph image, `robots.txt`

`src/pages/sitemap.xml.ts` emits the sitemap at build time.

## Deployment

The build is a static `dist/` directory. It is served as the landing page of
the AsterYggdrasil instance at `mc.esaps.net` via `frontend.landing_mode = "dir"`
pointed at the build output; the Yggdrasil panel itself stays under `/app`.
