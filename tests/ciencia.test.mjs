import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from "node:module"
const LZString=createRequire(new URL("../web/package.json",import.meta.url))("lz-string")
import {relaciones} from '../web/relaciones.mjs'
import {revisar} from '../web/cobertura.mjs'
import {escena,simular} from '../web/experimentos.mjs'
import {renderNota} from '../web/notas.mjs'
import {pares} from '../web/red-personal.mjs'

const red=(a,b='')=>relaciones({recursos:[],catalogo:[],notas:[
  {id:'a',ruta:'a.md',cuerpo:a,aliases:[]},
  {id:'b',ruta:'b.md',cuerpo:b,aliases:['otra']}
]})
const seccion='## Relaciones\n\n'
test('relaciones explícitas, menciones, condiciones y ciclos compatibles',()=>{
  const {aristas,avisos}=red(seccion+'- requiere:: [[otra]] — formal\n- requiere:: [[b]] — práctica\n- utiliza:: [[b]]',
    seccion+'- requiere:: [[a]] — formal')
  assert.equal(aristas.length,4)
  assert.equal(avisos.length,2)
  assert.ok(avisos.every(a=>a.mensaje.includes('formal')))
  assert.deepEqual(pares(aristas),[{source:'a',target:'b',tipo:'req',ambos:true}])
})
test('no se inventan relaciones ni destinos, ni se interpreta código',()=>{
  const {aristas,avisos}=red('[[b]] y [[otra]]\n\n'+seccion+'- inventada:: [[b]]\n- cita:: [[ausente]]\n\n~~~md\n- requiere:: [[b]]\n~~~')
  assert.deepEqual(aristas.map(e=>e.r),['menciona'])
  assert.equal(avisos.length,2)
})
test('una relación contextual no elimina otra',()=>{
  const {aristas,avisos}=red(seccion+'- requiere:: [[b]] — teoría\n- requiere:: [[b]] — teoría',
    seccion+'- requiere:: [[a]] — práctica')
  assert.equal(aristas.length,2)
  assert.equal(avisos.length,1)
  assert.match(avisos[0].mensaje,/repetida/)
})
test('KaTeX aislado, código resaltado, pie de nota y HTML inerte',()=>{
  const html=renderNota('Texto $x^2$ y $x^{2$ [^1]\n\n$$x=2$$\n\n[^1]: Pie\n\n~~~python\nreturn "dato"\n~~~\n\n<script>alert(1)</script>',{t:'tema'},()=>null)
  for (const clase of ['katex-display','katex-error','footnote-ref','hljs-keyword']) assert.ok(html.includes(clase),clase)
  assert.doesNotMatch(html,/<script>/)
})
test('modelo reproducible, finito y acotado',()=>{
  const parametros={modelo:'lineal-v1',pendiente:3,intercepto:-1,desde:0,hasta:2,pasos:2}
  assert.deepEqual(simular(parametros),[[0,-1],[1,2],[2,5]])
  assert.deepEqual(simular(parametros),simular({...parametros}))
  for (const cambio of [{modelo:'desconocido'},{pasos:1e10},{pendiente:NaN},{hasta:0}])
    assert.throws(()=>simular({...parametros,...cambio}))
})
test('escenas originales y comprimidas, sin ejecutar código',()=>{
  const obj={type:'rectangle',x:0,y:0,width:90,height:50}
  const texto=JSON.stringify({elements:[obj,{isDeleted:true}]})
  assert.deepEqual(escena(texto),[obj])
  assert.deepEqual(escena('```compressed-json\n'+LZString.compressToBase64(texto)+'\n```'),[obj])
  assert.throws(()=>escena('<script>'))
})
test('cobertura por edición, sin contar una unidad dos veces',()=>{
  const marco={id:'CS2023',elementos:[{id:'A'},{id:'B'}]}
  const notas=[{id:'a',cobertura:['CS2023/A confirmada','CS2023/B excluida']},{id:'b',cobertura:['CS2023/A confirmada','CE2016/B parcial']}]
  const resultado=revisar(marco,notas)
  assert.equal(resultado.total,1)
  assert.equal(resultado.confirmadas,1)
  assert.equal(revisar(marco,[]).confirmadas,0)
  assert.equal(revisar(marco,[...notas,{id:'c',cobertura:['CS2023/A excluida']}]).filas[0].estado,'conflicto')
})
