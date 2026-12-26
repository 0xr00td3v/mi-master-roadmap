import {build} from 'esbuild'
import {cpSync as copy, readFileSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs'
const out='.lab/'
mkdirSync(out,{recursive:true})
const opts={conditions:['production'],bundle:true,minify:true,format:'esm',define:{'process.env.NODE_ENV':'"production"','import.meta.env.PROD':'false','import.meta.env.DEV':'false'}}
await build({...opts,entryPoints:['laboratorio/pizarra.jsx','laboratorio/espacio.js'],outdir:out,splitting:true,loader:{'.woff2':'file','.woff':'file','.ttf':'file'}})
// Evitar incluso el intento de buscar fuentes de reserva fuera del servidor local.
for (const file of readdirSync(out).filter(f=>f.startsWith('chunk-')&&f.endsWith('.js'))) {
  const js=readFileSync(out+file,'utf8')
  if(js.includes('https://esm.sh/')) writeFileSync(out+file,js.replace(/"ASSETS_FALLBACK_URL",`https:\/\/esm[.]sh\/.*?dist\/prod\/`/g,'"ASSETS_FALLBACK_URL",location.origin+"/lab/"'))
}
for(const [src,dest] of Object.entries({
  'mathlive/mathlive.min.mjs':'mathlive.js','mathlive/fonts':'fonts',
  '@excalidraw/excalidraw/dist/prod/fonts':'fonts',
  'jsxgraph/distrib/jsxgraphcore.js':'jsx.js','jsxgraph/distrib/jsxgraph.css':'jsx.css',
  'plotly.js-dist-min/plotly.min.js':'plotly.js','mermaid/dist/mermaid.min.js':'mermaid.js',
  'pyodide':'py'
})) copy('node_modules/'+src,out+dest,{recursive:true})
for(const f of readdirSync('.motores').filter(x=>x.endsWith('.whl'))) copy('.motores/'+f,out+'py/'+f)
const cir='.motores/circuit/ts/'
copy(cir+'public',out+'circuit/',{recursive:true})
copy('.motores/circuit/COPYING.txt',out+'circuit/COPYING.txt')
copy(cir+'iframe.html',out+'circuit/iframe.html')
copy(cir+'style.css',out+'circuit/style.css')
await build({...opts,keepNames:true,entryPoints:[cir+'main.ts'],outfile:out+'circuit/main.js',nodePaths:['node_modules']})
writeFileSync(out+'circuit/index.html','<!doctype html><meta charset=utf-8><link rel=stylesheet href=style.css><link rel=stylesheet href=circuitjs/font/fontello.css><body><script type=module src=main.js></script>')
for (const f of ['index.html','editor.js','python.js']) copy('laboratorio/'+f,out+f)
