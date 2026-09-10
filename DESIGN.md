# Design system — Saiyam Parmar portfolio

The visual language lives in **one file**: [`app/globals.css`](app/globals.css), sectioned by
banner comments. This documents what is in it and how to extend it without
breaking the parts that were hard to get right.

---

## 1. Principles

1. **Tokens, never literals.** No component hard-codes a colour, a size or a
   radius. Everything resolves through a custom property, so the light theme is
   a token swap rather than a second stylesheet.
2. **One ramp per dimension.** `--step-*` for type, `--sp-*` for space,
   `--r-*` for radii. A component that wants "one step larger" moves along the
   ramp instead of inventing `18.5px`.
3. **Dark carries depth on borders; light carries it on shadows.** Two
   elevation strategies behind one pair of tokens (`--shadow-card`,
   `--shadow-lift`), both `none` in dark.
4. **Hierarchy over decoration.** The ambient layer is deliberately quiet. If a
   section needs to stand out it gets space and type weight, not a gradient.
5. **Motion is transform and opacity.** Anything animating layout, blur radius,
   `box-shadow` or `background-position` gets rewritten — those were the source
   of every jitter complaint this site has had.
6. **Every effect has a reduced-motion answer.** A global duration clamp plus
   targeted blocks per component.

---

## 2. File map

| Concern | Location |
| --- | --- |
| Tokens and all component CSS | `app/globals.css` |
| Icon subset (generated) | `app/phosphor.css` + `public/fonts/` |
| Root shell, fonts, metadata, JSON-LD | `app/layout.tsx` |
| Page composition (shell → bg → nav → transition → footer) | `components/site/page-shell.tsx` |
| Nav links, socials, icon-tile map | `components/site/site-config.ts` |
| Case-study content | `lib/projects.ts` |
| Absolute origin, sitemap routes | `lib/site.ts` |
| Ambient background, per-page orbs | `components/site/site-background.tsx` |
| Substrate canvas field, per-page scene | `components/site/substrate-field.tsx` |
| Lazy gate in front of the field | `components/site/substrate-mount.tsx` |
| Hero phrase marks | `components/site/phrase-band.tsx` |
| Brand marks (generated) | `components/site/brand-icons.ts` |

**Routes:** `/`, `/work`, `/work/[slug]` (four case studies), `/experience`,
`/about`, `/contact`, plus the CMS at `/admin`. `/projects` 308s to `/work`
and `/education` 301s to `/about#education`.

**Stack:** Next.js 14.2 App Router, React 18, TypeScript. Tailwind is present
for its preflight reset only — the visual language is hand-written CSS under
the `sp-` prefix, and nothing in the app uses a utility class.

**Fonts:** Plus Jakarta Sans via `next/font/google` (`--font-sans`) for body and
UI; Cal Sans self-hosted from `app/fonts` (`--font-display`) for headings. Cal
Sans ships one weight, so display type sets `font-weight: 400` and lets the
face carry the weight — anything heavier is a synthesised bold.

**Icons:** a generated Phosphor subset. `scripts/generate-icon-css.mjs` scans
the source for the `ph-*` classes actually used and writes just those rules,
which takes the icon CSS from ~170 KB to ~7 KB and removes two render-blocking
cross-origin requests. **Re-run `npm run generate:icon-css` after using a new
icon.**

---

## 3. Theming

Dark is the default. Light is `:root[data-theme="light"]`, set by a blocking
script in `app/layout.tsx` before first paint so the dark ground never flashes.

**The two themes carry their ambient layer differently, and do not share one.**
Dark is a flat near-black field (`--bg` #07080a) with the Substrate canvas over
it and nothing else: the aurora sweep and the orbs are `display: none` there,
because together they tinted the ground teal-and-violet and the design this
came from specifies a flat ground. Light is the inverse — the canvas is not
mounted at all (its thin luminous strokes are invisible on white), so the orbs
and aurora stay and are the whole ambient layer. Neither theme runs both.

The toggle reads the attribute at click time rather than mirroring it into
React state — mirroring caused a hydration flash where the icon swapped.

Light mode is not a colour inversion:

- Accents darken so they clear 4.5:1 on white and can be used for body text.
- `--glow-*` hues stay bright. The ambient layer needs *more* saturation on
  white, not less.
- Elevation moves from borders to three-stop shadows with a faint blue cast.
- Solid accent fills flip their foreground to white.

---

## 4. Scale

```
--step-000  11.5px      micro labels, caps
--step-00   13px        meta, captions
--step-0    15.5–16.5   body
--step-1    16.5–18     lead body, bullets
--step-2    19–23       card titles
--step-3    23–30       section headings
--step-4    30–46       page h1
--step-5    37–68       hero h1
```

Shallow at the bottom (body copy moves 1.5px between a phone and a 27"
display, because reading distance barely changes), steep at the top (that is
where the editorial contrast comes from).

Space runs `--sp-1` (4px) to `--sp-9` (60–92px); the large steps scale with the
viewport, the small ones never do. Section rhythm is `--section-y`; page
gutters are `--gutter`; container widths are `--wrap` / `--wrap-narrow`, which
widen once past 1600px.

Radii: `--r-xs` 6 · `--r-sm` 9 · `--r-md` 12 · `--r-lg` 16 · `--r-pill`.
Deliberately tighter than they were — 22px on every surface read as soft-SaaS.

---

## 5. Controlled variation

Every route runs the same system at a different temperature. `PageShell` sets
`data-page` on the shell, which sets `--page-accent`:

| Route | Accent |
| --- | --- |
| Home | blue |
| Projects | amber |
| Experience | purple |
| About | green |
| Contact | rose |

Page eyebrows, section rules and ghost-button hovers read from it. The
composition never changes; only the temperature does.

---

## 6. Responsive intent

Four bands, each with a layout rather than a scaled-down desktop:

- **≤640** — project cards put the image first (on a narrow column the shot is
  what says what the project is), three tech columns, tighter padding.
- **641–1023** — project cards go single-column. `auto-fit, minmax(330px)`
  otherwise resolves to a 330px text column beside a 330px image, which is too
  narrow for either.
- **≥1024** — six tools to a row; full two-column work cards.
- **≥1600** — the type ramp has topped out, so the extra room goes to the
  container, not to bigger text.

Below 900px the grain is removed and orb blur drops from 70–80px to 48px: it is
the most expensive thing on the page and the least visible on a phone. (The
aurora and orbs are light-theme-only now, so this band only affects light.) The
Substrate field stays on dark at 72% of its usual opacity, with its own costs
already cut in the component.

The hero phrase marks (`.sp-band`) are the one thing that disappears on width
rather than reflowing: they live in the margins beside the centred hero, so
below 1600px the mid-height pair goes and below 1280px all six do. There is no
smaller form of a margin mark — shrinking them would put 10px type against the
copy — and their cycle shortens to match so the highlight never lands on a
label nobody can see.

None of these bands move a single element: the field is a fixed, clipped
background layer with `pointer-events: none`, so it changes nothing about
where anything sits at any width. Its *own* composition is what adapts — on
Home the orbital system moves from the empty right half of a desktop to a halo
behind the portrait on a phone, because a phone has no empty half.

---

## 7. Motion

| Class | Behaviour |
| --- | --- |
| `.rv-scroll` / `-s` / `-c` | `animation-timeline: view()` reveals, `both` fill |
| `Reveal` | IntersectionObserver reveal for anything that needs a JS fallback |
| `.sp-enter` | Route transition, keyed on pathname |
| `.sp-spot` | Pointer-tracked spotlight, one delegated listener for the page |
| `.sp-magnetic` | Cursor pull on the portrait, capped at 11% of its width |
| `.sp-band` | Hero phrase marks — highlight steps one every 2.6s; hover lights one early |

**Standing rules.** Reveals use `both` fill so a browser without
`animation-timeline` support plays them once on load and settles visible —
content is never left at `opacity: 0`. `.sp-nojs` un-arms every reveal in CSS
when scripting is off. Never put `overflow: hidden` on `.sp-shell`: it makes
`overflow-y` compute to `auto`, which stops the sticky nav sticking and makes
every `view()` reveal resolve against a scrollport that never scrolls. Use
`clip`.

### The Substrate field

A `<canvas>` between the orbs and the grain, one scene per route, drawn by
`components/site/substrate-field.tsx`. It is decoration with no layout
authority whatsoever — fixed, `pointer-events: none`, and every page composes
identically without it.

| Route | Figure | Hue |
| --- | --- | --- |
| Home | Constellation — drifting stars, proximity links | `--glow-blue` |
| Work | Build lattice — nodes, edges, travelling pulses | `--glow-orange` |
| Experience | Timeline rails — three rails, comet carriages | `--glow-green` |
| About | Orbital system — rings, orbs, a lit core | `--glow-purple` |
| Contact | Beacon — expanding rings on a vertical axis | `--glow-rose` |

Colour and figure are two separate maps (`ACCENT` and `SHAPE`) and only the
first belongs to the route. A page's hue is part of the site's controlled
variation (§5); the figure is just a shape and moves between pages freely —
Home and About have already swapped theirs. Anything a figure draws therefore
mixes from its route's accent rather than a fixed colour, which is why the
orbital's lit body reads purple on About and would read blue anywhere blue is
the page accent.

Each scene takes the *second* hue of its orb pair, since every variant already
carries blue in `sp-orb-tl`; the canvas supplies the other voice. Intensity is
`--substrate-opacity` (.92 dark / .5 light) — deliberately **not**
`--orb-opacity`, because the canvas alphas are already authored against a dark
ground and running them through the orbs' dial as well reduced them twice and
left the field invisible.

**Standing rules.** The canvas clears, it never fills — a ground would paint
over the theme and the orbs both. Only the active scene's state is built; a
route change remounts the component. Anchors sit in each page's negative space
(the Contact beacon is high and right because at viewport centre it was
entirely behind the channel cards).

**The loop never reads layout.** The orbital is the one figure that needs to
know where the content is — its lit body has to clear the copy, and a fixed
fraction of the viewport put it behind the paragraph at some widths and out in
the gutter at others. So it reads `.sp-hero-copy`'s right edge *once per
build*, on mount and on resize, and the loop uses the cached number. It is a
horizontal measurement, so scrolling can never invalidate it. The rings are
still free to cross the copy — they are hairlines and the text reads straight
through them; it is the lit body that must stay clear, with 48px of air.

On a page with no hero the same figure has nothing to sit beside, so it anchors
low and right instead (`0.8w`, `0.72h`), which is where a page that opens with
a heading over full-width content keeps its empty band. Centred, it sat behind
About's photo strip and was invisible.

**Cost control**, in the component rather than in CSS, because the cheapest
frame is the one never drawn: DPR clamped to 1.5 on phones and 2 elsewhere;
30fps on phones and uncapped on desktop; element counts roughly halved below
760px; the loop stopped on `visibilitychange`; the pointer field gated behind
`(pointer: fine)` so a phone never runs it; and lattice edges stroked as one
path rather than several hundred.

**Dark only.** `substrate-mount.tsx` reads `data-theme` and mounts nothing in
light mode, so the chunk is never even fetched there; toggling the theme mounts
or unmounts it and the field's cleanup cancels the loop. That is why the render
carries no theme multiplier — it only ever draws on the dark ground. The one
tint on that ground, a cool radial rising from the bottom-left corner, is drawn
by the field rather than by CSS so it fades in and out with the rest of it.

**It is never in the critical path.** `substrate-mount.tsx` loads it as a
separate `ssr: false` chunk on `requestIdleCallback` (1.2s timeout on Safari,
which has none). So the page ships and paints with the server-rendered orbs
alone and the field fades in over them — the landing is never blank waiting on
it, and a visitor who leaves before idle never downloads it. That gate also
declines outright on Data Saver, ≤2 cores, or ≤2GB of reported memory, where
the orbs remain the whole ambient layer. Under `prefers-reduced-motion` the
field still loads and composes, but paints exactly one frame and never starts
the loop.

**The flagship interaction** is `components/site/framework-demo.tsx` — a
stepped demo of the prompt-driven framework. State and CSS only, no timeline
library, and no timers at all under `prefers-reduced-motion`: it lands on the
finished state and stays navigable stage by stage.

---

## 8. Accessibility contract

- Skip link is the first tab stop on every page; every page has `<main id="main">`.
- Decorative icons carry `aria-hidden="true"`; the subset CSS sets `speak: never`.
- Focus is a 2px accent outline at 3px offset, never removed.
- Touch targets are 44px minimum on coarse pointers.
- Headings run h1 → h2 → h3 with no skips on any route.
- Hover effects are gated behind `@media (hover: hover)` so a tap never leaves
  an element stuck in a hovered state.

---

## 9. Performance notes

- CMS uploads are converted to WebP by `npm run optimize:uploads`, which also
  repoints `data/site-images.json`. That pass took 12 MB of screenshots down to
  under 700 KB.
- Images below the fold are `loading="lazy"`; the hero portrait passes
  `priority`.
- Icon fonts are same-origin and preloaded in the layout.
- There is no preloader. It used to hide the largest contentful paint behind a
  curtain for up to 3.5 seconds, which is precisely what Core Web Vitals
  measures.

---

## 10. Workflows

```bash
npm run dev                 # local
npm run build && npm start  # production check
npm run generate:icon-css   # after using a new Phosphor icon
npm run optimize:uploads    # after adding images through /admin
npm run generate:icons      # regenerate brand marks from simple-icons
```

`saiyamparmar.com` is the intended canonical domain but is not purchased yet,
so `SITE_URL` in `lib/site.ts` currently falls back to the live Netlify URL
(mirrored in `netlify.toml`'s `NEXT_PUBLIC_SITE_URL`). Canonical tags, Open
Graph URLs, the sitemap and the JSON-LD all derive from it, so moving to the
real domain later is a two-line change, both called out in comments at their
source. Structured data lives in `lib/seo.ts`: one Person and WebSite node in
the root layout, plus per-route WebPage / CollectionPage / ProfilePage /
ContactPage / CreativeWork nodes that reference them by `@id`.
