# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Players who want to join the 喵喵 ap~! Minecraft server, returning players who need the skin site or the modpack download, and visitors browsing the public texture library.

## Product Purpose

This site is the front door for the 喵喵 ap~! Minecraft server. It should tell a visitor what the server is, how to get in (skin-site account, launcher auth, server address, modpack), and route them into the AsterYggdrasil skin site at `/app`, while also serving the public texture library at `/textures`.

## Positioning

One place for the server address, the three-step joining path, the modpack downloads, and the server's own skin site. The skin site is part of the same origin (`mc.esaps.net/app`) and authenticates launchers through authlib-injector.

## Operating Context

- Deployed as static files (`dist/`) served by the AsterYggdrasil landing directory (`frontend.landing_mode = "dir"`); the panel lives under `/app`, APIs under `/api`, and `/textures` is owned by the landing directory.
- Server address: `mc.esaps.net`; Yggdrasil API root: `https://mc.esaps.net/api/yggdrasil` (launchers that support API Location Indication may use `https://mc.esaps.net`).
- Live map: `https://map.mc.esaps.host`.
- Modpack downloads: `https://esap.cc/meowap.in` (mainland China) and `https://esap.cc/meowap.out` (international); the pack bundles the PCL2 launcher.
- Public texture library API is anonymous and same-origin: `/api/v1/pub/texture-library/tags`, `/textures`, `/textures/{id}`, `/api/v1/pub/texture-previews/{hash}/{file_name}`, `/api/v1/texture-images/{hash}`.

## Capabilities and Constraints

- Static Astro site with small React islands; no server runtime.
- Homepage sections: join steps, skin-site entry, features, modpack download, rules.
- Public texture library list and detail pages built on the public API.
- Login and registration are handled by AsterYggdrasil at `/app/login` and `/app/register`; `POST /api/v1/me/wardrobe/textures/{id}/copy` copies a published texture to the signed-in user's wardrobe.
- Copying to wardrobe requires the browser session cookie and the `X-CSRF-Token` header (cookie name from `/api/v1/pub/frontend-config`).
- Landing CSP is configured on the AsterYggdrasil side; inline scripts and same-origin API calls are needed.

## Brand Commitments

- Keep the existing warm orange identity and Fredoka / Nunito / Geist Mono typography; dark mode follows the system preference.
- Copy is Chinese (zh-CN) and addresses players directly.

## Evidence on Hand

- `public/favicon.ico`, `public/og-image.webp` (existing brand assets).
- Live Yggdrasil public config and texture library API responses (verified 2026-12-26: one published skin, texture library enabled, registration enabled, captcha required).

## Product Principles

1. Getting into the server is the primary job: the skin site is the main call to action, copying the address is secondary.
2. Every server-side instruction is copyable and concrete.
3. The landing page owns the texture library experience end to end.
4. No invented proof or metrics; only facts already true of the server.

## Accessibility & Inclusion

Standard WCAG AA for a player-facing landing page: keyboard-operable controls, visible focus rings, AA contrast in both themes, reduced-motion support.
