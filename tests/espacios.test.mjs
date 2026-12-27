import test from 'node:test'
import assert from 'node:assert/strict'
import {restaurarEspacios} from '../web/espacios.mjs'

test('los espacios conservan pestañas, selección y posición de lectura',()=>{
  const anterior={activo:1,grupos:[{nombre:'Física',activo:0,pestanas:[{hash:'#/tcp',titulo:'TCP',y:300}]},{nombre:'Investigación',activo:1,pestanas:[{hash:'#/-/aprendizaje',titulo:'Ruta',y:0},{hash:'#/-/visor?url=https%3A%2F%2Fexample.org',titulo:'Fuente',y:100}]}]}
  assert.deepEqual(restaurarEspacios(JSON.stringify(anterior)),anterior)
})
test('estado inválido, rutas externas y límites no rompen la aplicación',()=>{
  assert.equal(restaurarEspacios('no-json').grupos[0].pestanas[0].hash,'#/')
  const d=restaurarEspacios({activo:99,grupos:[{nombre:'x',activo:8,pestanas:[{hash:'javascript:alert(1)'},{hash:'#/tcp',titulo:'TCP',y:-1}]}]})
  assert.deepEqual(d,{activo:0,grupos:[{nombre:'x',activo:0,pestanas:[{hash:'#/tcp',titulo:'TCP',y:0}]}]})
})
