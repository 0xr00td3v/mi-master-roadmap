// Atlas · lector de solo lectura. Presenta el roadmap y las fichas; se escribe en Obsidian.
import { grafo, colorDe } from './grafo.mjs'
import { esc, norm, url } from './lectura.mjs'

const D = JSON.parse(document.getElementById('datos').textContent)
const C = D.conceptos
const P = D.progreso || {}
const $ = (s) => document.querySelector(s)
const arbol = $('#arbol'), articulo = $('#articulo'), margen = $('#margen'), cuerpo = $('.cuerpo')

// Ramas del roadmap: índice estable para colores y orden.
const ramas = D.roadmap.niveles.flatMap((n) => n.ramas.map((r) => r.rama))
const colorRama = (r) => (ramas.includes(r) ? colorDe(ramas.indexOf(r)) : '#888')
const enlace = (k, texto = C[k]?.t ?? k) => `<a href="${url(k)}" data-c="${esc(k)}">${esc(texto)}</a>`

function estado(k) {
  const c = C[k], p = P[k]
  if (p?.estado === 'demostrado' || p?.estado === 'dominado') return ['demostrado', '●', 'Demostrado']
  if (c.leido) return ['leido', '✓', 'Leído']
  if (c.red === 'borrador') return ['borrador', '◇', 'Borrador sin verificar']
  return ['', '○', 'Sin leer']
}
const marca = (k) => {
  const [cls, sym, t] = estado(k)
  return `<span class="marca-estado ${cls}" title="${t}">${sym}</span>`
}

/* ---------- Árbol del roadmap: nivel → rama → concepto → sus bases, sin fin ---------- */
const abiertos = new Set(JSON.parse(sessionStorage.getItem('atlas-abiertos') || '[]'))
const guardar = () => {
  try { sessionStorage.setItem('atlas-abiertos', JSON.stringify([...abiertos])) } catch {}
}
function nodo(k, ruta, vistos) {
  const c = C[k]
  if (!c) return ''
  const clave = ruta + '>' + k
  const repetido = vistos.has(k)
  const hijos = repetido ? [] : c.req.filter((r) => C[r])
  const abierto = abiertos.has(clave)
  const sub = abierto && hijos.length
    ? `<ul>${hijos.map((h) => nodo(h, clave, new Set([...vistos, k]))).join('')}</ul>`
    : ''
  return `<li class="${repetido ? 'base-repetida' : ''}"><div class="nodo">
    <button class="abre" data-clave="${esc(clave)}" ${hijos.length ? '' : 'disabled'} aria-expanded="${abierto}" aria-label="Bases de ${esc(c.t)}">${abierto ? '▾' : '▸'}</button>
    ${marca(k)}${enlace(k)}</div>${sub}</li>`
}
function pintarArbol() {
  const actual = ruta().id
  arbol.innerHTML =
    D.roadmap.niveles
      .map((n) => {
        const vacio = !n.ramas.length
        return `<h2>${esc(n.nivel)}</h2>` + (vacio
          ? '<p class="contador">por construir</p>'
          : `<ul>${n.ramas
              .map((r) => {
                const leidos = r.metas.filter((k) => C[k]?.leido).length
                return `<li class="rama"><span>${esc(r.rama)} <small class="contador">${leidos}/${r.metas.length}</small></span><ul>${r.metas
                  .map((k) => nodo(k, r.rama, new Set()))
                  .join('')}</ul></li>`
              })
              .join('')}</ul>`)
      })
      .join('') +
    '<p class="contador" style="margin-top:18px">▸ abre las bases de cada concepto.<br>✓ leído · ● demostrado · ◇ borrador · ○ sin leer</p>'
  for (const a of arbol.querySelectorAll('a[data-c]')) if (a.dataset.c === actual) a.classList.add('actual')
}
arbol.addEventListener('click', (ev) => {
  const b = ev.target.closest('button.abre')
  if (!b) return
  const k = b.dataset.clave
  abiertos.has(k) ? abiertos.delete(k) : abiertos.add(k)
  guardar()
  const y = arbol.scrollTop
  pintarArbol()
  arbol.scrollTop = y
})
// Abre en el árbol el camino hasta el concepto actual (primera aparición).
function revelar(k) {
  for (const n of D.roadmap.niveles)
    for (const r of n.ramas) {
      const camino = buscarCamino(r.metas, k, r.rama)
      if (camino) {
        camino.forEach((c) => abiertos.add(c))
        return
      }
    }
}
function buscarCamino(metas, objetivo, prefijo, prof = 0, vistos = new Set()) {
  if (prof > 6) return null
  for (const m of metas) {
    if (!C[m] || vistos.has(m)) continue
    const clave = prefijo + '>' + m
    if (m === objetivo) return []
    const sub = buscarCamino(C[m].req, objetivo, clave, prof + 1, new Set([...vistos, m]))
    if (sub) return [clave, ...sub]
  }
  return null
}

/* ---------- Vistas ---------- */
function ruta() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  if (h.startsWith('-/')) return { id: h, ancla: '' }
  const [id, ...resto] = h.split('/')
  return { id, ancla: resto.join('/') }
}
const buscar = (term) =>
  `<a href="https://es.wikipedia.org/w/index.php?search=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">Wikipedia</a> · ` +
  `<a href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">Wikipedia (en)</a> · ` +
  `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">YouTube</a> · ` +
  `<a href="https://es.khanacademy.org/search?page_search_query=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">Khan Academy</a> · ` +
  `<a href="https://openstax.org/search?q=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">OpenStax</a> · ` +
  `<a href="https://scholar.google.com/scholar?q=${encodeURIComponent(term)}" target="_blank" rel="noreferrer">Scholar</a>`
const obsidian = (c) =>
  D.vault ? `obsidian://open?path=${encodeURIComponent(D.vault.replace(/\/$/, '') + '/' + c.path)}` : null
const lista = (ks) => (ks?.length ? `<ul>${ks.filter((k) => C[k]).map((k) => `<li>${marca(k)} ${enlace(k)}</li>`).join('')}</ul>` : '<p class="contador">—</p>')

function portada() {
  cuerpo.classList.add('sin-margen')
  const total = Object.keys(C).length
  const leidos = Object.values(C).filter((c) => c.leido).length
  const activas = new Set(D.roadmap.activas || [])
  articulo.innerHTML = `
    <h1>Roadmap</h1>
    <div class="ficha"><dt>conceptos</dt><dd>${total}</dd><dt>leídos</dt><dd>${leidos}</dd>
      <dt>ramas activas</dt><dd>${[...activas].map(esc).join(', ') || '—'}</dd>
      <dt>cuaderno</dt><dd>Obsidian · la web solo presenta</dd></div>
    ${D.roadmap.introHtml || ''}
    ${D.roadmap.niveles
      .map(
        (n) => `<section class="nivel"><h2>${esc(n.nivel)}</h2>${n.html || ''}${n.ramas
          .map(
            (r) => `<table class="rama"><caption>${activas.has(r.rama) ? '▶ ' : ''}${esc(r.rama)}<small>${esc(r.salida || '')}</small></caption>
            ${r.metas
              .filter((k) => C[k])
              .map((k, i) => `<tr><td class="mono">${String(i + 1).padStart(2, '0')}</td><td>${marca(k)}</td><td>${enlace(k)}</td><td>${esc(C[k].resumen ? C[k].resumen.split(/(?<=\.)\s/)[0] : C[k].prob || '')}</td><td class="mono">${C[k].req.length ? C[k].req.length + ' bases' : 'raíz'}</td></tr>`)
              .join('')}</table>`,
          )
          .join('')}</section>`,
      )
      .join('')}`
}

function concepto(k, ancla) {
  const c = C[k]
  cuerpo.classList.remove('sin-margen')
  const p = P[k]
  const [, , est] = estado(k)
  const autor = { ia: 'esqueleto IA', propio: 'propio', importado: 'importado' }[c.aut] || c.aut || '—'
  const red = { borrador: '<span class="aviso">borrador · verificar con las fuentes</span>', 'sin-revisar': 'sin revisar', revisado: '<span class="ok">revisado</span>' }[c.red] || esc(c.red || '')
  const obs = obsidian(c)
  articulo.innerHTML = `
    <div class="migas"><a href="#/">roadmap</a> / ${esc(c.ruta || c.rama || c.area || '')} / ${esc(k)}</div>
    <h1>${esc(c.t)}</h1>
    <dl class="ficha">
      <dt>rama</dt><dd>${esc(c.ruta || '— fuera del roadmap')}</dd>
      <dt>área</dt><dd>${esc(c.area || '—')}</dd>
      <dt>estado</dt><dd>${est}${p?.repaso ? ` · repaso ${esc(p.repaso)}${p.vencido ? ' <span class="aviso">(vencido)</span>' : ''}` : ''}</dd>
      <dt>redacción</dt><dd>${red} · ${esc(autor)}</dd>
      <dt>requiere</dt><dd>${c.req.length ? c.req.map((r) => enlace(r)).join(', ') : 'nada: es una raíz'}</dd>
      <dt>archivo</dt><dd><code>${esc(c.path)}</code></dd>
    </dl>
    ${c.prob ? `<p><strong>Problema.</strong> ${esc(c.prob)}</p>` : ''}
    ${c.html}
    ${c.prueba ? `<h2>Prueba de dominio</h2><p>${esc(c.prueba)}</p>` : ''}
    <h2 id="investigar">Investigar</h2>
    <p>${buscar(c.t)}</p>
    <p>${obs ? `<a class="boton" href="${esc(obs)}">Abrir en Obsidian</a>` : ''}<span class="contador">Para marcar como leído: <code>leido: true</code> en la ficha, o <code>python3 estudio.py listo ${esc(k)}</code>.</span></p>`
  margen.innerHTML = `
    <h3>Grafo local</h3>
    <canvas class="lienzo" aria-label="Grafo de relaciones de ${esc(c.t)}"></canvas>
    <div class="controles"><button data-prof="1" aria-pressed="true">1 salto</button><button data-prof="2" aria-pressed="false">2 saltos</button><a href="#/-/grafo" style="margin-left:auto">global ↗</a></div>
    <p class="leyenda">── requiere · ┄ otras relaciones · clic abre</p>
    <h3>Bases (requiere)</h3>${lista(c.req)}
    <h3>Lo usan</h3>${lista(c.usan)}
    ${c.rec?.length ? `<h3>Recomendado antes</h3>${lista(c.rec)}` : ''}
    ${[...(c.mec || []), ...(c.apl || []), ...(c.con || []), ...(c.par || [])].length ? `<h3>Relacionados</h3>${lista([...new Set([...(c.mec || []), ...(c.apl || []), ...(c.con || []), ...(c.par || [])])])}` : ''}
    ${c.links.length ? `<h3>Enlazados en el texto</h3>${lista(c.links)}` : ''}`
  limpiar(articulo)
  let prof = 1
  const lienzo = margen.querySelector('canvas')
  const dibuja = () => {
    actual?.destruir()
    actual = grafo(lienzo, { ...vecindario(k, prof), centro: k, alAbrir: ir })
  }
  margen.querySelector('.controles').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-prof]')
    if (!b) return
    prof = +b.dataset.prof
    for (const x of margen.querySelectorAll('button[data-prof]')) x.setAttribute('aria-pressed', x === b)
    dibuja()
  })
  dibuja()
  if (ancla) document.getElementById(ancla)?.scrollIntoView()
}

// Las secciones del cuaderno vacías no se muestran: la web presenta lo que ya escribiste.
function limpiar(raiz) {
  const viejo = [...raiz.querySelectorAll('details.callout')].find((d) => /Texto anterior/.test(d.querySelector('summary')?.textContent))
  viejo?.remove()
  for (const h of [...raiz.querySelectorAll('h2')]) {
    const resto = []
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) resto.push(n)
    const texto = resto
      .map((n) => (n.matches('.table-wrap, table') ? [...n.querySelectorAll('td')].map((x) => x.textContent).join('') : n.textContent))
      .join('')
      .trim()
    if (!texto || /^Añade aquí cada fuente/.test(texto)) {
      if (/^Añade aquí/.test(texto)) continue
      h.remove()
      resto.forEach((n) => n.remove())
    }
  }
  const pend = raiz.querySelector('.callout-abstract')
  if (pend && /Pendiente\./.test(pend.textContent)) {
    pend.classList.add('pendiente')
    pend.innerHTML = '<strong>Resumen de las fuentes</strong><p>Todavía no hay resumen. Investiga con las fuentes y los buscadores de abajo, y escríbelo en Obsidian.</p>'
  }
  if (viejo) raiz.querySelector('h2#investigar')?.before(viejo)
}

function relaciones(k) {
  const c = C[k], out = []
  for (const r of c.req) out.push([k, r, 'req'])
  for (const campo of ['rec', 'mec', 'apl', 'con', 'par']) for (const r of c[campo] || []) out.push([k, r, 'rel'])
  return out.filter(([, t]) => C[t])
}
function vecindario(k, prof) {
  const ids = new Set([k])
  let borde = [k]
  for (let i = 0; i < prof; i++) {
    const sig = []
    for (const x of borde) {
      const vecinos = [...relaciones(x).map((e) => e[1]), ...(C[x].usan || [])]
      for (const v of vecinos) if (!ids.has(v)) ids.add(v), sig.push(v)
    }
    borde = sig
  }
  return armar(ids)
}
function armar(ids, todas = false) {
  const grado = {}
  const enlaces = []
  const vistos = new Set()
  for (const k of ids)
    for (const [s, t, tipo] of relaciones(k)) {
      if (!ids.has(t)) continue
      const clave = [s, t].sort().join('|')
      if (vistos.has(clave)) continue
      vistos.add(clave)
      enlaces.push({ source: s, target: t, tipo })
      grado[s] = (grado[s] || 0) + 1
      grado[t] = (grado[t] || 0) + 1
    }
  const nodos = [...ids].map((k) => ({
    id: k,
    label: C[k].t,
    r: 3 + Math.sqrt(grado[k] || 0) * (todas ? 1.3 : 1.8),
    color: colorRama(C[k].ruta),
    marca: C[k].leido ? getComputedStyle(document.documentElement).getPropertyValue('--ok').trim() : null,
    grande: todas && (C[k].usan?.length || 0) >= 6,
  }))
  return { nodos, enlaces }
}

function global() {
  cuerpo.classList.add('sin-margen')
  articulo.innerHTML = `
    <h1>Grafo</h1>
    <div class="controles ancho">
      <button data-z="1.25">+</button><button data-z="0.8">−</button>
      <span class="leyenda" style="margin-left:8px">arrastra nodos · rueda para zoom · arrastra el fondo para moverte · clic abre</span>
    </div>
    <canvas class="grafo-global ancho" aria-label="Grafo de todos los conceptos"></canvas>
    <p class="leyenda ancho">${ramas.map((r, i) => `<span style="color:${colorDe(i)}">●</span> ${esc(r)}`).join(' &nbsp; ')} &nbsp; <span style="color:#888">●</span> fuera del roadmap</p>`
  const g = grafo(articulo.querySelector('canvas'), { ...armar(new Set(Object.keys(C)), true), alAbrir: ir, fuerza: 0.8 })
  actual = g
  articulo.querySelector('.controles').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-z]')
    if (b) g.zoom(+b.dataset.z)
  })
}

function indice() {
  cuerpo.classList.add('sin-margen')
  const grupos = {}
  for (const [k] of D.indice) {
    const l = norm(C[k].t)[0]?.toUpperCase() || '#'
    ;(grupos[l] ??= []).push(k)
  }
  articulo.innerHTML = `<h1>Índice A–Z</h1><div class="indice ancho">${Object.entries(grupos)
    .sort()
    .map(([l, ks]) => `<h3>${esc(l)}</h3>${ks.sort((a, b) => C[a].t.localeCompare(C[b].t)).map((k) => enlace(k)).join('')}`)
    .join('')}</div>
    <details style="margin-top:30px"><summary class="contador">Licencias de terceros</summary><pre>${esc(D.licencias || '')}</pre></details>`
}

/* ---------- Router ---------- */
let actual = null
const ir = (k) => (location.hash = url(k))
function mostrar() {
  actual?.destruir()
  actual = null
  margen.innerHTML = ''
  const { id, ancla } = ruta()
  for (const a of document.querySelectorAll('[data-nav]'))
    a.classList.toggle('activo', a.dataset.nav === ({ '-/grafo': 'grafo', '-/indice': 'indice' }[id] || 'roadmap'))
  if (C[id]) {
    revelar(id)
    concepto(id, ancla)
    document.title = C[id].t + ' · Atlas'
  } else if (id === '-/grafo') {
    global()
    document.title = 'Grafo · Atlas'
  } else if (id === '-/indice') {
    indice()
    document.title = 'Índice · Atlas'
  } else {
    portada()
    document.title = 'Atlas · roadmap'
  }
  pintarArbol()
  arbol.querySelector('a.actual')?.scrollIntoView({ block: 'nearest' })
  if (!ancla) window.scrollTo(0, 0)
}
addEventListener('hashchange', mostrar)
$('#ver-arbol').addEventListener('click', () => {
  const abierto = document.body.classList.toggle('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded', abierto)
})
addEventListener('hashchange', () => document.body.classList.remove('arbol-abierto'))

/* ---------- Búsqueda ---------- */
const q = $('#q'), res = $('#resultados')
let sel = 0
function resultados() {
  const t = norm(q.value.trim())
  if (!t) return (res.hidden = true)
  const hits = D.indice
    .filter(([, n]) => n.includes(t))
    .sort(([a], [b]) => (norm(C[b].t).startsWith(t) - norm(C[a].t).startsWith(t)) || C[a].t.localeCompare(C[b].t))
    .slice(0, 12)
  sel = 0
  res.innerHTML = hits.length
    ? hits.map(([k], i) => `<a href="${url(k)}" data-c="${esc(k)}" aria-selected="${i === 0}">${esc(C[k].t)}<small>${esc(C[k].ruta || C[k].area || '')}</small></a>`).join('')
    : '<a aria-disabled="true">Sin resultados</a>'
  res.hidden = false
}
q.addEventListener('input', resultados)
q.addEventListener('keydown', (ev) => {
  const items = [...res.querySelectorAll('a[data-c]')]
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault()
    sel = (sel + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    items.forEach((a, i) => a.setAttribute('aria-selected', i === sel))
  } else if (ev.key === 'Escape') {
    res.hidden = true
    q.blur()
  }
})
$('#buscar').addEventListener('submit', (ev) => {
  ev.preventDefault()
  const a = res.querySelectorAll('a[data-c]')[sel]
  if (a) ir(a.dataset.c)
  res.hidden = true
  q.value = ''
})
res.addEventListener('click', () => {
  res.hidden = true
  q.value = ''
})
addEventListener('keydown', (ev) => {
  if (ev.key === '/' && document.activeElement !== q) {
    ev.preventDefault()
    q.focus()
  }
})
document.addEventListener('click', (ev) => {
  if (!ev.target.closest('#resultados, #buscar')) res.hidden = true
})

/* ---------- Popovers al pasar sobre un enlace (como Quartz) ---------- */
const pop = $('#popover')
let temporizador
document.addEventListener('mouseover', (ev) => {
  const a = ev.target.closest('a[href^="#/"]')
  if (!a || a.closest('#resultados') || matchMedia('(hover: none)').matches) return
  const k = a.dataset.c || decodeURIComponent(a.getAttribute('href').slice(2)).split('/')[0]
  const c = C[k]
  if (!c || k === ruta().id) return
  clearTimeout(temporizador)
  temporizador = setTimeout(() => {
    pop.innerHTML = `<h4>${esc(c.t)}</h4><p class="contador">${esc(c.ruta || c.area || '')} · ${estado(k)[2]}</p>
      <p>${esc(c.resumen || c.prob || 'Sin resumen todavía: lee las fuentes de la ficha.')}</p>
      ${c.req.length ? `<p class="contador">requiere: ${c.req.filter((r) => C[r]).map((r) => esc(C[r].t)).join(', ')}</p>` : ''}`
    const r = a.getBoundingClientRect()
    pop.hidden = false
    const x = Math.min(innerWidth - 380, Math.max(8, r.left))
    const y = r.bottom + 8 + pop.offsetHeight > innerHeight ? r.top - pop.offsetHeight - 8 : r.bottom + 8
    pop.style.left = x + 'px'
    pop.style.top = y + 'px'
  }, 280)
})
document.addEventListener('mouseout', (ev) => {
  if (ev.target.closest('a[href^="#/"]')) {
    clearTimeout(temporizador)
    pop.hidden = true
  }
})
addEventListener('hashchange', () => (pop.hidden = true))

/* ---------- Tema ---------- */
$('#tema').addEventListener('click', () => {
  const oscuro = document.documentElement.classList.toggle('oscuro')
  try { localStorage.setItem('atlas-tema', oscuro ? 'oscuro' : 'claro') } catch {}
  mostrar()
})

mostrar()
