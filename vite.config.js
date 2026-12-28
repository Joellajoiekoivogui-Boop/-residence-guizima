import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { events } from './src/data/events'
import { site } from './src/data/site'
import { dateText } from './src/lib/poster'
import { photoWidths, variant } from './src/lib/photo'

const jpgs = (dir) => readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.jpg'))

/* Dimensions et miniature floue de chaque photo, pour le composant Photo. */
const photoList = () => ({
  name: 'photo-list',
  resolveId: (id) => (id === 'virtual:photos' ? '\0photos' : undefined),
  async load(id) {
    if (id !== '\0photos') return undefined
    const list = await Promise.all(jpgs('public/images').map(async (f) => {
      const image = sharp(`public/images/${f}`)
      const { width, height } = await image.metadata()
      const mini = await image.resize({ width: 14 }).webp({ quality: 40 }).toBuffer()
      return [`/images/${f}`, [width, height, mini.toString('base64')]]
    }))
    return `export default ${JSON.stringify(Object.fromEntries(list))}`
  },
})

/* Versions légères des photos, pour le composant Photo. */
const lightPhotos = () => {
  let outDir
  return {
    name: 'light-photos',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    async closeBundle() {
      await Promise.all(jpgs(`${outDir}/images`).flatMap((f) => photoWidths.flatMap((width) => {
        const image = sharp(`${outDir}/images/${f}`).resize({ width, withoutEnlargement: true })
        return [
          image.clone().webp({ quality: 74 }).toFile(variant(`${outDir}/images/${f}`, width, 'webp')),
          image.clone().avif({ quality: 52, effort: 3 }).toFile(variant(`${outDir}/images/${f}`, width, 'avif')),
        ]
      })))
    },
  }
}

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/* Pages écrites d'avance : le navigateur affiche les textes et demande toutes les photos dès l'ouverture,
   sans attendre le programme du site. Chaque événement a la sienne : WhatsApp et Facebook y lisent
   le titre, la date et l'affiche pour l'aperçu du lien. `app.html`, vide, sert aux autres adresses. */
const readyPages = () => {
  let outDir
  return {
    name: 'ready-pages',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    async closeBundle() {
      const temp = resolve('node_modules/.pages')
      await build({
        configFile: false,
        logLevel: 'warn',
        publicDir: false,
        plugins: [react(), photoList()],
        build: { ssr: 'src/entry-server.jsx', outDir: temp, emptyOutDir: true },
      })
      const { paths, render } = await import(`${pathToFileURL(temp)}/entry-server.js?${Date.now()}`)

      copyFileSync(`${outDir}/index.html`, `${outDir}/app.html`)
      const shell = readFileSync(`${outDir}/index.html`, 'utf8')
      const origin = shell.match(/property="og:image" content="(https:\/\/[^/"]+)/)[1]
      const [sheet, href] = shell.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
      const css = readFileSync(`${outDir}${href}`, 'utf8')

      const write = (path, edit = (page) => page) => {
        const content = render(path)
        const first = content.match(/<source type="image\/avif" srcSet="([^"]+)" sizes="([^"]+)"\/><img[^>]*fetchPriority="high"/)
        const preload = first ? `<link rel="preload" as="image" type="image/avif" imagesrcset="${first[1]}" imagesizes="${first[2]}" fetchpriority="high">` : ''
        const page = edit(shell)
          .replace(/<meta name="viewport"[^>]*>/, (viewport) => viewport + preload) // après : il fixe la largeur d'écran
          .replace(sheet, () => `<style>${css}</style>`)
          .replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${content}</div>`)
        mkdirSync(`${outDir}${path}`, { recursive: true })
        writeFileSync(`${outDir}${path}/index.html`, page)
      }

      // La caisse s'installe comme une application : son propre nom, sa propre icône.
      mkdirSync(`${outDir}/caisse`, { recursive: true })
      writeFileSync(`${outDir}/caisse/index.html`, shell
        .replace(/<title>[^<]*/, '<title>Caisse Nabélé')
        .replace('</head>', () => `  <meta name="robots" content="noindex, nofollow">
    <link rel="manifest" href="/caisse.webmanifest">
    <link rel="apple-touch-icon" href="/caisse-icones/180.png">
    <meta name="apple-mobile-web-app-title" content="Caisse Nabélé">
    <script>addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.installPrompt = e; dispatchEvent(new Event('installable')); });</script>
  </head>`))

      paths.forEach((path) => write(path))
      for (const event of events) {
        const title = escape(`${event.type} : ${event.name}`)
        const text = escape(`${dateText(event)}, ${event.place ?? site.address}`)
        write(`/evenements/${event.id}`, (page) => {
          const named = page
            .replace(/<title>[^<]*/, () => `<title>${title}`)
            .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + title)
            .replace(/((?:property="og:|name=")description" content=")[^"]*/g, (_, a) => a + text)
          return event.poster ? named.replace(/(property="og:image" content=")[^"]*/, (_, a) => a + origin + event.poster) : named
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), photoList(), readyPages(), lightPhotos()],
})
