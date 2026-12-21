import { test } from 'node:test'
import assert from 'node:assert/strict'
import { combinar } from './cuaderno.mjs'

const temas={a:{},b:{}}
const db={notas:{a:{texto:'original',grado:0}},favoritos:['a'],tema:'oled'}
const copia={tema:'claro',favoritos:['b','b','constructor','z'],notas:{
  a:{texto:'vieja',grado:1},b:{texto:'prueba',grado:3,fecha:123},z:{}}}
test('Restaura y conserva el trabajo local, también tras repetir',()=>{
  const {datos,nuevas,omitidas}=combinar(db,copia,temas)
  assert.deepEqual([nuevas,omitidas],[1,2])
  assert.deepEqual(datos,{...db,favoritos:['a','b'],notas:{a:db.notas.a,b:copia.notas.b}})
  assert.deepEqual(combinar(datos,copia,temas).datos,datos)
})
test('Rechaza entradas inválidas sin mutar el original',()=>{
  for(const cambio of [{grado:8},{texto:''},{fecha:-1},{texto:[]}]){
    assert.throws(()=>combinar(db,{...copia,notas:{b:{...copia.notas.b,...cambio}}},temas))
  }
  assert.throws(()=>combinar(db,null,temas))
  assert.equal(db.notas.b,undefined)
})

import { evaluar, retos } from './retos.mjs'
import { readdirSync } from 'node:fs'
test('Cada laboratorio tiene un reto y admite intentos sin revelar la solución',()=>{
  const archivos=readdirSync(new URL('../conocimiento/',import.meta.url))
  assert.deepEqual(archivos.filter(x=>x.endsWith('.md')).sort(),Object.keys(retos).map(k=>k+'.md').sort())
  for(const [k,[,valor]] of Object.entries(retos)){
    assert.match(evaluar(k,''),/^Escribe/)
    assert.match(evaluar(k,String(valor+1)),/^Inténtalo/)
    assert.match(evaluar(k,String(valor).replace('.',',')),/^Correcto/)
  }
})
