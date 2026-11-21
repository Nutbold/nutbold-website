// Writes prerendered HTML, sitemap.xml, robots.txt and llms.txt into dist.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = join(root, 'dist')
const { prerender } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const files = await prerender(template)

for (const [file, contents] of Object.entries(files)) {
  const out = join(dist, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, contents)
}
console.log(`prerendered ${Object.keys(files).length} files into dist`)
