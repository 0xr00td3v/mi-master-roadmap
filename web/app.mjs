// Atlas · biblioteca de investigación. El temario es un árbol; cada tema se estudia en cinco
// pasos (observar, cuestionar, investigar, experimentar, comprender) y tus notas viven en Obsidian.
import { grafo } from './grafo.mjs'

const D = JSON.parse(document.getElementById('datos').textContent)
const T = D.temas
const N = D.notas || {}
const $ = (s) => document.querySelector(s)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const enlace = (k, texto = T[k].t) => `<a href="#/${k}" data-k="${k}">${esc(texto)}</a>`
const PASOS = ['Observar', 'Cuestionar', 'Investigar', 'Experimentar', 'Comprender']
const arbol = $('#arbol'), pagina = $('#pagina'), relaciones = $('#relaciones')

const camino = (k) => {
  const out = []
  for (let x = k; x; x = T[x].p) out.unshift(x)
  return out
}
const total = (k) => T[k].h.reduce((n, h) => n + 1 + total(h), 0)
const marca = (k) => (N[k] ? (N[k].estado === 'comprendido' ? ' <span class="marca" title="Comprendido">✓</span>' : ' <span class="marca" title="Con notas">•</span>') : '')

/* ---------- Árbol lateral ---------- */
const abiertos = new Set()
function fila(k) {
  const t = T[k]
  const abierto = abiertos.has(k)
  const hijos = abierto && t.h.length ? `<ul>${t.h.map(fila).join('')}</ul>` : ''
  return `<li class="${t.d === 1 ? 'rama-raiz' : ''}"><div class="fila"><button data-k="${k}" ${t.h.length ? '' : 'disabled'} aria-expanded="${abierto}" aria-label="${abierto ? 'Cerrar' : 'Abrir'} ${esc(t.t)}">${abierto ? '▾' : '▸'}</button>${enlace(k)}${marca(k)}</div>${hijos}</li>`
}
function pintarArbol(actual) {
  for (const k of camino(actual).slice(0, -1)) abiertos.add(k)
  arbol.innerHTML = `<h3>Temario</h3><ul>${T[D.raiz].h.map(fila).join('')}</ul>`
  const a = arbol.querySelector(`a[data-k="${CSS.escape(actual)}"]`)
  a?.classList.add('actual')
  a?.scrollIntoView({ block: 'nearest' })
}
arbol.addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-k]')
  if (!b) return
  const k = b.dataset.k
  abiertos.has(k) ? abiertos.delete(k) : abiertos.add(k)
  const y = arbol.scrollTop
  pintarArbol(actualId())
  arbol.scrollTop = y
  arbol.querySelector(`button[data-k="${CSS.escape(k)}"]`)?.focus()
})

/* ---------- Página de un tema ---------- */
const toc = (k, nivel = 2) =>
  T[k].h.length
    ? `<ul class="toc">${T[k].h.map((h) => `<li>${enlace(h)}${marca(h)}${T[h].h.length ? ` <span class="cuenta">· ${total(h)}</span>` : ''}${nivel > 1 ? toc(h, nivel - 1) : ''}</li>`).join('')}</ul>`
    : ''
function secciones(texto) {
  const out = {}
  let actual = null
  for (const l of (texto || '').split('\n')) {
    const m = l.match(/^##\s+(.+?)\s*$/)
    if (m) actual = PASOS.find((p) => norm(m[1]).startsWith(norm(p))) || null
    else if (actual) out[actual] = (out[actual] || '') + l + '\n'
  }
  for (const k in out) out[k] = out[k].trim()
  return out
}
const busca = (base, q) => base + encodeURIComponent(q)
function fuentes(t) {
  const es = t.t, en = t.en
  return [
    ['Wikipedia en español', busca('https://es.wikipedia.org/wiki/Special:Search?go=Go&search=', es)],
    ['Wikipedia en inglés', busca('https://en.wikipedia.org/wiki/Special:Search?go=Go&search=', en)],
    ['arXiv · artículos', busca('https://arxiv.org/search/?searchtype=all&query=', en)],
    ['Semantic Scholar', busca('https://www.semanticscholar.org/search?q=', en)],
    ['MIT OpenCourseWare', busca('https://ocw.mit.edu/search/?q=', en)],
    ['Libros abiertos (OpenStax)', busca('https://openstax.org/search?q=', en)],
    ['Wikimedia Commons · imágenes', busca('https://commons.wikimedia.org/w/index.php?search=', en)],
    ['YouTube · conferencias', busca('https://www.youtube.com/results?search_query=', en + ' lecture')],
  ]
}
const plantilla = (k) => `---\ntema: ${k}\nestado: investigando\n---\n# ${T[k].t}\n\n## Observar\n\n## Cuestionar\n\n## Investigar\n\n## Experimentar\n\n## Comprender\n`
const obsidian = (k) =>
  D.vault
    ? N[k]
      ? `obsidian://open?path=${encodeURIComponent(`${D.vault}/notas/${k}.md`)}`
      : `obsidian://new?path=${encodeURIComponent(`${D.vault}/notas/${k}.md`)}&content=${encodeURIComponent(plantilla(k))}`
    : null

const GUIA = {
  Observar: 'Mira el fenómeno antes de leer la teoría: una imagen, un diagrama, una demostración interactiva o algo en tu propio Linux.',
  Cuestionar: 'Escribe tus preguntas: qué no entiendes, por qué funciona así, qué pasaría si cambiara algo.',
  Investigar: 'Busca respuestas en las fuentes. Anota cuál usaste y qué aportó cada una.',
  Experimentar: 'Comprueba algo con tus manos: un programa, un circuito simulado, una medición o un cálculo en papel.',
  Comprender: 'Explícalo con tus palabras, sin mirar. Anota lo que todavía no sabes explicar.',
}

function tema(k) {
  const t = T[k]
  const ruta = camino(k)
  const notas = secciones(N[k]?.texto)
  const obs = obsidian(k)
  pagina.innerHTML = `
    <div class="ruta">/${ruta.slice(1).map((x) => `<a href="#/${x}">${x}</a>`).join('/')}</div>
    <h1>${esc(t.t)}</h1>
    <p class="en">${esc(t.en)}${N[k] ? ` · <span class="estado">${N[k].estado === 'comprendido' ? '✓ comprendido' : '• con notas'}</span>` : ''}</p>
    ${t.h.length ? `<h2>Contenido</h2>${toc(k)}` : ''}
    ${PASOS.map((p, i) => `<h2 id="${norm(p)}"><span class="paso">${i + 1}</span>${p}</h2>
      ${p === 'Investigar' ? `<ul class="fuentes">${fuentes(t).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noreferrer">${n}</a></li>`).join('')}</ul>` : ''}
      ${notas[p] ? `<div class="nota">${esc(notas[p])}</div>` : `<p class="vacio">${GUIA[p]}</p>`}`).join('')}
    <p>${obs ? `<a class="boton" href="${esc(obs)}">${N[k] ? 'Abrir mi nota en Obsidian' : 'Crear mi nota en Obsidian'}</a>` : `<span class="vacio">Tus notas van en <code>notas/${k}.md</code>. Abre Atlas con <code>python3 atlas.py web</code> para crearlas desde aquí.</span>`}</p>`
  relacionesDe(k)
}

function portada() {
  const ramas = T[D.raiz].h
  const conNotas = Object.keys(N).length
  pagina.innerHTML = `
    <div class="ruta">/</div>
    <h1>Ciencias de la computación</h1>
    <p class="en">Computer science · ${Object.keys(T).length - 1} temas en ${ramas.length} ramas${conNotas ? ` · ${conNotas} con tus notas` : ''}</p>
    <div class="metodo"><strong>Cómo se estudia aquí.</strong> Elige un tema del árbol y recórrelo en cinco pasos, escribiendo en tu nota de Obsidian:
      <ol>${PASOS.map((p) => `<li><strong>${p}.</strong> ${GUIA[p]}</li>`).join('')}</ol>
      Atlas no explica: ordena el campo y te da dónde investigar. La explicación la construyes tú.</div>
    <h2>Ramas</h2>
    <ul class="ramas-portada">${ramas.map((r) => `<li>${enlace(r)} <span class="cuenta">· ${total(r)} temas</span><br><small class="en">${esc(T[r].en)}</small></li>`).join('')}</ul>
    <h2>Árbol completo</h2>${toc(D.raiz, 2)}`
  relacionesDe(D.raiz)
}

/* ---------- Barra derecha: grafo local y vecinos ---------- */
let g = null
function relacionesDe(k) {
  g?.destruir()
  const t = T[k]
  const ids = new Set([k, ...t.h])
  if (t.p) {
    ids.add(t.p)
    for (const s of T[t.p].h) ids.add(s)
  }
  const nodos = [...ids].map((x) => ({
    id: x,
    label: T[x].t,
    r: x === k ? 8 : x === t.p ? 6 : 3 + Math.min(5, Math.sqrt(T[x].h.length) * 1.5),
    color: x === k ? '#004b6b' : x === t.p ? '#6d4100' : T[x].h.length ? '#5b8299' : '#9aa5ab',
    marca: N[x] ? '#2b7a3d' : null,
    grande: x === t.p,
  }))
  const enlaces = [...ids].filter((x) => T[x].p && ids.has(T[x].p)).map((x) => ({ source: T[x].p, target: x, tipo: 'rel' }))
  relaciones.innerHTML = `<h4>Mapa local</h4><canvas class="lienzo" aria-label="Mapa de ${esc(t.t)}"></canvas>
    <p class="leyenda">Arrastra, acerca con la rueda, clic para abrir.</p>
    ${t.p ? `<h4>Está dentro de</h4><ul><li>${enlace(t.p)}</li></ul>` : ''}
    ${t.p && T[t.p].h.length > 1 ? `<h4>Temas hermanos</h4><ul>${T[t.p].h.filter((x) => x !== k).map((x) => `<li>${enlace(x)}${marca(x)}</li>`).join('')}</ul>` : ''}`
  g = grafo(relaciones.querySelector('canvas'), { nodos, enlaces, centro: k, alAbrir: (x) => (location.hash = '#/' + x) })
}

/* ---------- Búsqueda ---------- */
const q = $('#q'), res = $('#resultados')
const indice = Object.entries(T).map(([k, t]) => [k, norm(t.t + ' ' + t.en)])
q.addEventListener('input', () => {
  const v = norm(q.value.trim())
  if (!v) return (res.hidden = true)
  const hits = indice.filter(([, n]) => n.includes(v)).slice(0, 15)
  res.innerHTML = hits.length
    ? hits.map(([k], i) => `<a href="#/${k}" aria-selected="${i === 0}">${esc(T[k].t)}<small>${esc(camino(k).slice(1, -1).map((x) => T[x].t).join(' / ') || 'rama')}</small></a>`).join('')
    : '<p class="vacio" style="padding:4px 8px">Sin resultados</p>'
  res.hidden = false
})
$('#buscar').addEventListener('submit', (ev) => {
  ev.preventDefault()
  const a = res.querySelector('a')
  if (a) location.hash = a.getAttribute('href')
})
res.addEventListener('click', () => {
  res.hidden = true
  q.value = ''
})

/* ---------- Navegación ---------- */
const actualId = () => {
  const k = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  return T[k] ? k : D.raiz
}
function mostrar() {
  const k = actualId()
  k === D.raiz ? portada() : tema(k)
  document.title = (k === D.raiz ? '' : T[k].t + ' · ') + 'Atlas'
  pintarArbol(k)
  window.scrollTo(0, 0)
  pagina.focus({ preventScroll: true })
  document.body.classList.remove('arbol-abierto')
}
addEventListener('hashchange', mostrar)
$('#ver-arbol').addEventListener('click', () => {
  const v = document.body.classList.toggle('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded', v)
})
mostrar()
