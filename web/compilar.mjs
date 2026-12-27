// node compilar.mjs <carpeta con data.json> <destino.html>
// Une estilos, datos y aplicación en un solo HTML que funciona sin servidor.
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [dir, out] = process.argv.slice(2)
const data = readFileSync(join(dir, 'data.json'), 'utf8')
const app = await build({ entryPoints: ['app.mjs'], bundle: true, format: 'iife', minify: true, write: false, target: 'es2022', define: {__ATLAS_PDF_WORKER__:JSON.stringify(readFileSync('node_modules/pdfjs-dist/build/pdf.worker.min.mjs','utf8'))} })
const html = readFileSync('index.html', 'utf8')
  .replace('/*ESTILOS*/', () => readFileSync('node_modules/@xyflow/react/dist/style.css', 'utf8') + '\n' + readFileSync('atlas.css', 'utf8'))
  .replace('/*DATOS*/', () => data.replace(/</g, '\\u003c'))
  .replace('/*APLICACION*/', () => app.outputFiles[0].text)
  .replace('/*FAVICON*/', () => 'data:image/png;base64,' + readFileSync('favicon.png').toString('base64'))
  .replace('/*LOGO*/', () => 'data:image/png;base64,' + readFileSync('logo.png').toString('base64'))
writeFileSync(out, html)
const n = Object.keys(JSON.parse(data).temas).length
console.log(`Atlas · ${n} temas · ${(html.length / 1e6).toFixed(2)} MB`)
