// Prerender every route into static HTML after `vite build` (LANDING_SPEC §5: performance).
// The browser bundle then hydrates this HTML instead of drawing the page from nothing.
// Run by `npm run build`; reads dist/index.html and the SSR bundle in dist-server/.
import { readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const { render, legal, brand } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const routes = [
  { url: '/', file: 'index.html' },
  ...Object.keys(legal.pages).map((key) => ({
    url: `/${key}`,
    file: `${key}/index.html`,
    // Drafts: own title, kept out of search results (pages/Legal.tsx does the same at runtime).
    title: `${legal.pages[key].title} — ${brand.name}`,
    noindex: true,
  })),
]

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

for (const route of routes) {
  if (!template.includes('<div id="root"></div>')) throw new Error('root placeholder not found')
  let html = template.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered="${route.url}">${render(route.url)}</div>`,
  )
  if (route.title) html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(route.title)}</title>`)
  if (route.noindex) html = html.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
  const out = path.join(dist, route.file)
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${route.url} → dist/${route.file}`)
}

await rm(serverDir, { recursive: true, force: true })
