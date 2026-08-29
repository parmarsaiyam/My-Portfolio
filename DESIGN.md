# Design System — Saiyam Parmar Portfolio

The visual language for this site lives in **one file**: [`app/globals.css`](app/globals.css)
(~1,870 lines, sectioned by banner comments). Everything below documents what is
in that file and how to extend it without breaking the parts that were hard to
get right.

The system was ported from a Claude Design project (six artboards: Home,
Experience, Projects, Education, About, Contact). The artboards — not the
design system bundle that shipped alongside them — are the source of truth for
appearance; where the two disagreed, the artboards won.

---

## 1. Principles

1. **Tokens, never literals.** No component hard-codes a colour. Every surface,
   text tone and accent resolves through a custom property so the light theme is
   a token swap, not a second stylesheet.
2. **Dark carries depth on borders; light carries it on shadows.** Two different
   elevation strategies behind one pair of tokens (`--shadow-card`,
   `--shadow-lift`), which are `none` in dark.
3. **Motion is transform and opacity.** Anything that animates layout, blur
   radius, `box-shadow` or `background-position` gets rewritten. This is not a
   style preference — four separate jitter complaints traced back to exactly
   those properties.
4. **Negative space over decoration.** Section padding scales with the viewport
   (`clamp`) and lives in the layout primitives, so the site's breathing room is
   one edit.
5. **Progressive enhancement for scroll effects.** Reveals use
   `animation-timeline: view()` with `both` fill, so on browsers without support
   the animation plays once on load and settles visible. Content is never left
   at `opacity: 0`.
6. **Every effect has a reduced-motion answer.** Four separate
   `prefers-reduced-motion` blocks, plus a global duration clamp.

---

## 2. Stack and file map

| Concern | Location |
| --- | --- |
| Design tokens, all component CSS | `app/globals.css` |
| Root shell, fonts, theme bootstrap | `app/layout.tsx` |
| Page composition (shell → bg → nav → transition → footer) | `components/site/page-shell.tsx` |
| Nav links, résumé URL, socials, icon-tile map | `components/site/site-config.ts` |
| Ambient background + per-page orb variants | `components/site/site-background.tsx` |
| Official brand marks (generated) | `components/site/brand-icons.ts` |
| Brand-mark generator | `scripts/generate-brand-icons.mjs` |
| WebP pipeline | `scripts/optimize-images.mjs` |
| Six routes | `app/page.tsx`, `app/{about,contact,education,experience,projects}/page.tsx` |

Framework: **Next.js 14.2 App Router**, React 18, TypeScript. Tailwind is
present and its base/utilities layers are imported, but the site's own visual
language is hand-written CSS under the `sp-` prefix — Tailwind classes are not
the styling contract here. `components/ui` is the untouched shadcn set from
the original v0 scaffold; nothing in the six pages consumes it.

Fonts: **Inter** via `next/font/google`, exposed as `--font-inter`.
Icons: **Phosphor** (CDN stylesheet in `app/layout.tsx`) for generic glyphs, plus
vendored brand SVGs (§9).

---

## 3. Theming

Theme is a single attribute on `<html>`:

```
:root                    →  dark  (default)
:root[data-theme=light]  →  light
```

Applied before first paint by a blocking inline script in `app/layout.tsx`
reading `localStorage['sp-theme']`, so the dark default never flashes on a
light-theme reader. `SiteNav` toggles by reading the attribute at click time
rather than mirroring it into React state — mirroring produced a hydration
flash where the icon rendered dark-first and swapped.

The sun/moon icons swap in **CSS**, not JS, for the same reason:

```css
.sp-ico-light { display: none; }
:root[data-theme="light"] .sp-ico-dark  { display: none; }
:root[data-theme="light"] .sp-ico-light { display: inline-block; }
```

### Adding a token

Define it in **both** blocks. A token that exists only in `:root` silently
inherits its dark value into light mode, which is how the light theme broke the
first time.

---

## 4. Colour

### Surfaces and text

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#0a0a0b` | `#f4f4f2` | Page ground |
| `--card` | `#111114` | `#ffffff` | Raised card |
| `--card2` | `#17171b` | `#ebebe8` | Recessed / secondary fill |
| `--chip` | `rgba(255,255,255,.055)` | `rgba(0,0,0,.055)` | Chip and hover wash |
| `--rule` | `rgba(255,255,255,.075)` | `rgba(0,0,0,.13)` | Hairlines and borders |
| `--ink` | `#fafafa` | `#0f0f11` | Primary text |
| `--mute` | `#a1a1aa` | `#4b4b53` | Body / secondary text |
| `--faint` | `#85858e` | `#6b6b73` | Tertiary, timestamps |

The light ground is deliberately **warm off-white**, not `#fff` — white cards
have to separate from it. `--rule` sits at `.13` alpha in light; at the dark
theme's `.075` the borders vanished entirely. `--faint` was `#71717a` in dark
(3.90:1) and is now `#85858e` (5.15:1).

### Accents

Six accents, each redefined per theme. Dark uses the bright 400-level tone;
light drops to a 700/800-level tone so it stays legible on white.

| Token | Dark | Light |
| --- | --- | --- |
| `--blue` | `#38bdf8` | `#0369a1` |
| `--purple` | `#c084fc` | `#6b21a8` |
| `--green` | `#4ade80` | `#15803d` |
| `--amber` | `#fbbf24` | `#92600a` |
| `--orange` | `#fb923c` | `#c2410c` |
| `--rose` | `#fb7185` | `#be123c` |

`--blue` is the default accent (`--accent`), used for focus rings, selection,
active nav state and the primary button.

**The `--accent-c` convention.** Components that come in accent variants read a
local `--accent-c`, set inline at the call site:

```tsx
const accent = (color: string) => ({ "--accent-c": color }) as React.CSSProperties
<div className="sp-skill" style={accent("var(--purple)")}>
```

This is why one CSS rule covers six colour variants of every card, pill, badge
and dot. Custom properties aren't in `React.CSSProperties`, hence the cast — it
is confined to that one helper per page.

### Solid fills

Text sitting **on** a filled accent uses a separate foreground token, because
the value that works in dark inverts in light:

- `--on-accent` — `#06121c` dark, `#ffffff` light
- `--on-accent-green` — `#062b12` dark, `#ffffff` light

Icon tiles get their own scale. In dark, accents are deepened toward black
(`color-mix(in srgb, var(--blue) 82%, #000)`) so a white glyph reads; in light
they use the accent straight — mixing toward black there produced near-black
tiles. Consumed through `TILE` in `site-config.ts`, keyed `blue | purple |
orange | rose | green | amber | neutral`.

### Contrast contract

- Body and label text: **4.5:1** minimum against its own surface.
- Icons, borders, graphic marks: **3:1** minimum.

Both themes were verified by computing relative luminance per pair. Known past
failures, all fixed: light-mode buttons at 1.49:1, light-mode cards at 1.01:1,
dark `--faint` at 3.90:1, dark orange tile at 2.91:1.

---

## 5. Typography

Single family (Inter), weight carries the hierarchy — 800 for display, 700 for
labels, 500 for nav, 400 body.

| Role | Size | Tracking | Notes |
| --- | --- | --- | --- |
| Hero `h1` | `clamp(34px, 6.1vw, 66px)` | `-0.038em` | `line-height: 1`, weight 800 |
| Hero tagline | `clamp(17px, 2.05vw, 23px)` | — | `--mute` |
| Hero body | `15.5px` | — | |
| Page `h1` (`.sp-page-h1`) | `clamp(34px, 6vw, 64px)` | `-0.045em` | `line-height: 1.02` |
| Page lead (`.sp-page-lead`) | `clamp(16px, 1.9vw, 19px)` | — | `text-wrap: pretty` |
| Section `h2` (`.sp-sec-head h2`) | `clamp(26px, 3.8vw, 42px)` | `-0.04em` | `white-space: nowrap` |
| Body | `15px` / `1.7` | — | Set on `body` |
| Eyebrow labels | `11.5–13px` | `.09–.13em` | Uppercase, weight 700–800 |

**Tracking scales with size.** Tight negative tracking reads as premium at 86px
and cramped at 66px — when the hero shrank, tracking eased from `-0.045em` to
`-0.038em`. Keep that relationship if you resize.

---

## 6. Layout and spacing

```css
.sp-wrap    { max-width: 1240px; padding-inline: clamp(22px, 5vw, 72px); }
.sp-hero    { min-height: calc(100dvh - 68px); display:flex; align-items:center; }
.sp-page    { padding-block: clamp(56px,7vw,104px) clamp(80px,9vw,132px); }
.sp-section { padding-bottom: clamp(76px, 9vw, 140px); }
.sp-section-tight { padding-bottom: clamp(64px, 8vw, 120px); }
```

`68px` in `.sp-hero` is the sticky bar's height — the hero centres in exactly
the space left below it, so the first screen is fully occupied without pushing
content under the nav.

Both project shots — `.sp-shot` on Home and `.sp-project-shot` on Projects —
are **16 / 9**, matching the project graphics. They were 16/11 and 16/8; at
those ratios an `object-fit: cover` crop clipped the title block that every one
of those compositions carries in its top-left corner.

### Radii

`999px` pills · `26px` reward/large panels · `24px` skill cards · `18px` tech
tiles · `13px` badges · `11–12px` nav links and small controls.

### Elevation

| Token | Dark | Light |
| --- | --- | --- |
| `--shadow-card` | `none` | `0 1px 2px /.05`, `0 10px 28px -14px /.14` |
| `--shadow-lift` | `none` | `0 2px 4px /.06`, `0 18px 40px -16px /.20` |

Hover raises a card from `--shadow-card` to `--shadow-lift` plus
`translateY(-4px)`. In dark, only the border colour and the lift read — which is
correct for the medium.

---

## 7. Components

All classes are prefixed `sp-`. The main families:

**Navigation** — `.sp-navbar` (sticky, `backdrop-filter: blur(12px)`),
`.sp-nav`, `.sp-brand`, `.sp-navlink` (`[aria-current="page"]` for active),
`.sp-navsep`, `.sp-theme-btn`, `.sp-navtoggle`, `.sp-drawer`. Below 900px the
link row hides and the drawer takes over, animating `max-height` + `opacity`.
Drawer closes on navigation, Escape, outside pointerdown, and link tap.

**Buttons** — `.sp-btn` base (`999px`, `12px 22px`), then `.sp-btn-primary`
(accent fill, `--on-accent` text) or `.sp-btn-ghost` (`--card2` + `--rule`).
Trailing icons nudge directionally on hover: arrows translate, download drops,
paper-plane translates and rotates.

**Pills and badges** — `.sp-pill` is the hero status treatment: a two-stop
`140deg` gradient from `--accent-c` 26%→9%, 45% border, an inset top highlight
and a soft accent drop shadow; `11.5px / 800 / .09em`, uppercase.
`.sp-pill-status` is the heavier variant with a pulsing `.sp-blip`. Lighter
relatives: `.sp-badge`, `.sp-metapill`, `.sp-metaplain`, `.sp-tagpill`,
`.sp-chip`, `.sp-tag`.

**Cards** — `.sp-pcard` (project), `.sp-tech` (tech tile), `.sp-skill` (skill
group with `.sp-skill-dot` + uppercase accent heading), `.sp-statcard`,
`.sp-habit`, `.sp-feature`, `.sp-step`, `.sp-channel`. Shared idiom:
`--card` fill, `--rule` border, `--shadow-card`, and on hover a lift plus an
`--accent-c` border mix.

**Section heading** — `.sp-sec-head` = `h2` + `.sp-sec-rule`, a gradient
hairline that draws itself in with a scroll-linked `scaleX`.

**Page header** — `PageHeader` component renders `.sp-page-emoji` →
`.sp-page-h1` → `.sp-page-lead`, each on a staggered entrance. Every inner page
opens with it.

**Image slot** — `ImageSlot` renders the real image when present and a labelled
dashed placeholder when not, so unfilled design slots are visible rather than
broken.

**Project gallery** — `ProjectGallery` is the multi-shot variant of the image
slot, used where a project needs more than one screenshot. Native horizontal
scroll-snap does the work (swipe on touch, trackpad on desktop); arrows and dots
are layered on for pointer users, and the active slide is derived from real
`scrollLeft` so a swipe, a fling and an arrow press always agree. Each slide is
an `ImageSlot`, so a missing file degrades to the standard placeholder. Arrows
are hover-revealed where a pointer exists and permanently visible on touch. It
belongs inside `.sp-project-shot` on the Projects page — **not** inside the Home
cards, which are wrapped in a `<Link>` and cannot legally contain buttons.

**Scroll reward** — `ScrollReward` fires once at the bottom of a page via
IntersectionObserver (`threshold: 0.45`), radiating 14 pre-computed sparks.
Deterministic positions so SSR and client render identically. Falls back to
plain-visible with no observer or under reduced motion.

**Count-up** — `CountUp` counts to its target on first intersection, and
server-renders the final value so the number is correct with JS disabled and for
crawlers.

---

## 8. Motion

### Reveal classes

| Class | Keyframe | Range |
| --- | --- | --- |
| `.rv-scroll` | `rv` (fade + 26px up) | `entry 0% cover 18%` |
| `.rv-scroll-s` | `rvs` (fade + scale .86) | `entry 0% cover 14%` |
| `.rv-scroll-c` | `rv` | `entry 0% cover 16%` |

All use `animation-timeline: view()` and `both` fill. Stagger by setting
`animationDelay` inline (`${i * 0.04}s` in the tech grid).

### Ambient keyframes

`spin` (aura, 22s) · `aurora` (140s conic sweep) · `orb1/2/3` (36/46/54s drifts)
· `float` (portrait, 9s) · `halo` · `blip` · `nameglow` (5.5s) · `growX` ·
`pageenter`.

### Route transition

`PageTransition` keys on `pathname`, so `.sp-enter` (`pageenter`: 16px rise +
fade, 500ms) replays on every navigation.

### Standing rules — do not break these

- **Never animate `filter`, `box-shadow`, `padding`, or `background-position`.**
  Each of these caused the "jittery" report: grain stepping on `steps(5)`, the
  nav condensing its padding on scroll, orbs transforming un-promoted blur
  layers, dots pulsing a `box-shadow`. All four are now transform/opacity.
- **Promote blurred layers.** Any element with `filter: blur()` that also
  animates gets `will-change: transform; transform: translateZ(0);` or it
  re-rasterises every frame.
- **The name never disappears.** `.sp-hero-title` is painted with a solid
  `color` and *never participates in an animation that could hide it*. The
  effect is a `text-shadow` pulse (`nameglow`) on the text itself. A previous
  version used `background-clip: text` + `color: transparent` with a moving
  background — when the background moved off, the glyphs had nothing under them
  and the name vanished. Do not reintroduce that pattern.
- **Hover effects are gated** behind `@media (hover: hover)`, and neutralised
  under `@media (hover: none)`, so touch taps don't leave elements stuck.

### Reduced motion

A global block clamps `animation-duration` to `.01ms` and
`animation-iteration-count` to 1, disables smooth scroll, and near-zeroes
transitions. Targeted blocks additionally disable the reward transition, the
sparks, the drawer transition and the page-enter animation, and neutralise hover
transforms.

---

## 9. Ambient background

One fixed, clipped container (`.sp-bg`) holds every ambient layer so none of
them can contribute page overflow:

```
.sp-bg (fixed, overflow:hidden, pointer-events:none, aria-hidden)
 ├── .sp-aurora   conic sweep, radial-masked, 140s rotate, no blur filter
 ├── .sp-orbs     2–3 blurred radial glows, slow drifts
 └── .sp-grain    static SVG fractal-noise tooth
```

`SiteBackground` takes a `variant` (`home | about | experience | projects |
education | contact`); each picks its own orb colours and placement, so the six
pages feel related but not identical. Intensity is token-driven — `--orb-opacity`,
`--halo-opacity`, `--aura-opacity`, `--grain-opacity` all drop in light mode.

Below 900px, grain and aurora are removed entirely and orb blur drops from
70–80px to 48px: it is the most expensive thing on the page and the least
visible on a phone.

---

## 10. Iconography

**Generic glyphs** — Phosphor, via two CDN stylesheets in `app/layout.tsx`
(`ph` regular and `ph-fill`). Used for UI affordances and for three tech tiles
that have no official mark.

**Brand marks** — official SVG paths, vendored at build time into
`components/site/brand-icons.ts` by `npm run generate:icons`. Sources are
`simple-icons` (CC0, a devDependency) and one vendored devicon file
(`scripts/vendor/playwright-plain.svg`, MIT — vendored rather than adding a
147 MB dependency for a single mark).

The generator does more than copy paths. Each brand's published hex is checked
against both card surfaces and **nudged toward white or black until it clears
3:1**, per theme. Several official colours are unreadable as-is: MySQL, Python
and TypeScript are too dark on `#111114`; Netlify's `#00C7B7` is too bright on
white. The adjusted pair is emitted as `dark` / `light` and consumed as:

```css
.sp-tech { --accent-c: var(--brand-dark, var(--blue)); }
:root[data-theme="light"] .sp-tech { --accent-c: var(--brand-light, var(--blue)); }
```

`TechIcon` renders an inline `<svg>` with `fill="currentColor"` and
`aria-hidden` (the visible label carries the name). Because the paths render
server-side into HTML, **16 brand marks add nothing to the client bundle** —
shared First Load JS is unchanged at 87.1 kB.

Currently 16 marks; 3 tiles use neutral Phosphor glyphs — Allure (no mark
exists in either library), CI/CD (a practice, not a product), and **AWS**
(Simple Icons removed every Amazon/AWS mark at Amazon's trademark request).

### Adding a tech tile

1. If it has an official mark, add it to `ICONS` in
   `scripts/generate-brand-icons.mjs` (`simple("slug")`, or `vendored()` for an
   SVG you drop into `scripts/vendor/`).
2. `npm run generate:icons`.
3. Append to `TECH` in `app/page.tsx` — `{ label, brand }` for a real mark, or
   `{ label, phosphor, color }` for a neutral glyph.

---

## 11. Responsive

| Breakpoint | What changes |
| --- | --- |
| `hover: none` | All hover transforms neutralised |
| `≤ 900px` | Nav collapses to drawer; grain + aurora removed; orb blur → 48px |
| `≤ 640px` | Timeline reflows; primary buttons go full-width; icon boxes shrink to 42px; brand marks → 32px; footer left-aligns |
| `≤ 380px` | Brand type and nav toggle shrink |

Fluid `clamp()` sizing means these are refinements, not the primary mechanism —
most of the layout adapts continuously. Grids use
`repeat(auto-fit, minmax(min(Npx, 45%), 1fr))` so column counts fall out of the
available width rather than being enumerated per breakpoint.

Tap targets: 44–48px minimum (nav toggle 44px, drawer links 48px min-height).

---

## 12. Accessibility

- Visible focus everywhere: `*:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }`
- Nav marks the active route with `aria-current="page"`, not colour alone.
- The drawer toggle carries `aria-expanded` / `aria-controls`; the closed drawer
  is `inert` so its links leave the tab order.
- Decorative icons are `aria-hidden` where a text label is adjacent.
- Ambient background is `aria-hidden`.
- `:target { scroll-margin-top: 96px }` so anchors clear the sticky bar.
- Contrast contract per §4; reduced-motion support per §8.

**React 18 note:** there is no boolean `inert` prop. Passing `inert={true}` logs
"Received `true` for a non-boolean attribute". The `drawerInert()` helper in
`site-nav.tsx` returns `{ inert: "" }` cast to element props.

---

## 13. Hard-won rules

**`overflow-x: clip`, never `hidden`, on `.sp-shell`.** `overflow-x: hidden`
forces `overflow-y` to compute to `auto`, turning the element into a scroll
container. That stops the sticky nav from sticking *and* makes every
`animation-timeline: view()` reveal resolve against a scrollport that never
scrolls — so reveals stay at `opacity: 0` forever. `clip` trims the same
overflow without creating a scroll container. This was the "scrolling bug".

**One entrance animation per element.** An entrance ending in
`transform: none` (from `both` fill) overrides any static transform on the same
element. The About photo tilt broke this way — hovering "straightened" a card
that was already straight. Fix: entrance on the wrapper (`.sp-photo-wrap`),
static tilt on the child (`.sp-photo`, via `--rot`).

**Clear `.next` after router-shape changes.** Leftover pages-router artifacts
produce `Cannot find module './124.js'` 500s. `rm -rf .next` and rebuild.

**Check brace balance after editing `globals.css` in bulk.** A stray `}` is a
PostCSS syntax error that 500s every route at once.

---

## 14. Workflows

```bash
npm run dev               # local
npm run build             # production build (9 static pages)
npx tsc --noEmit          # typecheck — should be 0 errors
npm run optimize:images   # PNG/JPEG in public/images → WebP
npm run generate:icons    # regenerate brand-icons.ts
```

**Images.** Drop the original PNG/JPEG into `public/images/`, add its basename
to `MAX_WIDTH` in `scripts/optimize-images.mjs` with the widest CSS size it will
ever display at (doubled for 2× DPR), and run the script. Originals stay as the
archival source; only the `.webp` output is referenced. Quality 80. The initial
pass took the image payload from 1,674 KB to 25 KB.

macOS note: `sips` cannot write WebP and ImageIO offers only HEIC/AVIF, which is
why `sharp` is a devDependency.

**Adding a page.** Wrap in `<PageShell variant="...">`, open with
`<PageHeader>`, use `.sp-wrap` + `.sp-page` for the container, `.sp-section` per
block, and `.rv-scroll*` on anything that should reveal. Add the route to
`NAV_LINKS`, and an orb variant to `VARIANTS` in `site-background.tsx`.

---

## 15. Open items

- **Project shots are wired but not yet on disk.** All five paths are
  referenced (`prompt-automation`, `performance-gate`, `kanchan-delivery`,
  `kanchan-live`, `unit-test-automation`); until the files land, `ImageSlot`
  shows its placeholder. Save the sources as PNG in `public/images/` under those
  exact basenames and run `npm run optimize:images`.
- **Remaining design-project assets** need `/design-login` from an interactive
  session: `public/images/bike.jpg`, `public/images/lake.jpg` (the About grid
  falls back to placeholders) and `public/resume-saiyam-parmar.pdf`.
- **AWS mark** — drop an official SVG into `scripts/vendor/` and the generator
  will wire it like Playwright.
- **Phosphor loads from a CDN.** Two `unpkg` stylesheets in `app/layout.tsx` are
  the site's only runtime third-party request. Self-hosting the subset actually
  used would remove it.
- **The `components/ui` directory is dead weight** — the full shadcn set from the original
  v0 scaffold, unreferenced by any of the six pages. Tree-shaking keeps it out
  of the bundle, but it could be deleted.
