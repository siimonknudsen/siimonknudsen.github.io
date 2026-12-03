/**
 * render.mjs — turns each skill card's 16x16 colour grid (grids.js) into its
 * own smooth background image in src/assets/skills/bg/<slug>.webp.
 *
 *   node scripts/skill-backgrounds/render.mjs
 *
 * Done once at build time, not in the browser (Simon, 2026-12-02): painting
 * and blurring on a canvas at page load cost time while the page-switch wipe
 * runs, and older Safari can't blur a canvas. Each grid is padded with copies
 * of its edge cells so the blur never fades at the card edge, enlarged to
 * 32px per cell, Gaussian-blurred (sigma 1.1 cells) and cropped to 512px.
 * To tune one card, edit its grid in grids.js and run this again.
 */
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import GRIDS from './grids.js'

const N = 16
const BLEED = 3
const CELL = 32
const SIZE = N * CELL
const OUT = new URL('../../src/assets/skills/bg/', import.meta.url).pathname

const slug = (name) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

await mkdir(OUT, { recursive: true })
for (const [name, grid] of Object.entries(GRIDS)) {
  const W = N + BLEED * 2
  const raw = Buffer.alloc(W * W * 3)
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const cx = Math.min(N - 1, Math.max(0, x - BLEED))
      const cy = Math.min(N - 1, Math.max(0, y - BLEED))
      const i = (cy * N + cx) * 6
      const o = (y * W + x) * 3
      for (let c = 0; c < 3; c++) raw[o + c] = parseInt(grid.slice(i + c * 2, i + c * 2 + 2), 16)
    }
  }
  const big = await sharp(raw, { raw: { width: W, height: W, channels: 3 } })
    .resize(W * CELL, W * CELL, { kernel: 'nearest' })
    .blur(1.1 * CELL)
    .raw()
    .toBuffer()
  await sharp(big, { raw: { width: W * CELL, height: W * CELL, channels: 3 } })
    .extract({ left: BLEED * CELL, top: BLEED * CELL, width: SIZE, height: SIZE })
    .webp({ quality: 90 })
    .toFile(`${OUT}${slug(name)}.webp`)
  console.log(`${slug(name)}.webp`)
}
