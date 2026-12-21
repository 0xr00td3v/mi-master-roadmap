// Atlas · biblioteca de investigación. El temario es un árbol; cada tema se estudia en cinco
// pasos (observar, cuestionar, investigar, experimentar, comprender) y tus notas viven en Obsidian.
import { grafo, colorDe } from './grafo.mjs'
import { explorador } from './explorador.mjs'
import { mapa } from './mapa.mjs'

const D = JSON.parse(document.getElementById('datos').textContent)
const T = D.temas
const N = D.notas || {}
const anio = document.getElementById('anio')
if (anio) anio.textContent = new Date().getFullYear()
const $ = (s) => document.querySelector(s)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const NIV = D.niveles || {}
const etiqueta = (k) => {
  const t = T[k]
  if (t.k === 'area') return `<span class="num">${t.a}</span> ${esc(t.t)}`
  if (t.k === 'nivel') return `<span class="niv n${t.n}" title="${esc(NIV[t.n])}">${t.n}</span> ${esc(t.t)}`
  return esc(t.t)
}
const enlace = (k, texto) => `<a href="#/${k}" data-k="${k}">${texto === undefined ? etiqueta(k) : esc(texto)}</a>`
const areaDe = (k) => { for (let x = k; x; x = T[x].p) if (T[x].k === 'area') return x; return null }
const AREA = Object.fromEntries(Object.entries(T).filter(([, t]) => t.k === 'area').map(([k, t]) => [t.a, k]))
const F = D.fuentes || {}
const cita = f => {
  const campos = [f.k, f.l, f.anio, f.parte, f.edicion].filter(Boolean)
  const doi = f.doi ? ` · <a target="_blank" rel="noreferrer" href="https://doi.org/${esc(f.doi)}">DOI</a>` : ''
  return `<span class="cuenta">· ${esc(campos.join(' · '))}${doi}</span>`
}
const fuente = (n) => F[n] ? `<a href="${esc(F[n].u)}" target="_blank" rel="noreferrer">${esc(F[n].titulo || F[n].t)}</a> ${cita(F[n])}` : esc(n)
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
let enCamino = new Set()
const lateral = $('#lateral')
const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches
const lineaDe = (k) => arbol.querySelector(`a[data-k="${CSS.escape(k)}"]`)?.closest('li')
function fila(k) {
  const t = T[k]
  const abierto = abiertos.has(k)
  const hijos = abierto && t.h.length ? `<ul>${t.h.map(fila).join('')}</ul>` : ''
  const clase = [t.d === 1 ? 'rama-raiz' : '', enCamino.has(k) ? 'camino' : ''].filter(Boolean).join(' ')
  return `<li class="${clase}"><div class="fila"><button data-k="${k}" ${t.h.length ? '' : 'disabled'} aria-expanded="${abierto}" aria-label="${abierto ? 'Cerrar' : 'Abrir'} ${esc(t.t)}">▸</button>${enlace(k)}${marca(k)}</div>${hijos}</li>`
}

/* Pinta el árbol sin mover la barra: solo se reconstruye si hay que abrir ramas nuevas,
   y solo se desplaza si el tema actual queda fuera de la vista. */
function pintarArbol(actual) {
  const ruta = camino(actual)
  const nuevas = ruta.slice(0, -1).some((k) => !abiertos.has(k))
  for (const k of ruta.slice(0, -1)) abiertos.add(k)
  enCamino = new Set(ruta)
  const y = lateral.scrollTop
  if (nuevas || !arbol.querySelector('ul')) {
    arbol.innerHTML = `<h3>Temario <button class="colapsar" type="button" title="Cerrar todas las ramas">Colapsar todo</button></h3><ul>${T[D.raiz].h.map(fila).join('')}</ul>`
  } else {
    arbol.querySelectorAll('li.camino').forEach((li) => li.classList.remove('camino'))
    arbol.querySelectorAll('a.actual').forEach((a) => a.classList.remove('actual'))
    for (const k of ruta) lineaDe(k)?.classList.add('camino')
  }
  lateral.scrollTop = y
  const a = arbol.querySelector(`a[data-k="${CSS.escape(actual)}"]`)
  if (!a) return
  a.classList.add('actual')
  const r = a.getBoundingClientRect(), v = lateral.getBoundingClientRect()
  if (lateral.scrollHeight > lateral.clientHeight && (r.top < v.top + 8 || r.bottom > v.bottom - 8)) {
    a.scrollIntoView({ block: 'center', behavior: suave ? 'smooth' : 'auto' })
  }
}

/* Abrir y cerrar una rama sin repintar el resto: la altura se anima y nada salta. */
const duracion = (h) => Math.min(380, 200 + h / 4)
function abrir(li, k) {
  li.querySelector(':scope > ul')?.remove()
  li.insertAdjacentHTML('beforeend', `<ul>${T[k].h.map(fila).join('')}</ul>`)
  const ul = li.lastElementChild
  if (!suave) return
  const h = ul.scrollHeight
  ul.style.overflow = 'hidden'
  ul.animate([{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }],
    { duration: duracion(h), easing: 'cubic-bezier(.25,.8,.25,1)' }).onfinish = () => { ul.style.overflow = '' }
}
function cerrar(li, k) {
  const ul = li.querySelector(':scope > ul')
  if (!ul) return
  if (!suave) return ul.remove()
  const h = ul.offsetHeight
  ul.style.overflow = 'hidden'
  ul.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }],
    { duration: duracion(h) * 0.8, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => { if (!abiertos.has(k)) ul.remove() }
}
function colapsarTodo() {
  for (const b of arbol.querySelectorAll(':scope > ul > li > .fila > button[aria-expanded="true"]')) {
    const k = b.dataset.k
    abiertos.delete(k)
    b.setAttribute('aria-expanded', false)
    b.setAttribute('aria-label', `Abrir ${T[k].t}`)
    cerrar(b.closest('li'), k)
  }
  abiertos.clear()
  lateral.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' })
}
arbol.addEventListener('click', (ev) => {
  if (ev.target.closest('.colapsar')) return colapsarTodo()
  const b = ev.target.closest('button[data-k]')
  if (!b) return
  const k = b.dataset.k, li = b.closest('li')
  const abrirla = !abiertos.has(k)
  abrirla ? abiertos.add(k) : abiertos.delete(k)
  b.setAttribute('aria-expanded', abrirla)
  b.setAttribute('aria-label', `${abrirla ? 'Cerrar' : 'Abrir'} ${T[k].t}`)
  abrirla ? abrir(li, k) : cerrar(li, k)
})

/* Barra de desplazamiento discreta: solo aparece mientras te desplazas y se desvanece enseguida. */
function barraDiscreta(el) {
  const barra = document.createElement('div')
  barra.className = 'barra-discreta'
  document.body.append(barra)
  let oculta = 0, arrastre = null
  const medir = () => {
    const { scrollTop, scrollHeight, clientHeight } = el
    if (scrollHeight <= clientHeight + 1) return false
    const r = el.getBoundingClientRect()
    const alto = Math.max(32, r.height * clientHeight / scrollHeight)
    const y = r.top + (scrollTop / (scrollHeight - clientHeight)) * (r.height - alto)
    barra.style.cssText = `top:${y}px;left:${r.right - 8}px;height:${alto}px`
    return true
  }
  const mostrar = () => {
    if (!medir()) return
    barra.classList.add('visible')
    clearTimeout(oculta)
    if (!arrastre) oculta = setTimeout(() => barra.classList.remove('visible'), 650)
  }
  el.addEventListener('scroll', mostrar, { passive: true })
  barra.addEventListener('pointerdown', (ev) => {
    arrastre = { y: ev.clientY, top: el.scrollTop }
    barra.setPointerCapture(ev.pointerId)
    barra.classList.add('visible', 'activa')
    ev.preventDefault()
  })
  barra.addEventListener('pointermove', (ev) => {
    if (!arrastre) return
    const r = el.getBoundingClientRect()
    const escala = (el.scrollHeight - el.clientHeight) / (r.height - barra.offsetHeight)
    el.scrollTop = arrastre.top + (ev.clientY - arrastre.y) * escala
  })
  const soltar = () => { arrastre = null; barra.classList.remove('activa'); mostrar() }
  barra.addEventListener('pointerup', soltar)
  barra.addEventListener('pointercancel', soltar)
}
barraDiscreta(lateral)
barraDiscreta(relaciones)

/* ---------- Página de un tema ---------- */
const toc = (k, nivel = 2, hijos = T[k].h) =>
  hijos.length
    ? `<ul class="toc">${hijos.map((h) => `<li>${enlace(h)}${marca(h)}${T[h].h.length ? ` <span class="cuenta">· ${total(h)}</span>` : ''}${nivel > 1 ? toc(h, nivel - 1) : ''}</li>`).join('')}</ul>`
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
const plantilla = (k) => `---\ntema: ${k}\nestado: investigando\n---\n# ${T[k].t}\n\nTema: [[${T[k].o || T[k].t}]]\n\n## Observar\n\n## Cuestionar\n\n## Investigar\n\n## Experimentar\n\n## Comprender\n`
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
  const ak = areaDe(k)
  const materiales = ak ? T[ak].m?.materiales || [] : []
  pagina.innerHTML = `
    <h1>${t.k === 'area' ? `<span class="num">${t.a}</span> ` : ''}${esc(t.t)}</h1>
    <p class="en">${t.k === 'nivel' ? `<span class="niv n${t.n}">${t.n}</span> Nivel ${esc(NIV[t.n])} de «${esc(T[t.p].t)}» · ` : ''}${esc(t.en)}${N[k] ? ` · <span class="estado">${N[k].estado === 'comprendido' ? '✓ comprendido' : '• con notas'}</span>` : ''}</p>
    ${contenido(k)}
    ${PASOS.map((p, i) => `<h2 id="${norm(p)}"><span class="paso">${i + 1}</span>${p}</h2>
      ${p === 'Investigar' && t.lecturas ? '<ul>'+t.lecturas.map(i=>'<li>'+fuente(i)+'</li>').join('')+'</ul>' : ''}
      ${p === 'Investigar' ? fuentesDelTema(t) + paginasPDF(t) : ''}
      ${p === 'Investigar' && materiales.length ? `<p class="sub">Materiales del área</p><ul class="materiales">${materiales.map((n) => `<li>${fuente(n)}</li>`).join('')}</ul><p class="sub">Buscar este tema</p>` : ''}
      ${p === 'Investigar' ? `<ul class="fuentes">${fuentes(t).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noreferrer">${n}</a></li>`).join('')}</ul>` : ''}
      ${notas[p] ? `<div class="nota">${esc(notas[p])}</div>` : ``}`).join('')}
    <p>${obs ? `<a class="boton" href="${esc(obs)}">${N[k] ? 'Abrir mi nota en Obsidian' : 'Crear mi nota en Obsidian'}</a>` : `<span class="vacio">Tus notas van en <code>notas/${k}.md</code>. Abre la biblioteca con <code>python3 atlas.py web</code> para crearlas desde aquí.</span>`}</p>`
  relacionesDe(k)
}

// Fuentes resueltas para este tema: artículos exactos de Wikipedia, Wikidata y artículos científicos
function paginasPDF(t) {
  if (!t.pdf) return ''
  const filas = t.pdf.map(([id, pp]) => {
    const f = F[id]
    const base = esc((f.pdf || f.u).split('#')[0])
    const links = pp.map(n => `<a href="${base}#page=${n}" target="_blank" rel="noreferrer" aria-label="${esc(f.t)}, página ${n}">${n}</a>`)
    return `<li>${esc(f.t)} · pág. ${links.join(' · ')}</li>`
  })
  return `<details><summary>Coincidencias de texto en PDF (${filas.length})</summary>
    <p class="sub">Busca «${esc(t.en)}» en la página indicada. Verifica el contexto antes de citar.</p>
    <ul>${filas.join('')}</ul></details>`
}

function fuentesDelTema(t) {
  const f = t.f
  if (!f) return ''
  const wiki = (lang, nombre) => `<a href="https://${lang}.wikipedia.org/wiki/${encodeURIComponent(f.w[lang].replace(/ /g, '_'))}" target="_blank" rel="noreferrer">${nombre}: ${esc(f.w[lang])}</a>`
  const items = []
  if (f.w?.es) items.push(wiki('es', 'Wikipedia en español'))
  if (f.w?.en) items.push(wiki('en', 'Wikipedia en inglés'))
  if (f.q) items.push(`<a href="https://www.wikidata.org/wiki/${esc(f.q)}" target="_blank" rel="noreferrer">Wikidata ${esc(f.q)}</a>`)
  const papers = (f.p || []).map(([titulo, anio, url, rev]) =>
    `<li><a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(titulo)}</a> <span class="cuenta">${anio ? `· ${anio}` : ''}${rev ? ' · revisión' : ''}</span></li>`)
  return `${items.length ? `<p class="sub">Artículos de este tema</p><ul class="materiales">${items.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${papers.length ? `<p class="sub">Lecturas científicas</p><ul class="materiales">${papers.join('')}</ul>` : ''}`
}

function contenido(k) {
  const t = T[k]
  if (t.k === 'area') {
    const m = t.m || {}
    const filas = t.h.map((s) => {
      const lv = Object.fromEntries(T[s].h.filter((x) => T[x].k === 'nivel').map((x) => [T[x].n, x]))
      const extra = T[s].h.filter((x) => T[x].k !== 'nivel').length
      return `<tr><th>${enlace(s)}${extra ? ` <span class="cuenta">· ${extra}</span>` : ''}</th>${[1, 2, 3, 4, 5].map((n) => `<td>${lv[n] ? enlace(lv[n], T[lv[n]].t) : ''}</td>`).join('')}</tr>`
    }).join('')
    return `<div class="ficha">
      <p><strong>Base recomendada</strong> · ${m.base?.length ? m.base.map((b) => enlace(AREA[b])).join(' · ') : 'Entrada libre'}${m.nota ? `<br>${esc(m.nota)}` : ''}</p>
</div>
      <h2>Subtemas por nivel</h2>
      <div class="tabla"><table class="niveles"><thead><tr><th>Subtema</th>${[1, 2, 3, 4, 5].map((n) => `<th><span class="niv n${n}">${n}</span> ${esc(NIV[n])}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table></div>
      <p class="leyenda">El número tras un subtema indica cuántos conceptos tiene desglosados.</p>
      <h2>Desglose completo</h2>${toc(k, 3)}`
  }
  if (t.k === 'subtema') {
    const niveles = t.h.filter((x) => T[x].k === 'nivel'), resto = t.h.filter((x) => T[x].k !== 'nivel')
    return `<h2>Itinerario</h2><ol class="itinerario">${niveles.map((x) => `<li>${enlace(x)}${marca(x)}${T[x].h.length ? ` <span class="cuenta">· ${total(x)}</span>` : ''}${toc(x, 1)}</li>`).join('')}</ol>
      ${resto.length ? `<h2>Desglose de conceptos</h2>${toc(k, 3, resto)}` : ''}`
  }
  return t.h.length ? `<h2>Contenido</h2>${toc(k)}` : ''
}

function portada() {
  const grupos = T[D.raiz].h
  const cuenta = (tipo) => Object.values(T).filter((t) => t.k === tipo).length
  const conNotas = Object.keys(N).length
  pagina.innerHTML = `
    <h1>Ciencias de la computación</h1>
    <p class="en">Computer science · ${cuenta('area')} áreas · ${cuenta('subtema')} subtemas · ${cuenta('nivel')} entradas por nivel · ${cuenta('concepto')} conceptos${conNotas ? ` · ${conNotas} con tus notas` : ''}</p>
    <div class="metodo"><strong>Cómo se estudia aquí.</strong> Elige un tema del árbol y recórrelo en cinco pasos, escribiendo en tu nota de Obsidian:
      <ol>${PASOS.map((p) => `<li><strong>${p}.</strong> ${GUIA[p]}</li>`).join('')}</ol>
      Cada subtema sube por cinco niveles: ${[1, 2, 3, 4, 5].map((n) => `<span class="niv n${n}">${n}</span> ${esc(NIV[n])}`).join(' · ')}. Lee <a href="#/-/itinerario">el itinerario</a> para ver qué evidencia pide cada nivel, los proyectos y las rutas.</div>
    ${grupos.map((g) => `<h2>${esc(T[g].t)} <span class="cuenta">· ${total(g)} temas</span></h2>
      <ul class="ramas-portada">${T[g].h.map((a) => `<li>${enlace(a)} <span class="cuenta">· ${total(a)}</span><br><small class="en">${esc(T[a].en)}</small></li>`).join('')}</ul>`).join('')}
    <p><a href="#/-/mapa">Mapa completo de los temas</a> · <a href="#/-/itinerario">Itinerario, proyectos y rutas</a> · <a href="#/-/fuentes">Las ${Object.keys(F).length} fuentes</a></p>`
  relacionesDe(D.raiz)
}

let vistaMapa = null
function paginaMapa() {
  pagina.innerHTML = `<div class="mapa-barra">
      <strong>Mapa completo</strong>
      <span class="cuenta">${Object.keys(T).length - 1} temas · rueda o doble clic para acercar · arrastra para moverte · clic para abrir</span>
      <form id="mapa-buscar"><input type="search" placeholder="Resaltar en el mapa…" aria-label="Resaltar en el mapa" autocomplete="off"></form>
      <span class="mapa-botones"><button data-z="1.6" title="Acercar">+</button><button data-z="0.625" title="Alejar">−</button><button data-z="0" title="Ver todo">Ver todo</button></span>
    </div>
    <div class="mapa-lienzo"><canvas aria-label="Mapa de todos los temas"></canvas><div class="mapa-ficha" hidden></div></div>
    <p class="mapa-leyenda">${T[D.raiz].h.map((g, i) => `<span><i style="background:${colorDe(i)}"></i>${esc(T[g].t)}</span>`).join('')}</p>`
  const ficha = pagina.querySelector('.mapa-ficha')
  vistaMapa?.destruir()
  vistaMapa = mapa(pagina.querySelector('canvas'), {
    T, raiz: D.raiz, notas: N, colorDe,
    alAbrir: (k) => (location.hash = '#/' + k),
    alPasar: (k, x, y) => {
      if (!k) return (ficha.hidden = true)
      const ruta = camino(k).slice(1).map((x) => T[x].t)
      ficha.innerHTML = `<strong>${etiqueta(k)}</strong><br><small>${esc(ruta.slice(0, -1).join(' › '))}</small>${T[k].h.length ? `<br><small>${total(k)} temas dentro</small>` : ''}`
      ficha.hidden = false
      ficha.style.left = Math.min(x + 16, ficha.parentElement.clientWidth - ficha.offsetWidth - 8) + 'px'
      ficha.style.top = y + 16 + 'px'
    },
  })
  pagina.querySelector('.mapa-botones').addEventListener('click', (ev) => {
    const z = ev.target.closest('button')?.dataset.z
    if (z === undefined) return
    Number(z) ? vistaMapa.zoom(Number(z)) : vistaMapa.ajustar()
  })
  const campo = pagina.querySelector('#mapa-buscar input')
  pagina.querySelector('#mapa-buscar').addEventListener('submit', (ev) => ev.preventDefault())
  campo.addEventListener('input', () => {
    const q = norm(campo.value.trim())
    if (q.length < 2) return vistaMapa.resaltar([])
    const hits = indice.filter(([, txt]) => txt.includes(q)).map(([k]) => k)
    vistaMapa.resaltar(hits)
  })
  campo.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter') return
    const q = norm(campo.value.trim())
    const peso = (k) => { const t = norm(T[k].t); return (t === q ? 0 : t.startsWith(q) ? 1 : 2) * 100 + T[k].d }
    const k = indice.filter(([, txt]) => txt.includes(q)).map(([k]) => k).sort((a, b) => peso(a) - peso(b))[0]
    if (k) vistaMapa.centrar(k)
  })
  relaciones.innerHTML = ''
}

function paginaFija(nombre) {
  document.body.classList.toggle('modo-mapa', nombre === 'mapa' || nombre === 'red')
  if (nombre === 'red') {
    vistaMapa = explorador(pagina, D, AREA, esc, norm, enlace)
    return
  }
  if (nombre === 'mapa') return paginaMapa()
  if (nombre === 'fuentes') {
    pagina.innerHTML = `<h1>Fuentes</h1>
      <p class="en">Planes de estudio, cursos abiertos, libros, enciclopedias y artículos. ⭐ marca los recursos de acceso abierto destacados.</p>
      <ol class="biblio">${Object.entries(F).map(([n, f]) => `<li value="${n}">${f.s ? '⭐ ' : ''}${fuente(n)}${f.autores ? `<br><small>${esc(f.autores.join(' · '))}</small>` : ''}${usos[n] ? `<br><small>${usos[n].map((a) => enlace(a)).join(' · ')}</small>` : ''}</li>`).join('')}</ol>`
  } else {
    const p = D.paginas?.[nombre]
    pagina.innerHTML = `<h1>${esc(p?.t || nombre)}</h1><div class="md">${p?.html || ''}</div>`
  }
  relaciones.innerHTML = `<h4>Páginas</h4><ul><li><a href="#/">Portada</a></li>${Object.keys(D.paginas || {}).map((x) => `<li><a href="#/-/${x}">${esc(D.paginas[x].t)}</a></li>`).join('')}<li><a href="#/-/fuentes">Fuentes</a></li></ul>`
}
const usos = {}
for (const [k, t] of Object.entries(T)) {
  for (const n of new Set([...(t.m?.materiales || []), ...(t.lecturas || [])])) (usos[n] ||= []).push(k)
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
    label: T[x].k === 'area' ? `${T[x].a} · ${T[x].t}` : T[x].k === 'nivel' ? `${T[x].n} · ${T[x].t}` : T[x].t,
    r: x === k ? 8 : x === t.p ? 6 : 3 + Math.min(5, Math.sqrt(T[x].h.length) * 1.5),
    color: x === k ? '#004b6b' : x === t.p ? '#6d4100' : T[x].h.length ? '#5b8299' : '#9aa5ab',
    marca: N[x] ? '#2b7a3d' : null,
    grande: x === t.p,
  }))
  const enlaces = [...ids].filter((x) => T[x].p && ids.has(T[x].p)).map((x) => ({ source: T[x].p, target: x, tipo: 'rel' }))
  relaciones.innerHTML = `<a href="#/-/red?tema=${k}">Explorar relaciones</a><h4>Mapa local</h4><canvas class="lienzo" aria-label="Mapa de ${esc(t.t)}"></canvas>
    <p class="leyenda">Arrastra, acerca con la rueda, clic para abrir.</p>
    ${t.p ? `<h4>Está dentro de</h4><ul><li>${enlace(t.p)}</li></ul>` : ''}
    ${t.p && T[t.p].h.length > 1 ? `<h4>Temas hermanos</h4><ul>${T[t.p].h.filter((x) => x !== k).map((x) => `<li>${enlace(x)}${marca(x)}</li>`).join('')}</ul>` : ''}`
  g = grafo(relaciones.querySelector('canvas'), { nodos, enlaces, centro: k, alAbrir: (x) => (location.hash = '#/' + x) })
}

/* ---------- Búsqueda ---------- */
const q = $('#q'), res = $('#resultados')
const indice = Object.entries(T).map(([k, t]) => {
  const titulo = norm(t.t)
  const contexto = t.contexto ? norm(t.contexto + ' ' + T[AREA[t.a]].t) : ''
  return [k, titulo + ' ' + norm(t.en) + (t.k === 'area' ? ' ' + t.a : ''), titulo, contexto]
})
q.addEventListener('input', () => {
  const v = norm(q.value.trim())
  if (!v) return (res.hidden = true)
  const puntuacion = ([, texto, titulo, contexto]) => {
    if (titulo === v) return 4
    if (contexto && v.startsWith(titulo + ' ') && contexto.includes(v.slice(titulo.length + 1))) return 3
    if (titulo.startsWith(v)) return 2
    return texto.includes(v) ? 1 : 0
  }
  const hits = indice.filter(puntuacion)
    .sort((a,b) => puntuacion(b) - puntuacion(a)).slice(0,30)
  res.innerHTML = hits.length
    ? hits.map(([k], i) => `<a href="#/${k}" aria-selected="${i === 0}">${etiqueta(k)}<small>${esc(camino(k).slice(1, -1).map((x) => T[x].t).join(' / ') || 'rama')}</small></a>`).join('')
    : '<p class="vacio" style="padding:4px 8px">Sin resultados</p>'
  res.hidden = false
})
$('#buscar').addEventListener('submit', (ev) => {
  ev.preventDefault()
  const a = res.querySelector('a')
  if (a && !res.hidden) a.click()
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
  const fija = location.hash.match(/^#\/-\/(.+)$/)
  if (fija) {
    $('#ver-red').href = "#/-/red"
    g?.destruir(); g = null
    vistaMapa?.destruir(); vistaMapa = null
    paginaFija(fija[1].split('?')[0])
    document.body.classList.remove('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','false')
    pagina.focus({ preventScroll: true })
    document.title = 'Biblioteca de investigación de Ciencias de la Computación'
    pintarArbol(D.raiz)
    window.scrollTo(0, 0)
    return
  }
  document.body.classList.remove('modo-mapa')
  vistaMapa?.destruir(); vistaMapa = null
  const k = actualId()
  $('#ver-red').href = k === D.raiz ? "#/-/red" : "#/-/red?tema=" + k
  k === D.raiz ? portada() : tema(k)
  document.title = k === D.raiz ? 'Biblioteca de investigación de Ciencias de la Computación' : T[k].t + ' · Biblioteca de investigación'
  pintarArbol(k)
  window.scrollTo(0, 0)
  pagina.focus({ preventScroll: true })
  document.body.classList.remove('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded','false')
}
addEventListener('hashchange', mostrar)
$('#ver-arbol').addEventListener('click', () => {
  const v = document.body.classList.toggle('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded', v)
})
const temaVisual = $('#tema')
const sistema = matchMedia('(prefers-color-scheme: dark)')
function aplicarTema() {
  document.documentElement.dataset.tema = temaVisual.value === 'auto'
    ? (sistema.matches ? 'noche' : 'claro') : temaVisual.value
}
try {
  const previo = localStorage.getItem('atlas.tema') || JSON.parse(localStorage.getItem('atlas.estudio.v1') || '{}')?.tema
  if (['auto','claro','noche','oled'].includes(previo)) temaVisual.value = previo
} catch {}
temaVisual.onchange = () => {
  try { localStorage.setItem('atlas.tema', temaVisual.value) } catch {}
  aplicarTema()
  mostrar()
}
sistema.addEventListener('change', () => {
  if (temaVisual.value === 'auto') { aplicarTema(); mostrar() }
})
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    document.body.classList.add('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','true')
    q.focus()
    q.select()
  }
  if (e.key === 'Escape') {
    res.hidden = true
    document.body.classList.remove('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','false')
  }
})
aplicarTema()
mostrar()
