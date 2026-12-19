import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'esbuild'
import { reader } from './lectura.mjs'

const folder = process.argv[2]
const read = (file) => readFileSync(file, 'utf8')
const data = JSON.parse(read(join(folder, 'data.json')))
const { render } = reader(data)
const missing = new Set()
const incoming = {}
for (const [k, p] of Object.entries(data.pages)) {
  const refs = new Set()
  try {
    render(p.text, k, {
      inspect: true,
      onRef: (key) => refs.add(key.split('/')[0]),
      onMissing: (name) => missing.add(name),
    })
  } catch (e) {
    throw new Error(p.path + ' · ' + e.message)
  }
  for (const ref of refs) if (ref !== k && Object.hasOwn(data.pages, ref)) (incoming[ref] ??= []).push(k)
  for (const step of p.steps || []) {
    const [key, block] = step.split('/')
    if (!Object.hasOwn(data.pages, key) || (block && !data.pages[key].text.includes('^' + block)))
      throw new Error('Paso de ruta incompleto · ' + step)
  }
}
data.incoming = incoming
if (missing.size) throw new Error('Enlaces wiki sin destino · ' + [...missing].join(', '))
const pkg = 'node_modules/'
const katex = pkg + 'katex/dist/'
const font = (file) => 'data:font/woff2;base64,' + readFileSync(file).toString('base64')
let css = read(katex + 'katex.min.css').replace(
  /src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,
  (_, file) => 'src:url(' + font(katex + file) + ') format("woff2")',
)
for (const name of ['inter', 'source-serif-4']) {
  const path = pkg + '@fontsource-variable/' + name + '/files/' + name + '-latin-wght-normal.woff2'
  css +=
    '@font-face{font-family:' + name + ';font-weight:100 900;src:url(' + font(path) + ') format("woff2")}'
}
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
const files = new Set(['@fontsource-variable/inter', '@fontsource-variable/source-serif-4'])
for (const input of Object.keys(result.metafile.inputs)) {
  const name = input.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]
  if (name) files.add(name)
}
data.licenses = [...files]
  .map(
    (name) =>
      name +
      '\n' +
      readdirSync(pkg + name)
        .filter((n) => /^licen[cs]e/i.test(n) && existsSync(pkg + name + '/' + n))
        .map((n) => read(pkg + name + '/' + n))
        .join('\n'),
  )
  .join('\n\n')
const safe = (x) => x.replace(/<\/script/gi, '<\\/script')
const html = read('index.html')
  .replace('/*ESTILOS*/', () => css + read('atlas.css'))
  .replace('/*DATOS*/', () => JSON.stringify(data).replaceAll('<', '\\u003c'))
  .replace('/*APLICACION*/', () => safe(result.outputFiles[0].text))
writeFileSync(join(folder, 'index.html'), html)
console.log(
  'Markdown procesado con Quartz · ' + Object.values(incoming).flat().length + ' enlaces entre artículos',
)
