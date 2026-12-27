// Atlas · el contenido personal se escribe en Obsidian.
import { configurarTemario } from './temario.mjs'
import { documentos } from './documentos.mjs'
import { iconoRama, iconoSubrama, colorRama, lupa } from './ramas.mjs'
import { grafo } from './grafo.mjs'
import { explorador } from './explorador.mjs'
import { crearBusqueda } from './busqueda.mjs'
import { mapa } from './mapa.mjs'
import { proyectar, ejeDe } from './jerarquia.mjs'
import { aprendizaje, servicioProgreso, controlTema } from './aprendizaje.mjs'
import { crearHistorial, historialDe, botonesHistorial, controlesHistorial } from './historial-nodos.mjs'
import { montarEspacios } from './espacios.mjs'
import { rutaExterna, clasificar, mostrarVisor } from './visor.mjs'

const D = JSON.parse(document.getElementById('datos').textContent)
const progreso=servicioProgreso(!!document.body.dataset.local)
const T = D.temas
const anteriores = D.anteriores || {}
const etiquetas = {...T,...anteriores}
const N = Object.assign(Object.create(null), D.notas)
const anio = document.getElementById('anio')
if (anio) anio.textContent = new Date().getFullYear()
const $ = (s) => document.querySelector(s)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const NIV = D.niveles || {}
const etiqueta = (k, texto=etiquetas[k].t) => {
  const t = etiquetas[k]
  if (t.k === 'area') return `<span class="num">${t.a}</span> ${esc(texto)}`
  if (t.k === 'nivel') return `<span class="niv n${t.n}" title="${esc(NIV[t.n])}">${t.n}</span> ${esc(texto)}`
  return esc(texto)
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
const fuente = (n) => F[n] ? `<a href="${esc(F[n].u)}"${F[n].k==='PDF'?' data-tipo="application/pdf"':''} target="_blank" rel="noreferrer">${esc(F[n].titulo || F[n].t)}</a> ${cita(F[n])}` : esc(n)
const arbol = $('#arbol'), pagina = $('#pagina'), relaciones = $('#relaciones')

const camino = (k) => {
  const out = []
  for (let x = k; x; x = T[x].p) out.unshift(x)
  return out
}
const total = (k) => T[k].h.reduce((n, h) => n + 1 + total(h), 0)
const marca = (k) => (N[k] ? (N[k].estado === 'comprendido' ? ' <span class="marca" title="Comprendido">✓</span>' : ' <span class="marca" title="Con notas">•</span>') : '')

/* ---------- Árbol lateral ---------- */
const abiertos = new Set(['atlas-fundamentos','atlas-disciplinas'].filter(k => T[k]))
let enCamino = new Set()
const lateral = $('#lateral')
const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches
const lineaDe = (k) => arbol.querySelector(`a[data-k="${CSS.escape(k)}"]`)?.closest('li')
function fila(k) {
  const t = T[k]
  const abierto = abiertos.has(k)
  const rotulo = enlace(k)
  const hijos = abierto && t.h.length ? `<ul>${t.h.map(fila).join('')}</ul>` : ''
  const clase = [t.d === 1 ? 'rama-raiz' : '', enCamino.has(k) ? 'camino' : ''].filter(Boolean).join(' ')
  const control = t.h.length ? `<button data-k="${k}" aria-expanded="${abierto}" aria-label="${abierto ? 'Cerrar' : 'Abrir'} ${esc(t.t)}">${t.k==='grupo'?iconoRama(k):iconoSubrama(t.k)}</button>`
    : `<span class="hoja">${iconoSubrama(t.k)}</span>`
  return `<li class="${clase}"><div class="fila">${control}${rotulo}${marca(k)}</div>${hijos}</li>`
}

/* Pinta el árbol sin mover la barra: solo se reconstruye si hay que abrir ramas nuevas,
   y solo se desplaza si el tema actual queda fuera de la vista. */
function pintarArbol(actual) {
  arbol.querySelector('[aria-current]')?.removeAttribute('aria-current')
  const ruta = camino(actual)
  const nuevas = ruta.slice(0, -1).some((k) => !abiertos.has(k))
  for (const k of ruta.slice(0, -1)) abiertos.add(k)
  enCamino = new Set(ruta)
  const y = lateral.scrollTop
  if (nuevas || !arbol.querySelector('ul')) {
    arbol.innerHTML = `<ul>${T[D.raiz].h.map(fila).join('')}</ul>`
  } else {
    arbol.querySelectorAll('li.camino').forEach((li) => li.classList.remove('camino'))
    arbol.querySelectorAll('a.actual').forEach((a) => a.classList.remove('actual'))
    for (const k of ruta) lineaDe(k)?.classList.add('camino')
  }
  lateral.scrollTop = y
  const a = arbol.querySelector(`a[data-k="${CSS.escape(actual)}"]`)
  if (!a) return
  a.classList.add('actual')
  a.setAttribute('aria-current','page')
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
  ul.inert = true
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
$('.colapsar').onclick=colapsarTodo
configurarTemario(arbol)
arbol.addEventListener('click', (ev) => {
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
function barraDiscreta(el,contenido=null) {
  const zona=contenido||el
  const altura=()=>contenido?el.clientHeight:el.getBoundingClientRect().height
  const barra = document.createElement('div')
  barra.className = 'barra-discreta'
  document.body.append(barra)
  let oculta = 0, arrastre = null
  const medir = () => {
    const { scrollTop, scrollHeight, clientHeight } = el
    if (scrollHeight <= clientHeight + 1) return false
    const r = zona.getBoundingClientRect()
    const alto = Math.max(32, altura() * clientHeight / scrollHeight)
    const y = (contenido?0:r.top) + (scrollTop / (scrollHeight - clientHeight)) * (altura() - alto)
    barra.style.cssText = `top:${y}px;left:${r.right - 8}px;height:${alto}px`
    return true
  }
  const mostrar = () => {
    if (!medir()) return
    barra.classList.add('visible')
    clearTimeout(oculta)
    if (!arrastre) oculta = setTimeout(() => barra.classList.remove('visible'), 650)
  }
  if(contenido){
    barra.classList.add('barra-contenido')
    const actualizar=()=>{
      const activa=arrastre || zona.matches(':hover') || barra.matches(':hover')
      barra.classList.toggle('visible',Boolean(activa && medir()))
    }
    for(const nodo of [zona,barra]){
      nodo.addEventListener('pointerenter',actualizar)
      nodo.addEventListener('pointerleave',()=>requestAnimationFrame(actualizar))
    }
    window.addEventListener('scroll',actualizar,{passive:true})
    window.addEventListener('resize',actualizar)
    new ResizeObserver(actualizar).observe(zona)
    barra.addEventListener('lostpointercapture',actualizar)
  }else el.addEventListener('scroll', mostrar, { passive: true })
  barra.addEventListener('pointerdown', (ev) => {
    arrastre = { y: ev.clientY, top: el.scrollTop }
    barra.setPointerCapture(ev.pointerId)
    barra.classList.add('visible', 'activa')
    ev.preventDefault()
  })
  barra.addEventListener('pointermove', (ev) => {
    if (!arrastre) return
    const escala = (el.scrollHeight - el.clientHeight) / (altura() - barra.offsetHeight)
    el.scrollTop = arrastre.top + (ev.clientY - arrastre.y) * escala
  })
  const soltar = () => { arrastre = null; barra.classList.remove('activa'); if(!contenido) mostrar() }
  barra.addEventListener('pointerup', soltar)
  barra.addEventListener('pointercancel', soltar)
}
barraDiscreta(relaciones)
barraDiscreta(document.scrollingElement,$('#pagina'))

/* ---------- Página de un tema ---------- */
const toc = (k, nivel = 2, hijos = T[k].h) =>
  hijos.length
    ? `<ul class="toc">${hijos.map((h) => `<li>${enlace(h)}${marca(h)}${T[h].h.length ? ` <span class="cuenta">· ${total(h)}</span>` : ''}${nivel > 1 ? toc(h, nivel - 1) : ''}</li>`).join('')}</ul>`
    : ''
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
const plantilla = (k) => `---\ntema: ${k}\nestado: investigando\n---\n# ${etiquetas[k].t}\n\n`
function tema(k) {
  const t = T[k]
  const ak = areaDe(k)
  const materiales = ak ? T[ak].m?.materiales || [] : []
  const refs = `
    ${t.fuentes_clasificacion?.length ? '<h3>Fuentes de clasificación y estudio</h3><ul class="materiales">'+t.fuentes_clasificacion.map(i=>'<li>'+fuente(i)+'</li>').join('')+'</ul>' : ''}
    ${t.lecturas ? '<ul class="materiales">'+t.lecturas.map(i=>'<li>'+fuente(i)+'</li>').join('')+'</ul>' : ''}
    ${fuentesDelTema(t)}${paginasPDF(t)}`
  pagina.innerHTML = `
    <header class="tema-cabecera"><h1>${t.k === 'area' ? `<span class="num">${t.a}</span> ` : ''}${esc(t.t)}</h1>
    <p class="en">${t.k === 'nivel' ? `<span class="niv n${t.n}">${t.n}</span> Nivel ${esc(NIV[t.n])} de «${esc(T[t.p].t)}» · ` : ''}${esc(t.en)}${local ? '<span class="estado" id="estado-apunte">' : ''}${N[k] ? ` · ${N[k].estado === 'comprendido' ? '✓ comprendido' : '• con notas'}` : ''}${local ? '</span>' : ''}</p></header>
    ${local ? '<section id="lector" class="lector-tema"></section>' : ''}
    <section id="tema-aprendizaje" class="tema-aprendizaje"></section>
    ${contenido(k)}
    ${refs.trim() ? '<details class="tema-seccion"><summary>Referencias del tema</summary>'+refs+'</details>' : ''}
    ${materiales.length ? `<details class="tema-seccion"><summary>Materiales del área</summary><ul class="materiales">${materiales.map(n=>'<li>'+fuente(n)+'</li>').join('')}</ul></details>` : ''}
    ${t.k !== 'grupo' ? `<details class="tema-seccion"><summary>Buscar este tema</summary>
    <ul class="fuentes">${fuentes(t).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noreferrer">${n}</a></li>`).join('')}</ul></details>` : ''}
    ${!local ? '<p><span class="vacio">Abre la biblioteca con <code>python3 atlas.py web</code> para consultar tus apuntes personales en Obsidian.</span></p>' : ''}`
  controlTema($('#tema-aprendizaje'),k,D,progreso,esc)
  relacionesDe(k)
  local?.ver($('#lector'), k, plantilla)
}

// Fuentes resueltas para este tema: artículos exactos de Wikipedia, Wikidata y artículos científicos
function paginasPDF(t) {
  if (!t.pdf) return ''
  const filas = t.pdf.map(([id, pp]) => {
    const f = F[id]
    const base = esc((f.pdf || f.u).split('#')[0])
    const links = pp.map(n => `<a href="${base}#page=${n}" data-tipo="application/pdf" target="_blank" rel="noreferrer" aria-label="${esc(f.t)}, página ${n}">${n}</a>`)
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
  if (t.k === 'grupo') {
    return t.h.length ? '<h2>Temario</h2>'+listaRamas(t.h) : ''
  }
  if (t.k === 'area') {
    const filas = t.h.map((s) => {
      const lv = Object.fromEntries(T[s].h.filter((x) => T[x].k === 'nivel').map((x) => [T[x].n, x]))
      const extra = T[s].h.filter((x) => T[x].k !== 'nivel').length
      return `<tr><th scope="row">${enlace(s)}${extra ? ` <span class="cuenta">· ${extra}</span>` : ''}</th>${[1, 2, 3, 4, 5].map((n) => `<td>${lv[n] ? enlace(lv[n], T[lv[n]].t) : ''}</td>`).join('')}</tr>`
    }).join('')
    return `<h2 id="subtemas-por-nivel">Subtemas por nivel</h2>
      <div class="tabla" role="region" aria-labelledby="subtemas-por-nivel" tabindex="0"><table class="niveles"><thead><tr><th scope="col">Subtema</th>${[1, 2, 3, 4, 5].map((n) => `<th scope="col"><span class="niv n${n}">${n}</span> ${esc(NIV[n])}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table></div>
      <p class="leyenda">El número tras un subtema indica cuántos conceptos tiene desglosados.</p>
      <h2>Desglose completo</h2>${toc(k, 3)}`
  }
  if (t.k === 'subtema') {
    const niveles = t.h.filter((x) => T[x].k === 'nivel'), resto = t.h.filter((x) => T[x].k !== 'nivel')
    return `<details class="tema-seccion tema-itinerario"><summary>Itinerario</summary><ol class="itinerario">${niveles.map((x) => `<li>${enlace(x)}${marca(x)}${T[x].h.length ? ` <span class="cuenta">· ${total(x)}</span>` : ''}${toc(x, 1)}</li>`).join('')}</ol>
      ${resto.length ? `<h3>Desglose de conceptos</h3>${toc(k, 3, resto)}` : ''}</details>`
  }
  return t.h.length ? `<h2>Contenido</h2>${toc(k)}` : ''
}

const listaRamas = ids => `<ul class="ramas-portada">${ids.map(k=>`<li>${enlace(k)}${T[k].k === 'area' ? ` <span class="cuenta">· ${total(k)} temas</span>` : ''}<small class="en">${esc(T[k].en)}</small></li>`).join('')}</ul>`

function portada() {
  const raiz = T[D.raiz], grupos = raiz.h
  pagina.innerHTML = `
    <header class="inicio-atlas"><h1>Computación</h1>
      <p class="en">Computing · Atlas del conocimiento computacional</p>
      <p class="datos-atlas">${Object.keys(AREA).length} áreas · ${Object.values(T).filter(t=>t.k==='subtema').length} subtemas · ${Object.keys(F).length} fuentes</p>
      <blockquote class="lema-inicio">La inteligencia artificial avanza y seguirá avanzando. Podrá calcular más rápido, recordar más y responder antes que nosotros. Pero fue la inteligencia humana la que se preguntó si una máquina podía pensar, y después se atrevió a construirla. Lo nuestro no es tener todas las respuestas, sino dudar de ellas, darles sentido y decidir para qué sirven. Esta enciclopedia no nace para competir con las máquinas, sino para que no dejemos de pensar mientras ellas avanzan. Porque la máquina cambia, pero la duda permanece.</blockquote>
      <nav class="accesos-inicio" aria-label="Explorar Atlas"><a href="#/-/buscar">Buscar temas</a><a href="#/-/mapa">Mapa completo</a><a href="#/-/aprendizaje">Aprendizaje</a><a href="#/-/fuentes">Bibliografía</a></nav>
    </header>
    <div class="catalogo-inicio">${grupos.map(g=>`<section class="seccion-inicio">
      <h2>${iconoRama(g)}${enlace(g)}</h2>
      ${listaRamas(T[g].h)}
    </section>`).join('')}</div>
    <p class="criterio-inicio">Clasificación de Atlas basada en ${raiz.fuentes_clasificacion.map(fuente).join(' · ')}. La navegación no es un orden obligatorio de aprendizaje. <a href="#/-/clasificacion">Criterios y alcance del temario</a>.</p>`
  relacionesDe(D.raiz)
}

function vistaAnterior(k) {
  const anterior = D.anteriores[k]
  pagina.innerHTML = `<h1>${esc(anterior.t)}</h1><p class="en">Índice anterior</p>
    <p>Estas áreas siguen disponibles, ahora en su ubicación dentro de <a href="#/">Computación</a>.</p>
    <ul class="toc">${anterior.h.map(a=>`<li>${enlace(a)} <small class="cuenta">· ${enlace(T[a].p)}</small></li>`).join('')}</ul>
    ${local ? '<section id="lector"></section>' : ''}`
  relacionesDe(D.raiz)
  local?.ver($('#lector'), k, plantilla)
}

let vistaMapa = null
function paginaMapa(desdeRed=false) {
  document.body.classList.add('modo-jerarquia')
  const grupos=T[D.raiz].h
  const oscuro=['noche','oled'].includes(document.documentElement.dataset.tema)
  const colorDe=i=>colorRama(grupos[i],oscuro)
  const colorNodo=k=>{const eje=ejeDe(T,D.raiz,k);return eje?colorRama(eje,oscuro):null}
  const q=new URLSearchParams(location.hash.split('?')[1])
  let alcance=q.has('tema') && Object.hasOwn(T,q.get('tema')) ? q.get('tema') : D.raiz
  let profundidad=2, editor=null, seleccion=null
  const enlaceRelaciones= '#/-/red?vista=global'
  pagina.innerHTML = `<div class="mapa-barra">
    <div class="mapa-titulo"><strong>Mapa jerárquico</strong><small>${(Object.keys(T).length-1).toLocaleString('es-ES')} temas en el catálogo</small></div>
    <form id="mapa-buscar" role="search">
      ${lupa}<input type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="destinos" maxlength="128" placeholder="Buscar en el mapa…" aria-label="Buscar en el mapa" autocomplete="off">
      <button aria-label="Centrar resultado">↵</button>
      <div id="destinos" role="listbox" aria-label="Temas del mapa" hidden></div>
    </form>
    <div class="mapa-botones">
      ${botonesHistorial}
      <div class="ayuda-mapa">
        <button type="button" aria-label="Leyenda de ramas" aria-expanded="false" aria-controls="ramas-mapa">!</button>
        <div class="mapa-leyenda" id="ramas-mapa" hidden>${grupos.map(g=>`<button data-rama="${g}">${iconoRama(g)}${esc(T[g].t)}</button>`).join('')}</div>
      </div>
      <button data-z="0.625" aria-label="Alejar">−</button><button data-z="1.6" aria-label="Acercar">+</button>
      <button data-z="0">Vista general</button>
    </div>
  </div>
  <div class="mapa-comandos">
    <nav class="mapa-modos" aria-label="Modo de gráfico">
      <a aria-current="page" href="${desdeRed?'#/-/red?vista=jerarquica':'#/-/mapa'}">Jerarquía</a>
      <a href="${enlaceRelaciones}">Relaciones libres</a>
      ${local?'<a href="#/-/red?personal=1">Red de apuntes</a>':''}
    </nav>
    <label>Profundidad <select id="mapa-profundidad" aria-label="Profundidad del mapa">
      <option value="1">1 nivel</option><option value="2" selected>2 niveles</option><option value="3">3 niveles</option><option value="4">4 niveles</option><option value="total">Todos los niveles</option>
    </select></label>
    <span id="mapa-cuenta" aria-live="polite"></span>
  </div>
  <nav class="mapa-ejes" aria-label="Categorías de Computación">${grupos.map(g=>`<button type="button" data-eje="${g}" style="--tono:${colorNodo(g)}"><span aria-hidden="true"></span>${esc(T[g].t)}</button>`).join('')}</nav>
  <nav class="mapa-ruta" aria-label="Ruta del mapa"></nav>
  <div class="mapa-lienzo"><canvas aria-label="Mapa jerárquico del temario"></canvas><div class="mapa-ficha" hidden></div>
  <a class="mapa-destino" hidden></a></div>`
  const ficha=$('.mapa-ficha'), destino=$('.mapa-destino'), lienzo=$('.mapa-lienzo')
  const form=$('#mapa-buscar'), campo=form.querySelector('input'), lista=$('#destinos')
  const ayuda=$('.ayuda-mapa'), leyenda=$('#ramas-mapa'), info=ayuda.querySelector('button')
  const selector=$('#mapa-profundidad'), ruta=$('.mapa-ruta')
  let espera, cierre, opciones=[], seleccionado=0
  const eventos=new AbortController(), historial=crearHistorial()
  const actualizarHistorial=controlesHistorial(pagina,historial,valor=>{
    const [id,marcado]=JSON.parse(valor)
    clearTimeout(espera);cerrarLista();campo.value='';opciones=[]
    mostrarMapa(id,marcado,false)
  })
  vistaMapa?.destruir()
  function mostrarMapa(k=alcance, resaltado=null, registrar=true){
    alcance=k
    seleccion=resaltado
    if(registrar){historial.registrar(JSON.stringify([alcance,seleccion]));actualizarHistorial()}
    editor?.destruir()
    ficha.hidden=true
    const proyeccion=proyectar(T,alcance,profundidad)
    const canvas=document.createElement('canvas')
    canvas.setAttribute('aria-label','Mapa jerárquico de '+T[alcance].t)
    lienzo.querySelector('canvas').replaceWith(canvas)
    editor=mapa(canvas,{
      T:proyeccion,raiz:alcance,notas:N,colorDe,colorNodo,
      alAbrir:id=>{
        if(T[id].h.length && id!==alcance) ir(id)
        else location.hash='#/'+id
      },
      alPasar:(id,x,y)=>{
        if(!id){ficha.hidden=true;return}
        if(ficha.dataset.id!==id){
          ficha.dataset.id=id
          ficha.innerHTML=`<strong>${etiqueta(id)}</strong><br><small>${esc(camino(id).slice(1,-1).map(v=>T[v].t).join(' › '))}</small>`
        }
        ficha.hidden=false
        ficha.style.left=Math.max(6,Math.min(x+14,ficha.parentElement.clientWidth-ficha.offsetWidth-6))+'px'
        ficha.style.top=Math.max(6,Math.min(y+14,ficha.parentElement.clientHeight-ficha.offsetHeight-6))+'px'
      }
    })
    const cantidad=Object.keys(proyeccion).length
    lienzo.dataset.raiz=alcance
    const params=new URLSearchParams(location.hash.split('?')[1])
    {
      const actual=resaltado||alcance
      if(actual===D.raiz)params.delete('tema');else params.set('tema',actual)
      const nueva=location.hash.split('?')[0]+(params.size?'?'+params:'')
      if(nueva!==location.hash){history.replaceState(null,'',nueva);espacios.actualizarRuta(nueva)}
    }
    lienzo.dataset.nodos=String(cantidad)
    $('#mapa-cuenta').textContent=`${cantidad.toLocaleString('es-ES')} nodos visibles`
    const eje=ejeDe(T,D.raiz,alcance)
    for(const b of $('.mapa-ejes').querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.eje===eje))
    ruta.innerHTML=camino(alcance).map((id,i)=>`${i?' <span aria-hidden="true">›</span> ':''}<button type="button" data-ruta="${id}"${id===alcance?' aria-current="location"':''}>${esc(T[id].t)}</button>`).join('')
    const objetivo=resaltado || (alcance===D.raiz?null:alcance)
    destino.hidden=!objetivo
    if(objetivo){
      destino.href='#/'+objetivo
      destino.textContent='Abrir · '+T[objetivo].t+' ↗'
      if(objetivo!==alcance) editor.seleccionar(objetivo)
    }
  }
  vistaMapa={destruir(){
    eventos.abort()
    clearTimeout(espera)
    clearTimeout(cierre)
    editor?.destruir()
  }}
  selector.onchange=()=>{
    profundidad=selector.value==='total'?Infinity:Number(selector.value)
    mostrarMapa(alcance,seleccion,false)
  }
  $('.mapa-ejes').onclick=e=>{
    const id=e.target.closest('button')?.dataset.eje
    if(id) ir(id)
  }
  ruta.onclick=e=>{
    const id=e.target.closest('button')?.dataset.ruta
    if(id && id!==alcance){
      campo.value='';opciones=[];mostrarMapa(id)
    }
  }
  // Un enlace desde el modo relacional puede empezar directamente en un tema.
  if(alcance!==D.raiz && !T[alcance].h.length){
    const objetivo=alcance
    alcance=T[objetivo].p || D.raiz
    mostrarMapa(alcance,objetivo)
  } else mostrarMapa()
  function leyendaVisible(ver) {
    clearTimeout(cierre)
    leyenda.hidden=!ver
    info.setAttribute('aria-expanded',String(ver))
    if(ver) cerrarLista()
  }
  ayuda.onfocusout=e=>{if(!ayuda.contains(e.relatedTarget)) leyendaVisible(false)}
  ayuda.onpointerenter=e=>{if(e.pointerType==='mouse') leyendaVisible(true)}
  ayuda.onpointerleave=()=>{cierre=setTimeout(()=>leyendaVisible(false),180)}
  info.onclick=e=>leyendaVisible(e.detail && e.pointerType==='mouse' ? true : leyenda.hidden)
  leyenda.onclick=e=>{
    const id=e.target.closest('button')?.dataset.rama
    if(id){ir(id);leyendaVisible(false)}
  }
  function cerrarLista(){
    lista.hidden=true
    campo.setAttribute('aria-expanded','false')
    campo.removeAttribute('aria-activedescendant')
  }
  function ir(k,conservar=false){
    clearTimeout(espera)
    cerrarLista()
    if(!k) return
    if(!conservar) campo.value=T[k].t
    opciones=[k]
    seleccionado=0
    // La búsqueda atraviesa el catálogo completo, incluso si el tema está oculto.
    // Un tema con hijos se convierte en el centro de su rama; una hoja conserva su contexto.
    const nuevo=T[k].h.length || k===D.raiz ? k : T[k].p
    mostrarMapa(nuevo,k)
    if(!destino.hidden) animar(destino,10)
  }
  $('.mapa-botones').onclick=e=>{
    const z=e.target.closest('[data-z]')?.dataset.z
    if(z===undefined) return
    if(+z) editor.zoom(+z)
    else {campo.value='';opciones=[];profundidad=2;selector.value='2';mostrarMapa(D.raiz)}
  }
  function seleccionar(i){
    seleccionado=(i+opciones.length)%opciones.length
    for(const [n,a] of [...lista.children].entries()) a.setAttribute('aria-selected',String(n===seleccionado))
    const actual=lista.children[seleccionado]
    campo.setAttribute('aria-activedescendant',actual.id)
    actual.scrollIntoView({block:'nearest'})
  }
  function sugerenciasMapa(){
    clearTimeout(espera)
    leyendaVisible(false)
    const q=norm(campo.value.trim())
    opciones=[]
    destino.hidden=true
    cerrarLista()
    if(!q) return mostrarMapa(alcance)
    const hits=indice.filter(([,txt])=>txt.includes(q)).map(([k])=>k)
    const peso=k=>{const t=norm(T[k].t); return (t===q?0:t.startsWith(q)?1:2)*100+T[k].d}
    const pesos=new Map(hits.map(k=>[k,peso(k)]))
    opciones=hits.sort((a,b)=>pesos.get(a)-pesos.get(b)).slice(0,8)
    editor.resaltar(hits.slice(0,100))
    lista.innerHTML=opciones.map((k,i)=>`<button type="button" tabindex="-1" id="ir-${i}" role="option" data-id="${esc(k)}">${esc(T[k].t)}<small>${esc(camino(k).slice(1,-1).map(x=>T[x].t).join(' › '))}</small></button>`).join('')||'<p>Sin coincidencias</p>'
    lista.hidden=false
    campo.setAttribute('aria-expanded','true')
    if(opciones.length){
      seleccionar(0)
      if(hits.length===1 || (norm(T[opciones[0]].t)===q && norm(T[opciones[1]].t)!==q)){
        espera=setTimeout(()=>{if(!lista.matches(':hover')) ir(opciones[0],true)},600)
      }
    }
    animar(lista,6)
  }
  campo.onfocus=()=>leyendaVisible(false)
  campo.oninput=sugerenciasMapa
  campo.onclick=()=>{if(lista.hidden && campo.value) sugerenciasMapa()}
  form.onsubmit=e=>{e.preventDefault();ir(opciones[seleccionado])}
  lista.onclick=e=>ir(e.target.closest('button')?.dataset.id)
  campo.onkeydown=e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key)) return
    e.preventDefault()
    clearTimeout(espera)
    if(lista.hidden) return sugerenciasMapa()
    if(opciones.length) seleccionar(seleccionado+(e.key==='ArrowDown'?1:-1))
  }
  document.addEventListener('pointerdown',e=>{
    if(!form.contains(e.target)){clearTimeout(espera);cerrarLista()}
    if(!ayuda.contains(e.target)) leyendaVisible(false)
  },{signal:eventos.signal})
  pagina.addEventListener("keydown",e=>{
    if(e.key==='Escape'){clearTimeout(espera);cerrarLista();leyendaVisible(false)}
  },{signal:eventos.signal})
  relaciones.innerHTML=''
}
function paginaFija(nombre) {
  if(nombre==='visor'){
    document.body.classList.remove('modo-mapa')
    document.body.classList.add('modo-visor')
    vistaMapa=mostrarVisor(pagina,relaciones,location.hash,n=>espacios.nombre(n),ruta=>{history.replaceState(null,'',ruta);espacios.actualizarRuta(ruta)})
    return
  }
  document.body.classList.toggle('modo-mapa', nombre === 'mapa' || nombre === 'red')
  document.body.classList.toggle('modo-apuntes', !!local && nombre==='apuntes')
  if (nombre==='aprendizaje'||nombre==='itinerario') {
    document.body.classList.add('modo-aprendizaje')
    relaciones.innerHTML=''
    vistaMapa=aprendizaje(pagina,D,progreso,esc)
    return
  }
  if(nombre==='guia-itinerario') nombre='itinerario'
  if (local && ['apuntes','nota','cobertura'].includes(nombre)) {
    relaciones.innerHTML = nombre==='apuntes' ? '' : '<a href="#/-/apuntes">Todos los apuntes</a>'
    if (nombre === 'cobertura') local.cobertura(pagina)
    else if (nombre === 'apuntes') local.lista(pagina)
    else {
      pagina.innerHTML = '<section id="lector"></section>'
      local.ver($('#lector'))
    }
    return
  }
  if (nombre === 'red' && local && new URLSearchParams(location.hash.split('?')[1]).has('personal')) {
    vistaMapa=local.red(pagina)
    return
  }
  if (nombre === 'red') {
    const q = new URLSearchParams(location.hash.split('?')[1])
    if(q.get('vista')==='jerarquica' || (!q.has('tema') && !q.has('vista'))) return paginaMapa(true)
    vistaMapa = explorador(pagina, D, AREA, esc, norm, enlace)
    return
  }
  if (nombre === 'mapa') return paginaMapa()
  if (nombre === 'buscar') return paginaBusqueda()
  if (nombre === 'fuentes') {
    pagina.innerHTML = `<h1>Fuentes</h1>
      <p class="en">Planes de estudio, cursos abiertos, libros, enciclopedias y artículos. ⭐ marca los recursos de acceso abierto destacados.</p>
      <ol class="biblio">${Object.entries(F).map(([n, f]) => `<li tabindex="-1" id="fuente-${n}" value="${n}">${f.s ? '⭐ ' : ''}${fuente(n)}${f.autores ? `<br><small>${esc(f.autores.join(' · '))}</small>` : ''}${usos[n] ? `<br><small>${usos[n].map((a) => enlace(a)).join(' · ')}</small>` : ''}</li>`).join('')}</ol>`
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
  const rol=x=>x===k?'actual':x===t.p?'padre':T[x].p===k?'hijo':'hermano'
  const nombres={actual:'Tema actual',padre:'Tema padre',hermano:'Tema hermano',hijo:'Subtema'}
  const estilos=getComputedStyle(relaciones)
  const color=x=>estilos.getPropertyValue('--rama-'+rol(x)).trim()
  const roles=[...new Set([...ids].map(rol))]
  const nodos = [...ids].map((x) => ({
    id: x,
    label: T[x].k === 'area' ? `${T[x].a} · ${T[x].t}` : T[x].k === 'nivel' ? `${T[x].n} · ${T[x].t}` : T[x].t,
    r: x === k ? 8 : x === t.p ? 6 : 3 + Math.min(5, Math.sqrt(T[x].h.length) * 1.5),
    color: color(x),
    marca: N[x] ? estilos.getPropertyValue('--ok').trim() : null,
    grande: x === t.p,
  }))
  const enlaces = [...ids].filter((x) => T[x].p && ids.has(T[x].p)).map((x) => ({ source: T[x].p, target: x, tipo: 'rel' }))
  relaciones.innerHTML = `<div class="cabecera-mapa-local"><h4>Mapa local</h4><div class="acciones-mapa-local">${botonesHistorial}<button type="button" class="encuadrar-local" aria-label="Encuadrar mapa local" title="Encuadrar mapa local"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></button></div></div>
    <canvas class="lienzo" aria-label="Mapa de ${esc(t.t)}"></canvas>
    <div class="clave-mapa">${roles.map(r=>`<span data-rol="${r}">${nombres[r]}</span>`).join('')}</div>
    ${t.p ? `<h4>En el temario</h4><div class="familia"><div data-rol="padre">${enlace(t.p)}</div>
      <ul>${T[t.p].h.map(x=>`<li data-rol="${rol(x)}"${x===k?' aria-current="page"':''}>${enlace(x)}${marca(x)}</li>`).join('')}</ul></div>` : ''}
    ${t.h.length ? `<h4>${t.k === "raiz" ? "Secciones" : t.k === "grupo" ? "Temario" : "Subtemas"}</h4><div class="familia"><ul>${t.h.map(x=>`<li data-rol="hijo">${enlace(x)}${marca(x)}</li>`).join('')}</ul></div>` : ''}`
  const historial=historialDe('local')
  historial.registrar(k)
  controlesHistorial(relaciones,historial,id=>{location.hash='#/'+id})
  g = grafo(relaciones.querySelector('canvas'), { nodos, enlaces, centro: k, local:true, alAbrir: (x) => (location.hash = '#/' + x) })
  relaciones.querySelector('.encuadrar-local').onclick=()=>g.encuadrar()
  for (const a of relaciones.querySelectorAll('.familia a')) {
    const x=decodeURIComponent(a.hash.slice(2))
    a.title=nombres[rol(x)]+' · '+T[x].t
    a.onmouseenter=a.onfocus=()=>g.resaltar(x)
    a.onmouseleave=a.onblur=()=>g.resaltar(null)
  }
}

/* ---------- Búsqueda ---------- */
const q = $('#q'), res = $('#resultados')
const indice = Object.entries(T).map(([k,t]) => [k, norm(t.t+' '+t.en)])
let motor, activo = -1
if (window.requestIdleCallback) window.requestIdleCallback(() => { motor ??= crearBusqueda(D) })
function buscar(texto) {
  motor ??= crearBusqueda(D)
  return motor(texto)
}
const rutaBusqueda = (texto, inicio = 0) => '#/-/buscar?' + new URLSearchParams({ q:texto, inicio })
const destino = r => r.esFuente ? '#/-/fuentes?ref='+r.id : '#/'+r.id
const tituloResultado = r => r.esFuente ? esc(F[r.id].titulo || F[r.id].t) : etiqueta(r.id)
function detalle(r) {
  if (r.esFuente) return ['Fuente '+r.id, F[r.id].k, F[r.id].anio, F[r.id].institucion].filter(Boolean).join(' · ')
  return camino(r.id).slice(1,-1).map(x => T[x].t).join(' / ') || 'Temario'
}
const paleta=$('#paleta'), previa=$('#previa')
let sugerencias=[]
// Respuesta de un resorte amortiguado. Las filas conservadas parten de su posición anterior.
const resorte=Array.from({length:31},(_,i)=>{
  const t=i/30
  return i===30?0:Math.exp(-7*t)*(Math.cos(11*t)+7/11*Math.sin(11*t))
})
function animar(el,dy,escala=0){
  if(!suave || !dy) return
  el.getAnimations().forEach(a=>a.cancel())
  el.animate(resorte.map((v,i)=>({
    transform:`translateY(${dy*v}px) scale(${1-escala*v})`,
    opacity:Math.min(1,.35+i/6)
  })),{duration:340})
}
function vistaPrevia(r){
  if(!r){
    previa.innerHTML='<strong>Búsqueda avanzada</strong><p>Consulta la lista completa y combina filtros por área, nivel, autor o fuente.</p>'
  }else if(r.esFuente){
    const f=F[r.id]
    const datos=[f.autores?.join(', '),f.institucion,f.publicacion,f.edicion,f.anio,f.doi].filter(Boolean)
    previa.innerHTML=`<small>Fuente · ${esc(f.k||'Bibliografía')}</small><h3>${tituloResultado(r)}</h3>
      ${datos.map(d=>`<p>${esc(d)}</p>`).join('')}<small>${esc(f.u||'')}</small>`
  }else{
    const t=T[r.id]
    const hijos=t.h.slice(0,6).map(x=>T[x].t)
    const refs=[...new Set([...(t.lecturas||[]),...(t.m?.materiales||[]),...(r.pdf||[]).map(([id])=>id)])].slice(0,3)
    previa.innerHTML=`<small>${esc(t.k)}${r.nivel?' · '+esc(NIV[r.nivel]):''}</small>
      <h3>${tituloResultado(r)}</h3>${t.en?`<em>${esc(t.en)}</em>`:''}
      <p>${esc(detalle(r))}</p>
      ${hijos.length?`<strong>Contenido</strong><ul>${hijos.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}
      ${refs.length?`<strong>Referencias</strong><ul>${refs.map(id=>`<li>${esc(F[id]?.t||id)}</li>`).join('')}</ul>`:''}
      ${N[r.id]?'<small>Con apuntes</small>':''}`
  }
  previa.scrollTop=0
  animar(previa,6)
}
function expandir(visible){
  if(res.hidden===!visible) return
  const zona=res.parentElement
  const inicial=zona.getBoundingClientRect().height
  zona.getAnimations().forEach(a=>a.cancel())
  res.hidden=!visible
  if(!suave || !paleta.open) return
  const final=zona.getBoundingClientRect().height
  zona.animate(resorte.map(v=>({height:Math.max(0,final+(inicial-final)*v)+'px'})),
    {duration:320})
}
function limpiarBusqueda(){
  sugerencias=[]
  previa.replaceChildren()
  res.replaceChildren()
  expandir(false)
  q.setAttribute('aria-expanded','false')
  q.removeAttribute('aria-activedescendant')
  $('#estado-busqueda').textContent = ''
  activo = -1
}
function cerrarBusqueda(){
  res.parentElement.getAnimations().forEach(a=>a.cancel())
  if(paleta.open) paleta.close()
  limpiarBusqueda()
  q.value=''
}
function elegir(i,teclado=true) {
  const opciones = res.children
  if (!opciones.length) return
  opciones[activo]?.setAttribute('aria-selected','false')
  activo = (i + opciones.length) % opciones.length
  const el = opciones[activo]
  el.setAttribute('aria-selected','true')
  q.setAttribute('aria-activedescendant',el.id)
  vistaPrevia(sugerencias[activo]?.r)
  if (teclado && (i !== 0 || res.scrollTop)) el.scrollIntoView({block:'nearest'})
}
function sugerir() {
  const texto = q.value.trim()
  if (!texto) return limpiarBusqueda()
  const hits = buscar(texto)
  const antes=new Map([...res.children].map(a=>[a.hash,a.getBoundingClientRect().top]))
  sugerencias=hits.slice(0,12)
  const opciones = sugerencias.map(({r, aproximado}) => [destino(r), tituloResultado(r), (aproximado ? 'Aproximado · ' : '') + detalle(r)])
  opciones.push([rutaBusqueda(texto), hits.length ? 'Ver todos los resultados ('+hits.length+')' : 'Sin resultados · Consultar filtros', 'Mayús + Intro'])
  res.innerHTML = opciones.map(([url,t,d],i) => `<a role="option" aria-selected="false" tabindex="-1" id="op-${i}" href="${esc(url)}">${t}<small>${esc(d)}</small></a>`).join('')
  expandir(true)
  res.scrollTop = 0
  q.setAttribute('aria-expanded','true')
  $('#estado-busqueda').textContent = hits.length+' resultados'
  activo = -1
  elegir(0)
  if(suave) {
    const filas=[...res.children].map(a=>[a,a.getBoundingClientRect().top])
    for(const [a,y] of filas) animar(a,antes.has(a.hash)?Math.max(-32,Math.min(32,antes.get(a.hash)-y)):12)
  }
}
res.addEventListener('pointermove',ev=>{
  const a=ev.target.closest('a')
  if(!a || ev.pointerType==='touch') return
  const i=Number(a.id.slice(3))
  if(i!==activo) elegir(i,false)
})
$('#buscar button').onclick=cerrarBusqueda
paleta.oncancel=e=>{e.preventDefault();cerrarBusqueda()}
paleta.onclick=e=>{
  if(e.target!==paleta) return
  const r=paleta.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) cerrarBusqueda()
}
q.addEventListener('input', sugerir)
q.addEventListener('keydown', ev => {
  if (ev.isComposing) return
  if (ev.key === 'Enter' && ev.shiftKey) {
    ev.preventDefault()
    location.hash = rutaBusqueda(q.value)
    cerrarBusqueda()
  } else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault()
    if (res.hidden) sugerir()
    else elegir(activo + (ev.key === 'ArrowDown' ? 1 : -1))
  } else if (ev.key === 'Escape' && !res.hidden) {
    ev.preventDefault()
    ev.stopPropagation()
    cerrarBusqueda()
  }
})
$('#buscar').addEventListener('submit', ev => {
  ev.preventDefault()
  if (!res.hidden) res.children[activo]?.click()
  else if(q.value.trim()) location.hash = rutaBusqueda(q.value)
})
res.addEventListener('click', ev => {
  const a = ev.target.closest('a')
  if (!a) return
  cerrarBusqueda()
  q.value = ''
  if (location.hash === a.hash) mostrar()
})
function paginaBusqueda() {
  const params = new URLSearchParams(location.hash.split('?')[1])
  const texto = (params.get('q') || '').slice(0,256)
  const hits = buscar(texto)
  const inicio = Math.min(Math.max(0, parseInt(params.get('inicio'),10) || 0), Math.max(0,hits.length-1))
  const ejemplos=[
    ['Temario',['id:proc-meminfo','area:20 nivel:2','tipo:concepto "memoria virtual"','tcp -udp']],
    ['Bibliografía',['autor:Vaswani','universidad:Stanford','publicacion:algorithms','tipo:libro idioma:español']],
    ['Referencias y PDF',['doi:10.48550/arxiv.1706.03762','fuente:98','pdf:215 atención','pdf:*']]
  ]
  const paso = (i,t) => `<a href="${esc(rutaBusqueda(texto,i))}">${t}</a>`
  const cantidad=hits.length===1?'1 resultado':hits.length.toLocaleString('es-ES')+' resultados'
  pagina.innerHTML = `<h1>Búsqueda avanzada</h1>
    <form id="consulta" role="search">${lupa}<input type="search" aria-label="Buscar temas y fuentes" placeholder="Tema, autor, publicación o DOI…" maxlength="256" value="${esc(texto)}"><button>Buscar</button></form>
    <details class="filtros-catalogo" ${!hits.length ? 'open' : ''}><summary>Filtros y ejemplos</summary>
    <p>Combina filtros, usa comillas para buscar una frase o escribe un signo menos para excluir términos. Elige un ejemplo para probarlo.</p>
    ${ejemplos.map(([titulo,grupo])=>`<section><h3>${titulo}</h3><div>${grupo.map(s=>`<a href="${esc(rutaBusqueda(s))}"><code>${esc(s)}</code></a>`).join('')}</div></section>`).join('')}
    <p>El filtro PDF busca páginas identificadas en el catálogo. <code>pdf:*</code> incluye todos los documentos indexados.</p></details>
    ${texto ? `<h2 class="total-busqueda">${cantidad}${hits[0]?.aproximado ? (hits.length===1?' aproximado':' aproximados') : ''}</h2>` : ''}
    <ol class="hallazgos" start="${inicio+1}">${hits.slice(inicio,inicio+40).map(({r}) => {
      const pdf = r.pdf?.map(([id,pp]) => {
        const f = F[id], base = (f.pdf || f.u).split('#')[0]
        return `<li>${esc(f.t)} · pág. ${pp.map(n => `<a href="${esc(base)}#page=${n}" data-tipo="application/pdf" target="_blank" rel="noreferrer">${n}</a>`).join(' · ')}</li>`
      }).join('')
      return `<li><a href="${esc(destino(r))}"><span>${tituloResultado(r)}</span><small>${esc(detalle(r))}</small></a>
        ${pdf ? `<details><summary>Coincidencias PDF · ${r.pdf.length}</summary><ul>${pdf}</ul></details>` : ''}</li>`
    }).join('')}</ol>
    <nav aria-label="Páginas de resultados">${inicio ? paso(Math.max(0,inicio-40),'Anterior') : ''} ${inicio+40 < hits.length ? paso(inicio+40,'Siguiente') : ''}</nav>`
  if (document.body.dataset.corpus === 'local') {
    $('#consulta').insertAdjacentHTML('afterend', `<details><summary>Buscar una frase en mis documentos locales</summary>
      <form id="consulta-local"><input type="search" autocomplete="off" required minlength="2" maxlength="256" aria-label="Frase del corpus">
      <button>Buscar páginas</button></form><div role="status" id="paginas-locales"></div></details>`)
    const local = $('#consulta-local'), salida = $('#paginas-locales')
    let ultima = 0
    local.onsubmit = async ev => {
      ev.preventDefault()
      const turno = ++ultima
      salida.textContent = 'Buscando…'
      try {
        const respuesta = await fetch('/corpus', {method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify(local.querySelector('input').value.trim()), cache:'no-store'})
        if (!respuesta.ok) throw new Error()
        const paginas = await respuesta.json()
        if (turno === ultima) salida.innerHTML = paginas.length
          ? '<p>Coincidencias en los primeros 80 fragmentos</p><ul>'+paginas.map(p => `<li>${esc(p.documento)} · pág. ${esc(p.pagina)}</li>`).join('')+'</ul>'
          : 'Sin coincidencias en el índice local.'
      } catch {
        if (turno === ultima) salida.textContent = 'No se pudo consultar el índice. Revisa la frase y el servidor local.'
      }
    }
  }
  animar($('#consulta'),8)
  animar($('.hallazgos'),12)
  $('#consulta').onsubmit = ev => {
    ev.preventDefault()
    location.hash = rutaBusqueda($('#consulta input').value)
  }
  relaciones.innerHTML = '<h2>Teclado</h2><p>Ctrl + K abre el buscador. Usa ↑ y ↓ para elegir, Intro para abrir y Mayús + Intro para ver la lista completa.</p>'
}

arbol.addEventListener('keydown', ev => {
  const a = ev.target.closest('a[data-k]')
  if (!a || ev.ctrlKey || ev.metaKey || ev.altKey) return
  const k = a.dataset.k
  const enlaces = [...arbol.querySelectorAll('.fila a[data-k]')].filter(x => !x.closest('[inert]'))
  const pos = enlaces.indexOf(a)
  let siguiente
  switch (ev.key) {
    case 'ArrowDown': siguiente = enlaces[pos+1]; break
    case 'ArrowUp': siguiente = enlaces[pos-1]; break
    case 'Home': siguiente = enlaces[0]; break
    case 'End': siguiente = enlaces.at(-1); break
    case 'ArrowLeft':
      if (abiertos.has(k)) a.previousElementSibling.click()
      else siguiente = lineaDe(T[k].p)?.querySelector('.fila a')
      break
    case 'ArrowRight':
      if (!abiertos.has(k)) a.previousElementSibling.click()
      else siguiente = enlaces[pos+1]
      break
    default: return
  }
  ev.preventDefault()
  siguiente?.focus()
})

/* ---------- Navegación ---------- */
const actualId = () => {
  try {
    const k = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
    return Object.hasOwn(T,k) || Object.hasOwn(D.anteriores || {},k) ? k : D.raiz
  } catch { return D.raiz }
}
function tituloPestana(hash){
  if(hash.startsWith('#/-/visor?'))return clasificar(hash)?.titulo||'Enlace'
  if(hash.startsWith('#/-/')){
    const [nombre,query]=hash.slice(4).split('?'),q=new URLSearchParams(query)
    const titulos={buscar:'Búsqueda',mapa:'Mapa jerárquico',red:q.has('personal')?'Red de apuntes':'Red de conocimiento',aprendizaje:'Aprendizaje',itinerario:'Aprendizaje',apuntes:'Apuntes',nota:'Apunte',cobertura:'Cobertura',fuentes:'Fuentes'}
    const nodo=q.get('tema')
    return (titulos[nombre]||D.paginas?.[nombre]?.t||nombre)+(nodo&&T[nodo]?' · '+T[nodo].t:'')
  }
  try{return etiquetas[decodeURIComponent(hash.slice(2))]?.t||'Computación'}catch{return 'Computación'}
}
function mostrar(){
  const y=espacios.antes()
  mostrarPagina()
  espacios.despues(y,tituloPestana(location.hash))
}
function mostrarPagina() {
  document.body.classList.remove('modo-jerarquia','modo-apuntes','modo-aprendizaje','modo-visor')
  local?.cancelar()
  cerrarBusqueda()
  const fija = location.hash.match(/^#\/-\/(.+)$/)
  const ruta=fija?.[1].split('?')[0]
  for(const a of document.querySelectorAll('#accesos a')){
    if(a.hash.split('?')[0]==='#/-/'+(ruta==='nota'?'apuntes':ruta==='itinerario'?'aprendizaje':ruta)) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  if (fija) {
    $('#ver-red').href = "#/-/red"
    g?.destruir(); g = null
    vistaMapa?.destruir(); vistaMapa = null
    paginaFija(fija[1].split('?')[0])
    document.body.classList.remove('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','false')
    pagina.focus({ preventScroll: true })
    document.title = 'Atlas · Enciclopedia del conocimiento computacional'
    pintarArbol(D.raiz)
    window.scrollTo(0, 0)
    const ref = new URLSearchParams(location.hash.split('?')[1]).get('ref')
    const item = ref && document.getElementById('fuente-'+ref)
    if (item) {
      item.classList.add('destacada')
      item.focus({preventScroll:true})
      item.scrollIntoView({block:'center'})
    }
    return
  }
  document.body.classList.remove('modo-mapa')
  vistaMapa?.destruir(); vistaMapa = null
  const k = actualId()
  if (Object.hasOwn(D.anteriores || {}, k)) {
    vistaAnterior(k)
    $('#ver-red').href = '#/-/red'
    document.title = D.anteriores[k].t + ' · Atlas'
    pintarArbol(D.raiz)
    window.scrollTo(0, 0)
    pagina.focus({preventScroll:true})
    document.body.classList.remove('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','false')
    return
  }
  $('#ver-red').href = k === D.raiz ? "#/-/red" : "#/-/red?tema=" + k
  k === D.raiz ? portada() : tema(k)
  document.title = k === D.raiz ? 'Atlas · Enciclopedia del conocimiento computacional' : T[k].t + ' · Atlas'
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
    if(!paleta.open){
      paleta.showModal()
      animar(paleta,16,.035)
    }
    q.focus({preventScroll:true})
    q.select()
  }
  if (e.key === 'Escape') {
    if(paleta.open){e.preventDefault();cerrarBusqueda();return}
    if (lateral.contains(document.activeElement) && matchMedia('(max-width:760px)').matches) $('#ver-arbol').focus()
    document.body.classList.remove('arbol-abierto')
    $('#ver-arbol').setAttribute('aria-expanded','false')
  }
})
$('#saltar').onclick = () => {
  document.body.classList.remove('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded','false')
  pagina.focus()
}
const local = document.body.dataset.local ? documentos({T:etiquetas,N,esc,enlace,alAbrirNota:n=>espacios.nombre(n),actualizar(indice) {
  vistaMapa?.actualizar?.(indice)
  // Actualizar el lector sin desmontar el lienzo ni reconstruir la navegación.
  if (location.hash.startsWith('#/-/cobertura')) local.cobertura(pagina)
  if (location.hash.startsWith('#/-/apuntes')) local.lista(pagina)
  const panel = $('#lector')
  if (panel) local.ver(panel,location.hash.startsWith('#/-/nota?') ? null : actualId(),plantilla,true)
  for (const a of arbol.querySelectorAll('a[data-k]')) {
    a.parentElement.querySelector('.marca')?.remove()
    a.insertAdjacentHTML('afterend',marca(a.dataset.k))
  }
  const estado = $('#estado-apunte')
  if (estado) estado.textContent = N[actualId()] ? (N[actualId()].estado === 'comprendido' ? ' · ✓ comprendido' : ' · con notas') : ''
}}) : null
const panelDerecho=$('#panel-derecho')
function modoPanel(modo,abrir=false){
  panelDerecho.dataset.modo=modo
  for(const b of panelDerecho.querySelectorAll('[data-panel]'))b.setAttribute('aria-pressed',String(b.dataset.panel===modo))
  if(abrir)document.body.classList.add('panel-derecho-abierto')
}
const espacios=montarEspacios($('#espacios'),{navegar:mostrar,titulo:tituloPestana,rutaExterna,gestor:$('#gestor-pestanas'),alPanel:modoPanel})
panelDerecho.querySelector('.panel-derecho-modos').onclick=e=>{
  const modo=e.target.closest('[data-panel]')?.dataset.panel
  if(modo){modoPanel(modo);espacios.panel(modo)}
}
$('#cerrar-panel-derecho').onclick=()=>document.body.classList.remove('panel-derecho-abierto')
// Las páginas externas elegidas por el usuario se abren dentro de Atlas. Los protocolos
// de aplicaciones (Obsidian, correo) y las descargas conservan su comportamiento.
function abrirEnEspacio(ev){
  if(ev.defaultPrevented||ev.altKey||ev.shiftKey||!([0,1].includes(ev.button)))return
  const a=ev.target.closest?.('a[href]')
  if(!a||a.dataset.fuera!==undefined||a.dataset.wikiFragment!==undefined||a.hasAttribute('download'))return
  const href=a.getAttribute('href'),mod=ev.ctrlKey||ev.metaKey||ev.button===1
  if(href.startsWith('#/')){
    ev.preventDefault();espacios.abrir(href,tituloPestana(href),true,mod);cerrarBusqueda();return
  }
  const pdfLocal=!!local&&/^\/api\/recursos\/[a-f0-9]{64}$/.test(href)&&(a.dataset.tipo==='application/pdf'||a.closest('[data-tipo="application/pdf"]'))
  const ruta=rutaExterna(href,pdfLocal,a.textContent,a.dataset.tipo==='application/pdf')
  if(ruta){ev.preventDefault();espacios.abrir(ruta,tituloPestana(ruta),true,mod);cerrarBusqueda()}
}
document.addEventListener('click',abrirEnEspacio,true)
document.addEventListener('auxclick',abrirEnEspacio,true)
aplicarTema()
mostrar()
local?.sincronizar()

// Inercia vertical de la rueda. Un destino por panel y amortiguación independiente de los Hz.
function instalarInercia() {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)')
  let panel, destino, posicion, tiempo, frame

  function detener() {
    cancelAnimationFrame(frame)
    panel = null
  }

  function avanzar(ahora) {
    if (!panel?.isConnected || Math.abs(panel.scrollTop - posicion) > 1) return detener()
    const dt = Math.max(1, Math.min(64, ahora - tiempo))
    tiempo = ahora
    const falta = destino - posicion
    const paso = Math.sign(falta) * Math.max(1, Math.abs(falta) * (1 - Math.exp(-dt / 105)))
    panel.scrollTop = Math.abs(falta) <= 1 ? destino : posicion + paso
    if (panel.scrollTop === posicion || Math.abs(panel.scrollTop - destino) < 1) return detener()
    posicion = panel.scrollTop
    frame = requestAnimationFrame(avanzar)
  }

  function desplazar(ev) {
    if (reducido.matches || ev.defaultPrevented || !ev.cancelable || ev.ctrlKey || ev.metaKey ||
        ev.shiftKey || !ev.deltaY || Math.abs(ev.deltaX) >= Math.abs(ev.deltaY) ||
        ev.target.closest?.('input, textarea, select, [contenteditable]')) return
    const raiz = document.scrollingElement
    for (const el of ev.composedPath()) {
      if (!(el instanceof HTMLElement)) continue
      const max = el.scrollHeight - el.clientHeight
      if (max <= 0 || (el !== raiz && !/^(auto|scroll)$/.test(getComputedStyle(el).overflowY))) continue
      if (ev.deltaY < 0 ? el.scrollTop <= 0 : el.scrollTop >= max - 0.5) {
        if (getComputedStyle(el).overscrollBehaviorY !== 'auto') return
        continue
      }
      ev.preventDefault()
      if (panel !== el || Math.abs(el.scrollTop - posicion) > 1) {
        detener()
        panel = el
        posicion = destino = el.scrollTop
        tiempo = performance.now()
        frame = requestAnimationFrame(avanzar)
      }
      const unidad = ev.deltaMode === 1 ? 32 : ev.deltaMode === 2 ? el.clientHeight : 1
      const delta = ev.deltaY * unidad * 0.78
      if ((destino - posicion) * delta < 0) destino = posicion
      destino = Math.max(0, Math.min(max, destino + delta))
      return
    }
  }

  addEventListener('wheel', desplazar, {passive:false})
  for (const evento of ['pointerdown','keydown','hashchange','blur']) addEventListener(evento, detener, true)
  reducido.addEventListener('change', detener)
}
instalarInercia()
