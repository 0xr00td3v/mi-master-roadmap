import test from 'node:test'
import assert from 'node:assert/strict'
import {restaurarEspacios} from '../web/espacios.mjs'

test('los espacios conservan pestañas, selección y posición de lectura',()=>{
  const anterior={activo:1,grupos:[{nombre:'Física',activo:0,pestanas:[{hash:'#/tcp',titulo:'TCP',y:300}]},{nombre:'Investigación',activo:1,pestanas:[{hash:'#/-/aprendizaje',titulo:'Ruta',y:0},{hash:'#/-/visor?url=https%3A%2F%2Fexample.org',titulo:'Fuente',y:100}]}]}
  const d=restaurarEspacios(JSON.stringify(anterior))
  assert.equal(d.activo,1)
  assert.deepEqual(d.grupos.map(g=>({nombre:g.nombre,activo:g.activo,pestanas:g.pestanas.map(({hash,titulo,y})=>({hash,titulo,y}))})),anterior.grupos)
  assert.equal(new Set(d.grupos.flatMap(g=>g.pestanas.map(p=>p.id))).size,3)
})
test('estado inválido, rutas externas y límites no rompen la aplicación',()=>{
  assert.equal(restaurarEspacios('no-json').grupos[0].pestanas[0].hash,'#/')
  const d=restaurarEspacios({activo:99,grupos:[{nombre:'x',activo:8,pestanas:[{hash:'javascript:alert(1)'},{hash:'#/tcp',titulo:'TCP',y:-1}]}]})
  assert.equal(d.activo,0);assert.equal(d.grupos[0].activo,0);assert.equal(d.grupos[0].pestanas.length,1);assert.equal(d.grupos[0].pestanas[0].hash,'#/tcp');assert.equal(d.grupos[0].pestanas[0].y,0)
})

test('conserva ramas, carpetas, favoritos y fijadas; descarta ciclos',()=>{
  const raw={panel:'mapa',favoritos:[{hash:'#/tcp',titulo:'TCP'}],grupos:[{nombre:'Ciencias',activo:1,pestanas:[{id:'a',hash:'#/tcp',fijada:true},{id:'b',hash:'#/udp',padre:'c'}],carpetas:[{id:'c',nombre:'Redes',padre:'a'}]}]}
  const d=restaurarEspacios(raw)
  assert.equal(d.panel,'mapa');assert.equal(d.grupos[0].pestanas[0].fijada,true)
  assert.equal(d.grupos[0].pestanas[1].padre,'c')
  assert.equal(d.grupos[0].carpetas[0].padre,'a');assert.equal(d.favoritos[0].hash,'#/tcp')
  raw.grupos[0].pestanas[0].padre='b'
  assert.equal(restaurarEspacios(raw).grupos[0].pestanas[0].padre,null)
})
