# mc.esaps.net

The homepage and public texture library for 喵喵 ap~!, a Minecraft server.
A static Astro site: pages prerender to plain HTML and deploy as static files.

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

- `src/pages/index.astro` — the server homepage
- `src/pages/textures/` — public texture library list and detail pages
- `src/components/` — homepage sections, library components, small UI primitives
- `src/layouts/BaseLayout.astro` — document shell, SEO metadata, theme script
- `src/lib/` — site constants and public texture library API client
- `src/styles/globals.css` — Tailwind v4 theme tokens
- `public/` — favicon, Open Graph image, `robots.txt`

The library detail pages (`/textures/{id}/`) and `sitemap.xml` are generated at
build time from the live public API; the library list fetches its data in the
browser.

## Deployment

The build is a static `dist/` directory. It is served as the landing page of
the AsterYggdrasil instance at `mc.esaps.net` via `frontend.landing_mode = "dir"`
pointed at the build output; the Yggdrasil panel itself stays under `/app`.
