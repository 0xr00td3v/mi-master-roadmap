import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reader } from './lectura.mjs'
const { render, wiki } = reader({
  names: { Cálculo: 'calculo', 'Def · Función': 'idea-funcion' },
  pages: { calculo: { path: 'aula/Cálculo.md' } },
  ideas: { funcion: { id: 'funcion', nombre: 'Función' } },
  assets: { 'Capas.pdf': 'datos' },
})

test('Enlaces de Obsidian, alias, bloques y adjuntos', () => {
  assert.equal(wiki('Atlas por capas', 'Funcion'), 'idea-funcion')
  assert.equal(wiki('Cálculo', '^t01'), 'calculo/t01')
  const html = render(
    '[[Cálculo#^t01|leer]] · [[Def · Función]] · [[Capas.pdf]]\n\n- Tema ^t01',
    'calculo',
  )
  for (const snippet of [
    'href="#/calculo/t01">leer',
    'id="t01"',
    'href="#/idea-funcion"',
    'archivo/Capas.pdf',
  ])
    assert.ok(html.includes(snippet), snippet)
})

test('Fórmulas en línea, en bloque y en tablas', () => {
  const html = render('$x^2$\n\n$$\n\\frac{1}{2}\n$$\n\n|Valor|Unidad|\n|---|---|\n|$t$|s|')
  assert.equal((html.match(/class="katex"/g) || []).length, 3)
  assert.ok(html.includes('katex-display') && html.includes('<table>'))
})

test('El contraste se abre tras el intento y el código permanece literal', () => {
  const html = render('> [!tip]- Contraste\n> Respuesta\n\n`[[Cálculo]]`')
  assert.ok(html.includes('<details class="callout callout-tip"><summary>Contraste</summary>'))
  assert.ok(html.includes('<code>[[Cálculo]]</code>'))
})

test('Los apuntes no ejecutan HTML, scripts ni imágenes de seguimiento', () => {
  const html = render(
    '<img src="https://example.org/x">\n\n[ir](javascript:alert)\n\n![gráfico](https://example.org/x)',
  )
  assert.ok(!/<img |href="javascript:/i.test(html))
})

test('Un diagrama conserva su fuente cuando no hay un formato reconocido', () => {
  const html = render('```mindmap\nmindmap\n  Límite\n    Función\n```')
  assert.ok(html.includes('class="diagram"') && html.includes('Límite'))
})

test('Las fuentes son enlaces externos de la lectura, sin código ni referencias internas', () => {
  const sources = []
  render(
    '[Curso](https://ocw.mit.edu/) · [[Cálculo]] · `[Código](https://example.org/)`',
    'calculo',
    { inspect: true, onExternal: (href, name) => sources.push([href, name]) },
  )
  assert.deepEqual(sources, [['https://ocw.mit.edu/', 'Curso']])
})

test('Cada callout lleva su tipo para darle estilo', () => {
  const html = render('> [!abstract] Resumen\n> Texto [1]')
  assert.ok(html.includes('class="callout callout-abstract"'))
})
