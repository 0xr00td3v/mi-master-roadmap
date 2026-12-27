import test from 'node:test'
import assert from 'node:assert/strict'
import {crearModelo,disponer} from '../web/aprendizaje-modelo.mjs'
const temas={r:{k:'raiz',h:['e']},e:{k:'grupo',t:'Eje',h:['a','b'],p:'r'},a:{k:'area',h:['s'],p:'e'},b:{k:'area',h:['s2'],p:'e'},s:{k:'subtema',h:['l1','l2','l3'],p:'a'},s2:{k:'subtema',h:['l4'],p:'b'},l1:{k:'nivel',n:1,h:['c'],p:'s'},l2:{k:'nivel',n:2,h:[],p:'s'},l3:{k:'nivel',n:3,h:[],p:'s'},l4:{k:'nivel',n:1,h:[],p:'s2'},c:{k:'concepto',h:[],p:'l1'}}
const D={raiz:'r',temas,rutas:{etapas:[{id:'x',esenciales:['a'],ampliaciones:['b']}]},red:{aristas:[['a','requiere','b','1'],['l2','continua','l1','progresión']]}}
test('el dominio se comparte por ID, el núcleo excluye ampliaciones y nivel 3',()=>{
  const m=crearModelo(D,{c:{estado:5},l2:{estado:3},l3:{estado:0},s2:{estado:5}})
  assert.equal(m.dominio('l1'),100)
  assert.equal(m.dominio('s'),160/3)
  assert.equal(m.avanceGlobal,80)
  assert.equal(m.dominio('e'),(160/3+100)/2)
  assert.deepEqual(m.requisitos('a'),['b'])
  assert.deepEqual(m.pendientes('a'),[])
  assert.deepEqual(m.requisitos('l2'),[])
  assert.deepEqual(m.requisitos('l2',true),['l1'])
})
test('una autoevaluación explícita no cambia los estados de sus hijos',()=>{
  const m=crearModelo(D,{s:{estado:4}})
  assert.equal(m.dominio('s'),80)
  assert.equal(m.dominio('l1'),0)
  assert.equal(m.avanceGlobal,0)
  assert.deepEqual(m.pendientes('a'),['b'])
  assert.ok(m.mapaCampo('s',true).ids.includes('s'))
  assert.ok(m.mapaCampo('l1',true).ids.includes('l1'))
  assert.ok(m.mapaCampo('a',true).arcos.some(e=>e.source==='b'&&e.target==='a'&&e.tipo==='requiere'))
})
test('la disposición no superpone los nodos y respeta los requisitos',()=>{
  const p=disponer(['a','b','c'],[{source:'b',target:'a',tipo:'requiere'}])
  assert.ok(p.get('a').y>p.get('b').y)
  assert.equal(new Set([...p.values()].map(v=>v.x+','+v.y)).size,3)
})
