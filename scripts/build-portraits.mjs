#!/usr/bin/env node
/**
 * Builds the founders' printed portraits from the small photographs beside
 * them (200 px square). Each becomes two files that are laid over each other:
 *
 *   <name>-photo.webp   the crop, enlarged and smoothed
 *   <name>-screen.webp  the paper around the ink: a 45° halftone, holes
 *                       where the dots are, larger where the photo is darker
 *
 * Seen through the screen, the photograph prints as dots, which hides how
 * small the source is. Blackened by CSS it is ink; otherwise it is colour.
 *
 *   node scripts/build-portraits.mjs
 */
import sharp from 'sharp'

const DIR = 'public/images/founders'
const SIZE = 1120
/** Distance between dots, in output pixels: twice the displayed ones. */
const CELL = 10
/** --paper in src/styles/base.css. */
const PAPER = { r: 241, g: 239, b: 234 }

const CROPS = {
  'vincent-wendling': { left: 0, top: 0, width: 200, height: 200 },
  'filipe-augusto': { left: 30, top: 18, width: 138, height: 138 },
}

const clamp = (v) => Math.min(SIZE - 1, Math.max(0, Math.round(v)))

for (const [name, crop] of Object.entries(CROPS)) {
  const photo = await sharp(`${DIR}/${name}.webp`)
    .extract(crop)
    .resize(SIZE, SIZE, { kernel: 'cubic' })
    .toBuffer()
  await sharp(photo).resize(700).webp({ quality: 80 }).toFile(`${DIR}/${name}-photo.webp`)

  const grey = await sharp(photo).grayscale().blur(2).normalise({ lower: 1, upper: 99.7 }).raw().toBuffer()
  const paper = Buffer.alloc(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = ((x + y) * Math.SQRT1_2) / CELL
      const v = ((y - x) * Math.SQRT1_2) / CELL
      /* Signed distance to the nearest dot's edge, among the four around. */
      let edge = Infinity
      for (const cu of [Math.floor(u), Math.floor(u) + 1]) {
        for (const cv of [Math.floor(v), Math.floor(v) + 1]) {
          const cx = (cu - cv) * CELL * Math.SQRT1_2
          const cy = (cu + cv) * CELL * Math.SQRT1_2
          const dark = 0.93 * (1 - grey[clamp(cy) * SIZE + clamp(cx)] / 255) ** 1.15
          edge = Math.min(edge, Math.hypot(x - cx, y - cy) - 1.08 * CELL * Math.sqrt(dark / Math.PI))
        }
      }
      /* Five levels are enough for a smooth edge, and compress well. */
      paper[y * SIZE + x] = Math.round(Math.max(0, Math.min(1, 0.5 + edge)) * 4) * 63.75
    }
  }
  const { size } = await sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: PAPER } })
    .joinChannel(paper, { raw: { width: SIZE, height: SIZE, channels: 1 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(`${DIR}/${name}-screen.webp`)
  console.log(name, size)
}
