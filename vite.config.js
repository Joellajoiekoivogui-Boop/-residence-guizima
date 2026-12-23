import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { events } from './src/data/events'
import { site } from './src/data/site'
import { dateText } from './src/lib/poster'
import { photoWidths, posterSizes, variant, wideSizes } from './src/lib/photo'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/* Une page par événement : WhatsApp et Facebook y lisent le titre, la date et l'affiche
   pour l'aperçu du lien, car ils n'exécutent pas le site. */
const eventPages = () => {
  let outDir
  return {
    name: 'event-pages',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      const html = readFileSync(`${outDir}/index.html`, 'utf8')
      const origin = html.match(/property="og:image" content="(https:\/\/[^/"]+)/)[1]
      for (const event of events) {
        const title = escape(`${event.type} : ${event.name}`)
        const text = escape(`${dateText(event)}, ${event.place ?? site.address}`)
        let page = html
          .replace(/<title>[^<]*/, () => `<title>${title}`)
          .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + title)
          .replace(/((?:property="og:|name=")description" content=")[^"]*/g, (_, a) => a + text)
        if (event.poster) page = page.replace(/(property="og:image" content=")[^"]*/, (_, a) => a + origin + event.poster)
        mkdirSync(`${outDir}/evenements/${event.id}`, { recursive: true })
        writeFileSync(`${outDir}/evenements/${event.id}/index.html`, page)
      }
    },
  }
}

/* Versions légères des photos, pour le composant Photo. */
const lightPhotos = () => {
  let outDir
  return {
    name: 'light-photos',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    async closeBundle() {
      const files = readdirSync(`${outDir}/images`, { recursive: true }).filter((f) => f.endsWith('.jpg'))
      await Promise.all(files.flatMap((f) => photoWidths.map((width) =>
        sharp(`${outDir}/images/${f}`).resize({ width, withoutEnlargement: true }).webp({ quality: 74 })
          .toFile(variant(`${outDir}/images/${f}`, width)))))
    },
  }
}

/* La photo d'accueil, ou l'affiche sur les pages Événements, se télécharge dès l'ouverture, avant même le code du site. */
const photoPreload = () => ({
  name: 'photo-preload',
  apply: 'build',
  transformIndexHtml() {
    const srcSet = (src) => photoWidths.map((w) => `${variant(src, w)} ${w}w`).join(', ')
    const list = events.filter((e) => e.poster?.endsWith('.jpg'))
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((e) => [e.id, e.endDate ?? e.date, srcSet(e.poster)])
    const js = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
    const script = `(function(l,p,t){function charge(s,z){var k=document.createElement('link');k.rel='preload';k.as='image';k.fetchPriority='high';k.imageSrcset=s;k.imageSizes=z;document.head.appendChild(k)}if(p==='/')return charge(${js(srcSet('/images/nabele/piscine-nuit.jpg'))},${js(wideSizes)});if(p.indexOf('/evenements'))return;l=l.filter(function(x){return x[1]>=t});var e=l.filter(function(x){return p.split('/')[2]===x[0]})[0]||l[0];if(e)charge(e[2],${js(posterSizes)})})(${js(list)},location.pathname,new Date().toISOString().slice(0,10))`
    return [{ tag: 'script', children: script, injectTo: 'head' }]
  },
})

export default defineConfig({
  plugins: [react(), photoPreload(), eventPages(), lightPhotos()],
})
