/**
 * Run node scripts/generate-og-image.mjs and commit the JPEG.
 * Use the same Degas reproduction as the homepage, in the social card size.
 * The source and credit are in design/v5/img/SOURCES.md.
 */
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const source = fileURLToPath(new URL('../design/v5/img/b-bureau.webp', import.meta.url))
const target = fileURLToPath(new URL('../public/og-degas.jpg', import.meta.url))
const { width, height, size } = await sharp(source)
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 87, mozjpeg: true })
  .toFile(target)

console.log(`${target}: ${width}x${height}, ${(size / 1024).toFixed(1)} kB`)
