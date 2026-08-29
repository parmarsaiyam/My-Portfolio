#!/usr/bin/env node
/**
 * Converts everything in public/images to WebP, resized to the largest size the
 * layout can actually display (at 2x DPR). Originals are left in place as the
 * archival source — only the .webp files are referenced by the site.
 *
 * Usage: node scripts/optimize-images.mjs [--force]
 */
import { readdir, stat } from "node:fs/promises"
import { join, parse } from "node:path"
import sharp from "sharp"

const DIR = "public/images"
const SOURCES = /\.(png|jpe?g)$/i

/** Widest CSS pixel size each image is ever displayed at, doubled for 2x DPR. */
const MAX_WIDTH = {
  "saiyam-photo": 600, // hero portrait: min(250px, 72vw), circular
  logo: 512,
  bike: 900, // About photo strip: ~min(200px,45%) in a 4-up grid
  lake: 900,
  about1: 900,
  about2: 900,

  /* Project shots. Displayed at 16/9 inside a 1240px container on the Projects
     page, so ~1240 CSS px at most; 1600 covers that plus retina headroom
     without paying for the full 2938px source. */
  "prompt-automation": 1600,
  "performance-gate": 1600,
  "kanchan-delivery": 1600,
  "kanchan-live": 1600,
  "unit-test-automation": 1600,
}
const DEFAULT_MAX_WIDTH = 1400 // full-bleed project shots (16/8 inside 1240px)

const QUALITY = 80
const kb = (n) => `${(n / 1024).toFixed(1)} KB`

const force = process.argv.includes("--force")

let before = 0
let after = 0
let converted = 0

const files = (await readdir(DIR)).filter((f) => SOURCES.test(f)).sort()

if (files.length === 0) {
  console.log(`No PNG/JPEG sources in ${DIR}.`)
  process.exit(0)
}

for (const file of files) {
  const src = join(DIR, file)
  const { name } = parse(file)
  const out = join(DIR, `${name}.webp`)

  const srcStat = await stat(src)

  if (!force) {
    try {
      const outStat = await stat(out)
      if (outStat.mtimeMs >= srcStat.mtimeMs) {
        console.log(`  skip  ${file} (webp is current)`)
        continue
      }
    } catch {
      /* no webp yet — convert */
    }
  }

  const image = sharp(src)
  const meta = await image.metadata()
  const limit = MAX_WIDTH[name] ?? DEFAULT_MAX_WIDTH
  const width = Math.min(meta.width ?? limit, limit)

  const info = await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(out)

  before += srcStat.size
  after += info.size
  converted += 1

  const pct = (100 - (info.size / srcStat.size) * 100).toFixed(0)
  console.log(
    `  ok    ${file} ${meta.width}px ${kb(srcStat.size)}` +
      `  ->  ${name}.webp ${info.width}px ${kb(info.size)}  (-${pct}%)`,
  )
}

if (converted > 0) {
  const pct = (100 - (after / before) * 100).toFixed(0)
  console.log(`\n${converted} converted: ${kb(before)} -> ${kb(after)} (-${pct}%)`)
}
