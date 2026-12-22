import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { events } from './src/data/events'
import { site } from './src/data/site'
import { dateText } from './src/lib/poster'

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

export default defineConfig({
  plugins: [react(), eventPages()],
})
