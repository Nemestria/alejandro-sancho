# alejandro-sancho — Vértigo portfolio

## What this is
The personal portfolio of Vértigo (Alejandro Sancho), rebuilt from zero (started 2026-12-10) with the Vértigo brand.
Two levels in one site:
1. **Showcase** (`/`): scrollable portfolio of work, workflow and skills. Mobile-first, modern motion (GSAP + ScrollTrigger + Lenis), measured R3F/Three.js to show 3D skill.
2. **Perspectivas** (universes) (`/perspectivas/<name>/`): self-contained "unique" web experiences, often desktop-first (mouse, WASD). Each loads only its own code. On phones a universe shows a cover (short video) + "open it on a computer", plus its simple fallback if it has one.

## Stack
- Astro 7.3 (static output) + `@astrojs/react` islands. Astro pinned to ~7.3 because 7.4+ needs Node >= 22.22 (local Node is 22.20).
- React 19, three, @react-three/fiber, @react-three/drei, gsap, lenis.
- pnpm. `pnpm dev` (http://localhost:4330; 4321 is the review panel) · `pnpm build`· `pnpm tokens` (regenerates src/styles/tokens.css from vertigo-stuff) · `pnpm check` (tsc) · `pnpm lint` (oxlint).

## Layout
- `src/pages/` — routes: `index.astro` (es), `en/`, `ca/` → `components/Home.astro`; `trabajo/[slug].astro` (case studies from `src/content/trabajo/*.md`, Spanish first).
- `src/components/` — showcase sections. `src/islands/` — React/R3F islands (client:only). `src/scripts/` — motion (GSAP + Lenis), pixel reveal (Bayer), heroText (pointer aberration on the headline letters).
- `src/i18n/ui.ts` — all showcase copy. Spanish is the user's own text (2026-12-11, from `../vertigo-stuff/.auto/marca/textos_portfolio_2026-12-11.md`); EN/CA adapted by Claude from it. Also `TOOLS` (each tool: logo key, provisional monogram, what it's for) and `skills`. `src/i18n/icons.ts` = Simple Icons paths (CC0) in one ink; `components/ToolIcon.astro` draws a logo or a PROVISIONAL monogram (3ds Max, ZBrush, Substance Painter/Designer, Marmoset, RizomUV) until the user draws those.
- `components/Hero.astro` — no visible headline (sr-only h1): the brand V centred over the sea, same size/place as the loader's V, plus a console line whose ending types and rotates (`scripts/typer.ts`, also used by the contact title).
- `src/islands/HeroField.tsx` — the hero: full-bleed WebGL sea of pixelated waves drawn in ASCII (default; `?fondo=dither` = 1-bit Bayer variant). The pointer throws ripples and, around it, the field splits chromatically and burns orange. `src/scripts/heroText.ts` applies a lighter version of that aberration to the headline letters. No lens and no 3D object in the hero (user, 2026-12-10).
- `src/components/Loader.astro` + `src/scripts/loader.ts` — loading screen on every page: the brand isotype (parsed from `public/brand/vertigo_isotipo-oscuro_v01.svg`) assembling in a loop (diagonals fall as a dither gradient → orange burst → dot thrown out → V + dot) inside a progress ring. Real progress (DOM, fonts, load, hero first frame) with a minimum time; 10 s safety; no JS = no loader. Review mode: `?cargador=demo` (never leaves).
- `src/scripts/cardTilt.ts` + `components/Work.astro` — work cards as holograms, after the crt-room HoloCard in the Vértigo palette: 4:5 cards with air between them, volume (3 glass plates), bloom, moving glare, scanlines, light flicker, idle drift, tilt toward the mouse (8°/6°, gentler than the CRT), projector light underneath; orange border on hover; tap / click / Enter flips to the back (summary, tags, «Ver el caso»). Hidden face is `inert`.
- `src/islands/blockouts.tsx` — PLACEHOLDER primitive models (camera, computer, console) until the user's GLBs exist. `PerspectivasScene.tsx` draws them through an ASCII pass (same glyphs and cell as the hero, sketch lines at silhouettes/creases, orange on hover) so they read as deliberate sketches (user, 2026-12-11). Shared glyph atlas + token helpers: `src/islands/ascii.ts`.
- `components/Perspectivas.astro` — names glitch and rebuild on first view / hover / focus (`scripts/glitch.ts`); archived ones carry a tag.
- `components/Contact.astro` + `api/contact.js` — own form → Vercel function (root `api/`, Web `POST` handler, no adapter) → Resend REST. Nothing stored; honeypot field. Env vars in Vercel: `RESEND_API_KEY`, `CONTACT_TO`, optional `CONTACT_FROM` (default is Resend's test sender, which only delivers to the Resend account's own address). `pnpm dev` has no `/api`: the form shows its error message locally.
- `src/components/Header.astro` — desktop nav; on phones a native `popover` menu (no JS to open/close).
- Content: a case with `oculto: true` is left out of the cards, its page and the sitemap (Diseño gráfico, until the user supplies pieces). Card images are WebP in `public/projects/` (the jpg/png stay for the crt-room universe).
- `src/pages/sitemap.xml.ts` (generated from the routes), `src/pages/404.astro`, share image `public/brand/vertigo_og_v01.png` (a frame of the real hero at 1200×630; re-capture it if the hero copy changes).
- `src/universes/<name>/` — one folder per universe, with its own design system. Never import showcase code from a universe or vice versa.
- `src/pages/perspectivas/<name>.astro` — the page that mounts a universe.
- `docs/<universe>/` — that universe's own docs.
- `public/` — static assets (the crt-room GLBs live at the root of `public/` because its code loads them by absolute path).

## Perspectivas (universes)
| Universe | Route | Notes |
|---|---|---|
| crt-room | `/perspectivas/crt-room/` | The original 3D entry experience (room, computer, arcade, WASD, CRT). Archived as-is, tag `crt-room-v1`. Docs: `docs/crt-room/`. Its screen keeps embedding the Y2K portfolio (`mainRepo`), which stays as it is. |

## Brand
- Showcase uses only Vértigo tokens (source: `../vertigo-stuff/marca/tokens.json`, decisions in `../vertigo-stuff/.auto/marca/universo/vertigo.md` §3). No loose hex values.
- References: basement.studio (structure: black, huge headline, 1 px grids) + buttermax.net (work shown as touchable 3D objects). Differentiated with Bayer dither / ASCII and pointer chromatic aberration. The glass lens is NOT used on the portfolio (user, 2026-12-10).
- Type: Geist (logo, H1-H3) + Office Code Pro (text, labels, figures; self-hosted OTF in `public/fonts/`, replaced Terminal Grotesque on 2026-12-10). Page ground: the moodboard dot grid (`--fondo`, fixed, 24 px pitch); opaque cells use `background: var(--fondo)` so the grid stays continuous.
- No AI-generated art. Effects are procedural (CSS, SVG, canvas, GLSL).

## Dev notes
- If islands fail with "Failed to fetch dynamically imported module", Vite re-optimized deps mid-session: every bare import used by islands/scripts must be in `optimizeDeps.include` (astro.config.mjs); restart with `pnpm dev --force` and hard-reload the tab.
- The `THREE.Clock` deprecation warning comes from @react-three/fiber 9.6 itself, not from our code.

## Rules
- Check every showcase change at 390 / 768 / 1280 px.
- Respect `prefers-reduced-motion`; on phones cap DPR, render 3D only when on screen.
- Never push or deploy without the user's OK. Vercel project `alejandro-sancho` (preset Astro since 2026-12-11) serves **soyvertigo.vercel.app**; alejandro-sancho.vercel.app 308-redirects there. Env vars: `CONTACT_TO` set; `RESEND_API_KEY` is the user's to add.
