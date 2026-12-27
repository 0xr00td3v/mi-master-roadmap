import test from 'node:test'
import assert from 'node:assert/strict'
import {rutaWikipedia,leerRutaWikipedia} from '../web/wikipedia.mjs'

test('búsquedas y artículos conservan el retorno original a Atlas',()=>{
  const buscar=rutaWikipedia('https://es.wikipedia.org/wiki/Special:Search?go=Go&search=Aritm%C3%A9tica','#/aritmetica')
  const d=leerRutaWikipedia(buscar)
  assert.equal(d.search,'Aritmética')
  assert.equal(d.desde,'#/aritmetica')
  const articulo=rutaWikipedia('https://es.m.wikipedia.org/wiki/N%C3%BAmero_entero',buscar)
  assert.equal(leerRutaWikipedia(articulo).host,'es.wikipedia.org')
  assert.equal(leerRutaWikipedia(articulo).page,'Número_entero')
  assert.equal(leerRutaWikipedia(articulo).desde,'#/aritmetica')
})
test('solo enlaces de lectura Wikipedia y compatibilidad con enlaces antiguos',()=>{
  for(const url of ['https://example.org/wiki/Algo','https://es.wikipedia.org.example.org/wiki/A','https://es.wikipedia.org/w/api.php','https://es.wikipedia.org/wiki/A?action=edit','https://es.wikipedia.org:8443/wiki/A','http://es.wikipedia.org/wiki/A','https://usuario@es.wikipedia.org/wiki/A','javascript:alert(1)'])assert.equal(rutaWikipedia(url),null)
  const antiguo='#/-/visor?url='+encodeURIComponent('https://es.wikipedia.org/wiki/Alfabeto')
  assert.equal(leerRutaWikipedia(antiguo).page,'Alfabeto')
  assert.equal(leerRutaWikipedia(antiguo).desde,'#/')
  assert.equal(leerRutaWikipedia('#/-/visor?url=https%3A%2F%2Fexample.org'),null)
})
