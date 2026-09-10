"use client"

import { useEffect, useRef } from "react"

/**
 * Substrate — the ambient canvas field.
 *
 * One scene per route, drawn on a single fixed, transparent canvas that sits
 * between the orbs and the grain. It is decoration only: `pointer-events` are
 * off, nothing it draws affects layout, and every page renders identically
 * with the canvas absent. That is deliberate — the layer is lazy-loaded, so
 * for the first moments of every visit the page *is* the version without it.
 *
 * Performance contract (this layer is the most expensive thing on the page,
 * exactly like the orbs it sits beside, so it is bounded on every axis):
 *
 * - **Transparent, never a ground.** The canvas clears rather than filling, so
 *   the theme's background and the orbs read through it and the light theme
 *   needs no second code path beyond an alpha multiplier.
 * - **Only the active scene exists.** A route mounts one scene's state; the
 *   other four are never built. Navigation remounts the component.
 * - **Capped resolution.** DPR is clamped to 1.5 on phones and 2 elsewhere. A
 *   3x phone panel would otherwise quadruple the fill cost for detail no one
 *   can resolve on a 6" screen.
 * - **Capped frame rate on phones.** 30fps there, uncapped on desktop. Half
 *   the frames is invisible on an ambient field and halves the work.
 * - **Nothing runs unseen.** The loop stops on `visibilitychange` and restarts
 *   on return, so a backgrounded tab costs nothing.
 * - **Reduced motion paints once.** One static frame, then the loop is never
 *   started — the scene composes exactly as it would at t=0.
 * - **The pointer field is desktop-only.** `(pointer: fine)` gates it, so a
 *   phone never runs the parallax or proximity maths at all.
 */

export type SubstrateScene = "home" | "projects" | "experience" | "about" | "contact"

type RGB = [number, number, number]

/**
 * One hue per route, taken from the `--glow-*` tokens rather than the
 * `--blue`/`--purple` accents — same reasoning as the orbs in
 * `site-background.tsx`. The accents are chosen for text contrast, which makes
 * them dark in the light theme; the glow hues stay bright in both.
 *
 * Each scene's hue is the *second* hue of its orb pair, since every variant
 * already carries blue in `sp-orb-tl`. The canvas adds the other voice.
 */
const ACCENT: Record<SubstrateScene, RGB> = {
  home: [56, 189, 248], // --glow-blue
  projects: [251, 146, 60], // --glow-orange
  experience: [74, 222, 128], // --glow-green
  about: [192, 132, 252], // --glow-purple
  contact: [251, 113, 133], // --glow-rose
}

/** The violet the orbital scene's outer ring picks up, for depth against blue. */
const VIOLET: RGB = [139, 120, 246]

/**
 * Which figure each route draws.
 *
 * Kept separate from `ACCENT` on purpose: a route's colour is part of the
 * site's controlled variation and belongs to the page, but the figure is just
 * a shape and can be moved between pages freely. Home and About swapped theirs
 * — the constellation carries a hero better than an anchored body does, and the
 * orbital system has more room to be seen on a page that opens with a heading.
 */
type Shape = "orbital" | "lattice" | "rails" | "constellation" | "beacon"

const SHAPE: Record<SubstrateScene, Shape> = {
  home: "constellation",
  projects: "lattice",
  experience: "rails",
  about: "orbital",
  contact: "beacon",
}

const TAU = Math.PI * 2

export default function SubstrateField({ scene }: { scene: SubstrateScene }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const accent = ACCENT[scene]
    const shape = SHAPE[scene]
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const fineQuery = window.matchMedia("(pointer: fine)")

    let width = 0
    let height = 0
    let mobile = false
    let raf = 0
    let lastFrame = 0
    let time = 0
    let painted = false

    // --- Pointer -------------------------------------------------------------
    // `sx`/`sy` are the smoothed pair the field actually reads; the raw pair is
    // written by the listener and never drawn from directly, so a fast flick
    // cannot tear the parallax across a frame.
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, active: false, moved: -99 }
    let fieldStrength = 0

    // --- Scene state ---------------------------------------------------------
    type Orb = { ring: number; ang: number; sp: number; c: RGB; s: number; ph: number }
    type Ring = { rx: number; ry: number; rot: number; a: number; lw: number; violet?: boolean }
    type Node = { x: number; y: number; ph: number; e: number }
    type Pulse = { e: [number, number]; p: number; sp: number }
    type Car = { rail: number; p: number; sp: number }
    type Star = { x: number; y: number; vx: number; vy: number; s: number; ph: number }

    let rings: Ring[] = []
    let orbs: Orb[] = []
    let nodes: Node[] = []
    let edges: [number, number][] = []
    let pulses: Pulse[] = []
    let nextPulse = 1.2
    /** Right edge of the hero copy, measured once per build. Orbital only. */
    let heroEdge = 0
    /** Whether the page opens with a hero, which decides where the orbital sits. */
    let hasHero = false
    let rails: { y: number; a: number }[] = []
    let cars: Car[] = []
    let ticks: { x: number; ph: number }[] = []
    let stars: Star[] = []

    const rgba = (c: RGB, a: number) =>
      `rgba(${c[0]},${c[1]},${c[2]},${a <= 0 ? 0 : a > 1 ? 1 : a})`

    /** `t` of the way from `c` to `d`. */
    const mix = (c: RGB, d: RGB, t: number): RGB => [
      Math.round(c[0] + (d[0] - c[0]) * t),
      Math.round(c[1] + (d[1] - c[1]) * t),
      Math.round(c[2] + (d[2] - c[2]) * t),
    ]

    // --- Build ---------------------------------------------------------------
    /** Sizes the backing store and seeds only the active scene. */
    const build = () => {
      const w = Math.round(canvas.clientWidth || window.innerWidth)
      const h = Math.round(canvas.clientHeight || window.innerHeight)
      if (!w || !h) return false
      if (w === width && h === height && painted) return true

      width = w
      height = h
      mobile = w < 760

      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Counts drop on phones across every scene. The field reads the same at
      // arm's length and costs roughly half as much to fill.
      if (shape === "orbital") {
        // One layout read per build — never in the loop. Where a page opens with
        // a hero, the system has to clear its copy, and that edge moves with
        // both the viewport and the type ramp, so guessing a fraction of the
        // width put the core behind the paragraph at some widths and out in the
        // gutter at others. Horizontal only, so scrolling cannot invalidate it.
        // Pages without a hero fall back to a plain fraction — there is no
        // single column to clear on those.
        const copy = document.querySelector(".sp-hero-copy")
        hasHero = !!copy
        heroEdge = copy ? copy.getBoundingClientRect().right : 0

        rings = [
          { rx: 1.0, ry: 0.3, rot: -0.2, a: 0.2, lw: 1 },
          { rx: 0.78, ry: 0.2, rot: -0.34, a: 0.13, lw: 0.8 },
          { rx: 1.18, ry: 0.14, rot: -0.1, a: 0.09, lw: 0.7, violet: true },
        ]
        const palette: RGB[] = [accent, [125, 211, 252], [52, 211, 153], VIOLET]
        const count = mobile ? 4 : 7
        orbs = Array.from({ length: count }, (_, i) => ({
          ring: i % 3,
          ang: (i / count) * TAU + Math.random(),
          sp: 0.09 + Math.random() * 0.07,
          c: palette[i % palette.length],
          s: 1.4 + Math.random(),
          ph: Math.random() * TAU,
        }))
      }

      if (shape === "lattice") {
        const step = mobile ? 150 : 118
        const cols = Math.ceil(w / step) + 2
        const rows = Math.ceil(h / step) + 2
        nodes = []
        edges = []
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            nodes.push({
              x: c * step - step * 0.5,
              y: r * step - step * 0.5,
              ph: Math.random() * TAU,
              e: 0,
            })
          }
        }
        const at = (c: number, r: number) => c * rows + r
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            if (c + 1 < cols && Math.random() < 0.5) edges.push([at(c, r), at(c + 1, r)])
            if (r + 1 < rows && Math.random() < 0.38) edges.push([at(c, r), at(c, r + 1)])
          }
        }
        pulses = []
        nextPulse = 1.2
      }

      if (shape === "rails") {
        rails = [0.3, 0.5, 0.7].map((y, i) => ({ y, a: 0.09 - i * 0.012 }))
        cars = Array.from({ length: mobile ? 3 : 6 }, (_, i) => ({
          rail: i % 3,
          p: Math.random(),
          sp: 0.02 + Math.random() * 0.035,
        }))
        ticks = Array.from({ length: mobile ? 12 : 22 }, (_, i) => ({
          x: i / (mobile ? 11 : 21),
          ph: Math.random() * TAU,
        }))
      }

      if (shape === "constellation") {
        const count = mobile ? 12 : 22
        stars = Array.from({ length: count }, () => ({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.006,
          vy: (Math.random() - 0.5) * 0.006,
          s: 0.8 + Math.random() * 1.2,
          ph: Math.random() * TAU,
        }))
      }

      return true
    }

    // --- Step ----------------------------------------------------------------
    const step = (dt: number) => {
      time += dt

      // Exponential smoothing, not a fixed lerp: the pull is frame-rate
      // independent, so the 30fps phone path settles at the same rate as the
      // uncapped desktop one.
      const k = 1 - Math.exp(-dt * 6)
      mouse.sx += (mouse.x - mouse.sx) * k
      mouse.sy += (mouse.y - mouse.sy) * k
      const idle = mouse.active && time - mouse.moved < 2.4 ? 1 : 0
      const target = mouse.active ? 0.3 + idle * 0.7 : 0
      fieldStrength += (target - fieldStrength) * (1 - Math.exp(-dt * 2))

      if (shape === "orbital") {
        for (const o of orbs) o.ang += o.sp * dt * 0.34
      }

      if (shape === "lattice") {
        for (const n of nodes) n.e *= Math.exp(-dt * 1.6)
        nextPulse -= dt
        if (nextPulse <= 0) {
          nextPulse = 1.4 + Math.random() * 3.4
          const burst = 1 + ((Math.random() * 3) | 0)
          for (let i = 0; i < burst; i++) {
            const e = edges[(Math.random() * edges.length) | 0]
            if (e) pulses.push({ e, p: 0, sp: 0.5 + Math.random() * 0.6 })
          }
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i]
          p.p += p.sp * dt
          if (p.p >= 1) {
            nodes[p.e[1]].e = 1
            pulses.splice(i, 1)
          }
        }
        // A hard ceiling. Without it a tab left open for an hour accumulates
        // pulses faster than they retire on a slow device.
        if (pulses.length > 10) pulses.splice(0, pulses.length - 10)
      }

      if (shape === "rails") {
        for (const c of cars) {
          c.p += c.sp * dt
          if (c.p > 1.15) c.p = -0.15
        }
      }

      if (shape === "constellation") {
        for (const s of stars) {
          s.x += s.vx * dt
          s.y += s.vy * dt
          if (s.x < 0 || s.x > 1) s.vx *= -1
          if (s.y < 0 || s.y > 1) s.vy *= -1
        }
      }
    }

    // --- Render --------------------------------------------------------------
    const ringPoint = (R: Ring, ang: number, cx: number, cy: number, sc: number) => {
      const c = Math.cos(R.rot)
      const s = Math.sin(R.rot)
      const x = Math.cos(ang) * R.rx * sc
      const y = Math.sin(ang) * R.ry * sc
      return [cx + x * c - y * s, cy + x * s + y * c] as const
    }

    const render = () => {
      const w = width
      const h = height
      const T = time
      // The field only ever runs on the dark ground, so there is no theme
      // multiplier: `substrate-mount.tsx` unmounts the whole component in light
      // mode rather than dimming it.
      const G = 1

      ctx.clearRect(0, 0, w, h)

      const mx = fieldStrength > 0.01 ? mouse.sx / w - 0.5 : 0
      const my = fieldStrength > 0.01 ? mouse.sy / h - 0.5 : 0
      let gr: CanvasGradient

      // The ground wash, from the Substrate design: one cool radial rising out
      // of the bottom-left corner. It is the only tint on an otherwise flat
      // near-black field, and it lives here rather than in CSS so it fades in
      // and out with the rest of the layer.
      gr = ctx.createRadialGradient(
        -w * 0.12, h * 1.02, 0,
        -w * 0.12, h * 1.02, Math.max(w, h) * 0.9,
      )
      gr.addColorStop(0, rgba([30, 64, 110], 0.13))
      gr.addColorStop(1, rgba([30, 64, 110], 0))
      ctx.fillStyle = gr
      ctx.fillRect(0, 0, w, h)

      if (shape === "orbital") {
        const sc = Math.min(w * 0.5, h * 0.72) * 0.42
        const core = sc * 0.235
        // Beside a hero: the core sits just clear of the copy with a fixed gap
        // of breathing room, then is kept off the right edge. The rings are
        // free to cross both — they are hairlines and the copy reads straight
        // through them; it is the lit body that must not end up behind a
        // paragraph.
        //
        // Without a hero there is no single column to clear, and a page that
        // opens with a heading over full-width content has its empty band low
        // and right instead — centring it there put the body squarely behind
        // the photo strip on About. A phone has no empty half at all, so it
        // goes high and the rings pass behind the portrait as a halo.
        const beside = Math.min(heroEdge + core + 48, w - core - 40)
        const anchorX = hasHero ? beside : Math.min(w * 0.8, w - core - 40)
        const anchorY = hasHero ? 0.5 : 0.72

        const cx = (mobile ? w * 0.5 : anchorX) - mx * 14 * fieldStrength
        const cy =
          h * (mobile ? 0.2 : anchorY) - my * 8 * fieldStrength + Math.sin(T * 0.25) * 5

        // Back halves first, then the core, then the front halves — so the
        // rings read as passing behind and in front of the body.
        for (const R of rings) {
          ctx.strokeStyle = rgba(R.violet ? VIOLET : accent, R.a * G * 0.5)
          ctx.lineWidth = R.lw
          ctx.beginPath()
          ctx.ellipse(cx, cy, R.rx * sc, R.ry * sc, R.rot, Math.PI, TAU)
          ctx.stroke()
        }

        const cr = core
        gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr * 2.9)
        gr.addColorStop(0, rgba(accent, 0.15 * G))
        gr.addColorStop(1, rgba(accent, 0))
        ctx.fillStyle = gr
        ctx.beginPath()
        ctx.arc(cx, cy, cr * 2.9, 0, TAU)
        ctx.fill()

        // The lit body reads as a sphere because it runs from a bright rim to a
        // deep terminator. Both ends are mixed from the route's accent rather
        // than fixed blues, so the figure keeps its page's colour now that it
        // is no longer tied to one route.
        gr = ctx.createRadialGradient(cx - cr * 0.32, cy - cr * 0.38, cr * 0.05, cx, cy, cr)
        gr.addColorStop(0, rgba(mix(accent, [255, 255, 255], 0.55), 0.5 * G))
        gr.addColorStop(0.45, rgba(accent, 0.34 * G))
        gr.addColorStop(1, rgba(mix(accent, [24, 20, 90], 0.72), 0.24 * G))
        ctx.fillStyle = gr
        ctx.beginPath()
        ctx.arc(cx, cy, cr, 0, TAU)
        ctx.fill()

        for (const R of rings) {
          const c = R.violet ? VIOLET : accent
          ctx.strokeStyle = rgba(c, R.a * G)
          ctx.lineWidth = R.lw
          ctx.beginPath()
          ctx.ellipse(cx, cy, R.rx * sc, R.ry * sc, R.rot, 0, Math.PI)
          ctx.stroke()

          // The arc nearest the cursor brightens — the one place the field
          // acknowledges the pointer on this scene.
          if (fieldStrength > 0.03) {
            const ang = Math.atan2(mouse.sy - cy, mouse.sx - cx) - R.rot
            const pt = ringPoint(R, ang, cx, cy, sc)
            const d = Math.hypot(mouse.sx - pt[0], mouse.sy - pt[1])
            if (d < 170) {
              const kk = (1 - d / 170) * fieldStrength
              ctx.strokeStyle = rgba(c, 0.38 * kk * G)
              ctx.lineWidth = R.lw * 1.6
              ctx.beginPath()
              ctx.ellipse(cx, cy, R.rx * sc, R.ry * sc, R.rot, ang - 0.24, ang + 0.24)
              ctx.stroke()
            }
          }
        }

        for (const o of orbs) {
          const R = rings[o.ring]
          const pt = ringPoint(R, o.ang, cx, cy, sc)
          const depth = 0.62 + (Math.sin(o.ang) + 1) * 0.19
          let near = 0
          if (fieldStrength > 0.01) {
            const d = Math.hypot(pt[0] - mouse.sx, pt[1] - mouse.sy)
            if (d < 150) near = (1 - d / 150) * fieldStrength
          }
          const a = (0.48 + Math.sin(T * 0.9 + o.ph) * 0.14 + near * 0.5) * depth * G
          const r = (10 + near * 9) * depth
          gr = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r)
          gr.addColorStop(0, rgba(o.c, 0.32 * a))
          gr.addColorStop(1, rgba(o.c, 0))
          ctx.fillStyle = gr
          ctx.beginPath()
          ctx.arc(pt[0], pt[1], r, 0, TAU)
          ctx.fill()
          ctx.fillStyle = rgba(o.c, Math.min(0.75, a))
          ctx.beginPath()
          ctx.arc(pt[0], pt[1], o.s * depth, 0, TAU)
          ctx.fill()
        }
      }

      if (shape === "lattice") {
        ctx.save()
        ctx.translate(-mx * 12 * fieldStrength, -my * 8 * fieldStrength)

        // Every edge is one path. Stroking them individually was the single
        // most expensive thing in this scene.
        //
        // The alphas through this block are roughly double what the design
        // shipped. Those were authored for a figure that filled a bare screen;
        // here the lattice is a fine mesh spread behind a page of cards and
        // rules, and at the original weight it did not read at all.
        ctx.lineWidth = 0.9
        ctx.strokeStyle = rgba(accent, 0.105 * G)
        ctx.beginPath()
        for (const e of edges) {
          const a = nodes[e[0]]
          const b = nodes[e[1]]
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
        }
        ctx.stroke()

        for (const n of nodes) {
          const a = (0.34 + Math.sin(T * 0.6 + n.ph) * 0.1 + n.e * 0.5) * G
          ctx.fillStyle = rgba(accent, a)
          // 2.4px rather than 2px: at 2px on a 2x panel the node landed on a
          // half-pixel and antialiased itself back down to a smudge.
          ctx.fillRect(n.x - 1.2, n.y - 1.2, 2.4, 2.4)
          if (n.e > 0.05) {
            const r = 12 * n.e + 4
            gr = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r)
            gr.addColorStop(0, rgba([52, 211, 153], 0.5 * n.e * G))
            gr.addColorStop(1, rgba([52, 211, 153], 0))
            ctx.fillStyle = gr
            ctx.beginPath()
            ctx.arc(n.x, n.y, r, 0, TAU)
            ctx.fill()
          }
        }

        ctx.lineWidth = 1.3
        for (const p of pulses) {
          const a = nodes[p.e[0]]
          const b = nodes[p.e[1]]
          const x = a.x + (b.x - a.x) * p.p
          const y = a.y + (b.y - a.y) * p.p
          const tail = Math.max(0, p.p - 0.45)
          const tx = a.x + (b.x - a.x) * tail
          const ty = a.y + (b.y - a.y) * tail
          const lg = ctx.createLinearGradient(tx, ty, x, y)
          lg.addColorStop(0, rgba(accent, 0))
          lg.addColorStop(1, rgba(accent, 0.62 * G))
          ctx.strokeStyle = lg
          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(x, y)
          ctx.stroke()
        }
        ctx.restore()
      }

      if (shape === "rails") {
        ctx.lineWidth = 1
        rails.forEach((R, ri) => {
          const y = R.y * h + Math.sin(T * 0.14 + ri) * 6 - my * 8 * fieldStrength
          ctx.strokeStyle = rgba(accent, R.a * G)
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(w, y)
          ctx.stroke()

          ctx.strokeStyle = rgba(accent, R.a * G * 0.7)
          ctx.beginPath()
          for (const tk of ticks) {
            const x = tk.x * w
            const s = 3 + Math.sin(T * 0.5 + tk.ph) * 1.5
            ctx.moveTo(x, y - s)
            ctx.lineTo(x, y + s)
          }
          ctx.stroke()
        })

        for (const c of cars) {
          const R = rails[c.rail]
          const y = R.y * h + Math.sin(T * 0.14 + c.rail) * 6 - my * 8 * fieldStrength
          const x = c.p * w
          const lg = ctx.createLinearGradient(x - 120, y, x, y)
          lg.addColorStop(0, rgba(accent, 0))
          lg.addColorStop(1, rgba(accent, 0.3 * G))
          ctx.strokeStyle = lg
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(x - 120, y)
          ctx.lineTo(x, y)
          ctx.stroke()

          gr = ctx.createRadialGradient(x, y, 0, x, y, 13)
          gr.addColorStop(0, rgba(accent, 0.36 * G))
          gr.addColorStop(1, rgba(accent, 0))
          ctx.fillStyle = gr
          ctx.beginPath()
          ctx.arc(x, y, 13, 0, TAU)
          ctx.fill()
          ctx.fillStyle = rgba(accent, 0.6 * G)
          ctx.beginPath()
          ctx.arc(x, y, 1.6, 0, TAU)
          ctx.fill()
        }
      }

      if (shape === "constellation") {
        ctx.save()
        ctx.translate(-mx * 16 * fieldStrength, -my * 10 * fieldStrength)
        const pts = stars.map((s) => [s.x * w, s.y * h, s] as const)

        // O(n²) over at most 22 points — 231 pairs at the desktop count, and
        // the link fades out past 190px so the visual result is sparse.
        ctx.lineWidth = 0.8
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])
            if (d > 190) continue
            ctx.strokeStyle = rgba(accent, 0.13 * (1 - d / 190) * G)
            ctx.beginPath()
            ctx.moveTo(pts[i][0], pts[i][1])
            ctx.lineTo(pts[j][0], pts[j][1])
            ctx.stroke()
          }
        }

        for (const p of pts) {
          const s = p[2]
          let near = 0
          if (fieldStrength > 0.01) {
            const d = Math.hypot(p[0] - mouse.sx, p[1] - mouse.sy)
            if (d < 150) near = (1 - d / 150) * fieldStrength
          }
          const a = (0.42 + Math.sin(T * 0.8 + s.ph) * 0.12 + near * 0.5) * G
          const r = 9 + near * 8
          gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r)
          gr.addColorStop(0, rgba(accent, 0.3 * a))
          gr.addColorStop(1, rgba(accent, 0))
          ctx.fillStyle = gr
          ctx.beginPath()
          ctx.arc(p[0], p[1], r, 0, TAU)
          ctx.fill()
          ctx.fillStyle = rgba(accent, a)
          ctx.beginPath()
          ctx.arc(p[0], p[1], s.s, 0, TAU)
          ctx.fill()
        }
        ctx.restore()
      }

      if (shape === "beacon") {
        // High and right, in the band above the channel cards. At the centre
        // of the viewport the beacon sat entirely behind them and never showed.
        const cx = (mobile ? w * 0.5 : w * 0.82) - mx * 14 * fieldStrength
        const cy = h * 0.28 - my * 9 * fieldStrength

        ctx.lineWidth = 1
        for (let i = 0; i < 3; i++) {
          const p = (T * 0.09 + i / 3) % 1
          ctx.strokeStyle = rgba(accent, 0.2 * (1 - p) * G)
          ctx.beginPath()
          ctx.arc(cx, cy, 26 + p * Math.min(w, h) * 0.42, 0, TAU)
          ctx.stroke()
        }

        gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, 46)
        gr.addColorStop(0, rgba(accent, 0.2 * G))
        gr.addColorStop(1, rgba(accent, 0))
        ctx.fillStyle = gr
        ctx.beginPath()
        ctx.arc(cx, cy, 46, 0, TAU)
        ctx.fill()
        ctx.fillStyle = rgba(accent, 0.5 * G)
        ctx.beginPath()
        ctx.arc(cx, cy, 2.4, 0, TAU)
        ctx.fill()

        const lg = ctx.createLinearGradient(cx, 0, cx, h)
        lg.addColorStop(0, rgba(accent, 0))
        lg.addColorStop(0.5, rgba(accent, 0.05 * G))
        lg.addColorStop(1, rgba(accent, 0))
        ctx.strokeStyle = lg
        ctx.beginPath()
        ctx.moveTo(cx, 0)
        ctx.lineTo(cx, h)
        ctx.stroke()
      }

      if (!painted) {
        painted = true
        // Revealed only once there is something to reveal, so the fade never
        // runs against an empty canvas.
        canvas.dataset.ready = "true"
      }
    }

    // --- Loop ----------------------------------------------------------------
    const frame = (ts: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (ts - lastFrame) / 1000)

      // 30fps on phones. Checked before any work, so a skipped frame costs one
      // subtraction and a compare.
      if (mobile && dt < 0.031) return
      lastFrame = ts

      step(dt)
      render()
    }

    const start = () => {
      if (raf || reduceQuery.matches) return
      lastFrame = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      if (!raf) return
      cancelAnimationFrame(raf)
      raf = 0
    }

    // --- Listeners -----------------------------------------------------------
    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        painted = false
        if (build()) render()
      }, 160)
    }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (mouse.sx < -1000) {
        mouse.sx = e.clientX
        mouse.sy = e.clientY
      }
      mouse.active = true
      mouse.moved = time
    }
    const onLeave = () => {
      mouse.active = false
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    const onReduceChange = () => {
      if (reduceQuery.matches) {
        stop()
        render()
      } else {
        start()
      }
    }

    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)
    if (fineQuery.matches) {
      window.addEventListener("mousemove", onMove, { passive: true })
      window.addEventListener("mouseout", onLeave)
    }
    if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", onReduceChange)

    // --- Go ------------------------------------------------------------------
    // One frame is painted synchronously so the layer is never revealed empty,
    // then the loop starts unless motion is reduced.
    if (build()) render()
    if (!document.hidden) start()

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseout", onLeave)
      document.removeEventListener("visibilitychange", onVisibility)
      if (reduceQuery.removeEventListener) reduceQuery.removeEventListener("change", onReduceChange)
    }
  }, [scene])

  return <canvas ref={ref} className="sp-substrate" aria-hidden="true" />
}
