#!/usr/bin/env node
/**
 * Converts CMS uploads to WebP and repoints the store at them.
 *
 * Images added through /admin are stored byte-for-byte as uploaded, which is
 * how a 4.5 MB screenshot ends up being served to a phone. This walks
 * `data/site-images.json`, converts every PNG/JPEG upload to WebP at the
 * largest width the layout can actually display, writes it beside the
 * original, and rewrites the `src` for that slot.
 *
 * The originals stay on disk as the archival source; nothing references them
 * afterwards. Re-running is safe — a slot already pointing at a .webp is
 * skipped.
 *
 * Usage: node scripts/optimize-uploads.mjs
 */
import { readFile, writeFile, stat } from "node:fs/promises"
import { join, basename, extname } from "node:path"
import sharp from "sharp"

const STORE = "data/site-images.json"
const DIR = "public/uploads"
const PREFIX = "/api/uploads/"

/* Widest CSS pixel size each slot renders at, doubled for 2x displays. */
const MAX_WIDTH = { "about-photo": 900, project: 1600, hero: 600 }
const widthFor = (key) =>
  MAX_WIDTH[Object.keys(MAX_WIDTH).find((k) => key.startsWith(k)) ?? ""] ?? 1400

const kb = (n) => `${(n / 1024).toFixed(0)} KB`

const store = JSON.parse(await readFile(STORE, "utf8"))
let saved = 0

for (const [key, entry] of Object.entries(store)) {
  const src = entry?.src
  if (!src || !src.startsWith(PREFIX)) continue

  const name = basename(src)
  const ext = extname(name).toLowerCase()
  if (![".png", ".jpg", ".jpeg"].includes(ext)) continue

  const from = join(DIR, name)
  const outName = `${basename(name, ext)}.webp`
  const to = join(DIR, outName)

  const before = (await stat(from)).size
  await sharp(from)
    .resize({ width: widthFor(key), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(to)
  const after = (await stat(to)).size

  store[key] = { ...entry, src: `${PREFIX}${outName}` }
  saved += before - after
  console.log(`${key.padEnd(22)} ${kb(before).padStart(9)} → ${kb(after).padStart(8)}`)
}

await writeFile(STORE, `${JSON.stringify(store, null, 2)}\n`)
console.log(`\nsaved ${kb(saved)} across the site`)
