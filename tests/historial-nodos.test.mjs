import test from 'node:test'
import assert from 'node:assert/strict'
import {crearHistorial} from '../web/historial-nodos.mjs'
test('historial de nodos permite retroceder, avanzar y abrir una rama nueva',()=>{
  const h=crearHistorial()
  assert.equal(h.puedeVolver(),false)
  h.registrar('a');h.registrar('a');h.registrar('b');h.registrar('c')
  assert.equal(h.volver(),'b')
  assert.equal(h.volver(),'a')
  assert.equal(h.puedeVolver(),false)
  assert.equal(h.avanzar(),'b')
  h.registrar('b')
  assert.equal(h.puedeAvanzar(),true)
  h.registrar('d')
  assert.equal(h.puedeAvanzar(),false)
  assert.equal(h.volver(),'b')
})
