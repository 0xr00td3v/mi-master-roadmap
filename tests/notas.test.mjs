import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderNota } from '../web/notas.mjs'

const tema = { t:'Prueba' }
const ver = texto => renderNota(texto, tema, nombre => nombre === 'TCP' ? 'tcp' : null)
const cabecera = '---\ntema: prueba\nestado: investigando\n---\n# Prueba\n\nTema: [[Prueba]]\n\n'

test('la plantilla sola no añade apartados', () => {
  assert.equal(ver(cabecera), '')
  assert.equal(ver(''), '')
  assert.equal(ver(cabecera.replaceAll('\n','\r\n')), '')
})
test('respeta introducción, encabezados repetidos y orden personal', () => {
  const nota = ver(cabecera+'Primero\n\n## Comprender\n\nA\n\n## Otra idea\n\nB\n\n## Otra idea\n\nC')
  assert.match(nota,/Primero.*Comprender.*A.*Otra idea.*B.*Otra idea.*C/s)
  assert.match(ver('## Observar'), /<h2>Observar<\/h2>/)
  assert.match(ver('    línea con sangría'), /<pre>/)
})
test('solo se ocultan huecos de la antigua plantilla', () => {
  const nota = ver(cabecera+'## Observar\n\n## Cuestionar\n\nMi pregunta\n\n## Investigar\n\n## Experimentar\n\n## Comprender\n\nConclusión')
  assert.deepEqual(nota.match(/<h2>.*?<\/h2>/g), ['<h2>Cuestionar</h2>', '<h2>Comprender</h2>'])
  assert.match(nota,/Mi pregunta.*Conclusión/s)
})
test('texto, enlaces internos, listas, código y tablas', () => {
  const nota = ver('**Libre**\n\n- [[TCP|Transporte]]\n\n~~~c\n## Observar\n~~~\n\n| A | B |\n|---|---|\n| 1 | 2 |')
  for (const html of ['<strong>Libre</strong>', '<ul>', 'href="#/tcp"', 'Transporte', '<table>', '## Observar']) {
    assert.ok(nota.includes(html), html)
  }
  assert.equal(ver('hola'), '<p>hola</p>\n')
})
test('los apuntes no ejecutan HTML ni cargan imágenes externas', () => {
  const html = ver('<script>alert(1)</script>\n\n[x](javascript:alert)\n\n![img](https://example.org/i.png)')
  assert.doesNotMatch(html, /<script|href="javascript:|<img/)
})
