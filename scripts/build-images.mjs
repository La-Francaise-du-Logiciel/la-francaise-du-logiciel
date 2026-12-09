#!/usr/bin/env node
/**
 * Builds the paintings the site serves from the sources kept with the v5
 * mock-up (design/v5/img, provenance in its SOURCES.md): WebP at two or
 * three widths for srcset, and the ink-dot PNGs copied as they are, since
 * they are the no-JavaScript fallback and already sized.
 *
 *   node scripts/build-images.mjs
 *
 * The output is committed under public/images/paintings, so nothing here
 * runs at build or request time: Vercel serves the files as they are.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'design/v5/img'
const OUT = 'public/images/paintings'

/** name → [source, widths] */
const PAINTINGS = {
  stage: ['stage-raboteurs.jpg', [800, 1400, 2200]],
  bureau: ['b-bureau.webp', [960, 1600]],
  modiste: ['b-modiste.webp', [960, 1600]],
  peintres: ['b-peintres.webp', [700, 1400]],
  amateur: ['b-amateur.webp', [700, 1400]],
  seal: ['seal-src.jpg', [640]],
}

const DOTS = {
  'bureau-dots.png': 'b-bureau-dots.png',
  'modiste-dots.png': 'b-modiste-dots.png',
  'peintres-dots.png': 'b-peintres-dots.png',
  'amateur-dots.png': 'b-amateur-dots.png',
  'seal-dots.png': 'seal-dots.png',
}

await fs.mkdir(OUT, { recursive: true })

for (const [name, [file, widths]] of Object.entries(PAINTINGS)) {
  for (const width of widths) {
    const target = path.join(OUT, `${name}-${width}.webp`)
    const info = await sharp(path.join(SRC, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: name === 'stage' ? 74 : 78, effort: 6 })
      .toFile(target)
    console.log(target, `${info.width}×${info.height}`, `${Math.round(info.size / 1024)} KB`)
  }
}

for (const [target, source] of Object.entries(DOTS)) {
  await fs.copyFile(path.join(SRC, source), path.join(OUT, target))
  console.log(path.join(OUT, target))
}
