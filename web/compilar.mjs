// Construye el lector: un único HTML autónomo, de solo lectura.
// Entrada: carpeta con data.json (sistema/lector.py). Salida: index.html en esa carpeta.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'esbuild'
import { reader, norm } from './lectura.mjs'

const folder = process.argv[2]
const read = (file) => readFileSync(file, 'utf8')
const data = JSON.parse(read(join(folder, 'data.json')))
const C = data.conceptos

// Nombres que resuelven a una ficha: id, título, alias y los antiguos «Def · Título».
const names = {}
// Primero las fichas escritas: si una pendiente comparte título, el nombre lleva a la escrita.
const byDev = Object.entries(C).sort(([, a], [, b]) => (a.dev === 'pendiente') - (b.dev === 'pendiente'))
for (const [k, c] of byDev) {
  for (const n of [k, 'conceptos/' + k, c.t, 'Def · ' + c.t, ...c.a]) names[n] ??= k
}
const pages = Object.fromEntries(Object.entries(C).map(([k, c]) => [k, { path: c.path }]))
const { render } = reader({ pages, ideas: {}, names, assets: {} })

const missing = new Set()
for (const [k, c] of Object.entries(C)) {
  const links = new Set()
  try {
    c.html = render(c.md, k, {
      inspect: false,
      onRef: (key) => links.add(key.split('/')[0]),
      onMissing: (name) => missing.add(name),
    })
  } catch (e) {
    throw new Error(c.path + ' · ' + e.message)
  }
  c.links = [...links].filter((x) => x !== k && Object.hasOwn(C, x))
  c.resumen = summary(c.md)
  delete c.md
}
// Quién depende de cada concepto («lo usan»).
for (const [k, c] of Object.entries(C)) for (const r of c.req) (C[r].usan ??= []).push(k)
// Texto de las actividades de entrada y del catálogo con formato Markdown mínimo.
const K = data.catalogo
for (const t of K.entrada) for (const f of ['situacion', 'razon', 'nuevo', 'solucion', 'despues', 'pista']) t[f + 'Html'] = render(t[f] || '', '')
for (const level of data.roadmap.niveles) level.html = level.texto ? render(level.texto, '') : ''
data.roadmap.introHtml = render(data.roadmap.intro, '')
data.indice = Object.entries(C)
  .map(([k, c]) => [k, norm([c.t, ...c.a].join(' '))])
  .sort((a, b) => a[1].localeCompare(b[1]))

function summary(md) {
  const m = md.match(/> \[!abstract\][^\n]*\n((?:>.*\n?)*)/)
  const text = m ? m[1].replace(/^> ?\*Resumen redactado con IA[^\n]*$/m, '').replace(/^> ?/gm, ' ').replace(/`/g, '').trim() : ''
  return /^Pendiente/.test(text) ? '' : text.replace(/\s*\[\d+(?:[,–-]\s*\d+)*\]/g, '').slice(0, 420)
}

const pkg = 'node_modules/'
const katex = pkg + 'katex/dist/'
const font = (file) => 'data:font/woff2;base64,' + readFileSync(file).toString('base64')
const css = read(katex + 'katex.min.css').replace(
  /src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,
  (_, file) => 'src:url(' + font(katex + file) + ') format("woff2")',
)
const result = await build({
  entryPoints: ['app.mjs'],
  bundle: true,
  minify: true,
  write: false,
  target: 'es2022',
  platform: 'browser',
  legalComments: 'inline',
  metafile: true,
})
const libs = new Set()
for (const input of Object.keys(result.metafile.inputs)) {
  const name = input.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]
  if (name) libs.add(name)
}
data.licencias = [...libs]
  .map((name) => {
    const dir = pkg + name
    const file = readdirSync(dir).find((n) => /^licen[cs]e/i.test(n) && existsSync(dir + '/' + n))
    return name + (file ? '\n' + read(dir + '/' + file) : '')
  })
  .join('\n\n')
const safe = (x) => x.replace(/<\/script/gi, '<\\/script')
const html = read('index.html')
  .replace('/*ESTILOS*/', () => css + read('atlas.css'))
  .replace('/*DATOS*/', () => JSON.stringify(data).replaceAll('<', '\\u003c'))
  .replace('/*APLICACION*/', () => safe(result.outputFiles[0].text))
writeFileSync(join(folder, 'index.html'), html)
const edges = Object.values(C).reduce((n, c) => n + c.req.length, 0)
console.log(
  `Lector · ${Object.keys(C).length} conceptos · ${edges} relaciones de base` +
    (missing.size ? ` · ${missing.size} enlaces a notas fuera del lector` : ''),
)
