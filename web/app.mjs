// Atlas · lector. Tres puertas de entrada (desde cero, ya sé algo, algo concreto), el catálogo de
// Atlas 3 y las fichas. Lo que escribes va en Obsidian; aquí solo se guardan, en este navegador,
// tus respuestas a las actividades y al diagnóstico (nunca cuentan como dominio).
import { grafo, colorDe } from './grafo.mjs'
import { esc, norm, url } from './lectura.mjs'
import { ejecutar, listo } from './python.mjs'

const D = JSON.parse(document.getElementById('datos').textContent)
const C = D.conceptos
const P = D.progreso || {}
const K = D.catalogo
const M = K.modulos
const $ = (s) => document.querySelector(s)
const arbol = $('#arbol'), articulo = $('#articulo'), margen = $('#margen'), cuerpo = $('.cuerpo')

/* ---------- Estado local (solo este navegador) ---------- */
const memoria = (() => {
  let s = {}
  try { s = JSON.parse(localStorage.getItem('atlas-estado') || '{}') } catch {}
  s.act ??= {}
  s.diag ??= {}
  s.saltar ??= []
  return s
})()
const guardarMemoria = () => {
  try { localStorage.setItem('atlas-estado', JSON.stringify(memoria)) } catch {}
}
const origen = {
  get() { try { return JSON.parse(sessionStorage.getItem('atlas-origen') || 'null') } catch { return null } },
  set(v) { try { v ? sessionStorage.setItem('atlas-origen', JSON.stringify(v)) : sessionStorage.removeItem('atlas-origen') } catch {} },
}

/* ---------- Utilidades ---------- */
const moduloDe = {}
for (const [m, mod] of Object.entries(M)) for (const k of mod.conceptos) moduloDe[k] ??= m
for (const [k, c] of Object.entries(C)) if (c.mod && !moduloDe[k]) moduloDe[k] = c.mod
const enActividad = {}
for (const t of K.entrada) for (const k of t.conceptos) (enActividad[k] ??= []).push(t.paso)
const ramaDeModulo = {}
for (const a of K.areas) for (const r of a.ramas) for (const m of r.modulos) (ramaDeModulo[m] ??= []).push([a.area, r.rama])
const enlace = (k, texto = C[k]?.t ?? k) => (C[k] ? `<a href="${url(k)}" data-c="${esc(k)}">${esc(texto)}</a>` : esc(texto))
const enlaceModulo = (m) => `<a href="#/-/m/${esc(m)}">${esc(m)} · ${esc(M[m]?.t || m)}</a>`
const fuente = (id) => {
  const f = K.fuentes[id]
  return f ? `<a href="${esc(f.url)}" target="_blank" rel="noreferrer">${esc(f.n)}</a>` : esc(id)
}
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function aprendizaje(k) {
  const c = C[k], p = P[k]
  const e = norm(p?.estado || '')
  if (e === 'demostrado' || e === 'consolidado' || e === 'dominado') return ['demostrado', '●', 'Demostrado']
  if (c?.leido) return ['leido', '✓', 'Leído']
  return ['', '○', 'Sin leer']
}
function desarrollo(k) {
  const c = C[k]
  if (!c) return ['pendiente', 'Pendiente']
  if (c.dev === 'leccion') return ['leccion', 'Lección']
  if (c.dev === 'pendiente') return enActividad[k] ? ['actividad', 'Actividad lista'] : ['pendiente', 'Pendiente']
  if (c.red === 'borrador') return ['borrador', 'Borrador']
  return ['ficha', 'Ficha de referencia']
}
const marca = (k) => {
  const [cls, sym, t] = aprendizaje(k)
  const [dev] = desarrollo(k)
  const s = !cls && dev === 'borrador' ? ['borrador', '◇', 'Borrador sin verificar'] : !cls && dev === 'pendiente' ? ['pendiente', '·', 'Pendiente de lección'] : [cls, sym, t]
  return `<span class="marca-estado ${s[0]}" title="${s[2]}">${s[1]}</span>`
}
const etiqueta = (k) => {
  const [cls, t] = desarrollo(k)
  return `<span class="etiqueta e-${cls}">${t}</span>`
}

/* ---------- Bases: lo que hace falta antes (el grafo es acíclico) ---------- */
const hecho = (k) => aprendizaje(k)[0] !== '' || memoria.saltar.includes(moduloDe[k])
function bases(k) {
  const orden = [], visto = new Set(), necesita = {}
  const visita = (x) => {
    if (visto.has(x)) return
    visto.add(x)
    for (const b of C[x]?.req || []) {
      ;(necesita[b] ??= []).push(x)
      visita(b)
    }
    orden.push(x)
  }
  visita(k)
  return { orden: orden.filter((x) => x !== k), necesita }
}

/* ---------- Árbol: nivel → módulo → concepto → bases ---------- */
let abiertos
try { abiertos = new Set(JSON.parse(sessionStorage.getItem('atlas-abiertos') || 'null') || []) } catch { abiertos = new Set() }
const guardarArbol = () => {
  try { sessionStorage.setItem('atlas-abiertos', JSON.stringify([...abiertos])) } catch {}
}
function nodo(k, ruta, vistos) {
  const c = C[k]
  if (!c) return ''
  const clave = ruta + '>' + k
  const repetido = vistos.has(k)
  const hijos = repetido ? [] : c.req.filter((r) => C[r])
  const abierto = abiertos.has(clave)
  const sub = abierto && hijos.length ? `<ul>${hijos.map((h) => nodo(h, clave, new Set([...vistos, k]))).join('')}</ul>` : ''
  return `<li class="${repetido ? 'base-repetida' : ''}"><div class="nodo">
    <button class="abre" data-clave="${esc(clave)}" ${hijos.length ? '' : 'disabled'} aria-expanded="${abierto}" aria-label="Bases de ${esc(c.t)}">${abierto ? '▾' : '▸'}</button>
    ${marca(k)}${enlace(k)}</div>${sub}</li>`
}
function pintarArbol() {
  const actual = ruta()
  const modActual = actual.vista === 'm' ? actual.arg : moduloDe[actual.id]
  arbol.innerHTML =
    `<p class="arbol-entrada"><a href="#/-/empezar">▶ Empezar desde cero</a></p>` +
    D.roadmap.niveles
      .map((n) => `<h2>${esc(n.nivel)}</h2><ul>${n.ramas
        .map((r) => {
          const clave = 'm:' + r.modulo
          const abierto = abiertos.has(clave) || (r.modulo === modActual && !abiertos.has('cerrado:' + clave))
          const hechos = r.metas.filter((k) => hecho(k)).length
          return `<li class="rama"><div class="nodo"><button class="abre" data-clave="${esc(clave)}" aria-expanded="${abierto}" aria-label="Conceptos de ${esc(r.rama)}">${abierto ? '▾' : '▸'}</button>
            <a href="#/-/m/${esc(r.modulo)}" class="mod" data-m="${esc(r.modulo)}">${esc(r.rama)}</a> <small class="contador">${hechos}/${r.metas.length}</small></div>
            ${abierto ? `<ul>${r.metas.map((k) => nodo(k, r.rama, new Set())).join('')}</ul>` : ''}</li>`
        })
        .join('')}</ul>`)
      .join('') +
    '<p class="contador leyenda-arbol">▸ abre · ✓ leído · ● demostrado<br>◇ borrador · · pendiente de lección</p>'
  for (const a of arbol.querySelectorAll('a[data-c]')) if (a.dataset.c === actual.id) a.classList.add('actual')
  for (const a of arbol.querySelectorAll('a.mod')) if (a.dataset.m === modActual) a.classList.add('actual')
}
arbol.addEventListener('click', (ev) => {
  const b = ev.target.closest('button.abre')
  if (!b) return
  const k = b.dataset.clave
  if (b.getAttribute('aria-expanded') === 'true') {
    abiertos.delete(k)
    abiertos.add('cerrado:' + k)
  } else {
    abiertos.add(k)
    abiertos.delete('cerrado:' + k)
  }
  guardarArbol()
  const y = arbol.scrollTop
  pintarArbol()
  arbol.scrollTop = y
  arbol.querySelector(`button.abre[data-clave="${CSS.escape(k)}"]`)?.focus()
})

/* ---------- Ruta ---------- */
function ruta() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  if (h.startsWith('-/')) {
    const [, vista, arg = '', ...resto] = h.split('/')
    return { vista, arg, extra: resto.join('/'), id: '' }
  }
  const [id, ...resto] = h.split('/')
  return { id, ancla: resto.join('/'), vista: '' }
}
const ir = (k) => (location.hash = url(k))

/* ---------- Portada: tres puertas ---------- */
function portada() {
  cuerpo.classList.add('sin-margen')
  const n = Object.values(C)
  const cuenta = (f) => n.filter(f).length
  const hechas = Object.values(memoria.act).filter((x) => x === 'resuelta').length
  const sigue = K.entrada.find((t) => memoria.act[t.paso] !== 'resuelta')?.paso || 12
  articulo.innerHTML = `
    <h1>Atlas</h1>
    <p class="lema">Ciencias e ingeniería de la computación, desde cero hasta la investigación.</p>
    <div class="puertas ancho">
      <a class="puerta" href="#/-/empezar/${hechas ? sigue : 1}"><strong>${hechas ? 'Seguir desde cero' : 'Empezar desde cero'}</strong>
        <span>${hechas ? `Vas por la actividad ${sigue} de ${K.entrada.length}.` : 'Una pregunta con tazas y personas. No hace falta saber nada ni instalar nada.'}</span></a>
      <a class="puerta" href="#/-/diagnostico"><strong>Ya sé algo</strong>
        <span>Problemas cortos. Lo que resuelvas dos veces, con casos distintos, lo puedes saltar.</span></a>
      <a class="puerta" href="#/-/aprender"><strong>Quiero aprender algo concreto</strong>
        <span>«¿Cómo guarda una foto mi celular?» o «quiero entender un Transformer».</span></a>
    </div>
    <p><a class="boton primario" href="#/-/hoy">Qué estudio hoy</a></p>
    <h2>Todo el atlas</h2>
    <p><a href="#/-/roadmap">Roadmap por niveles</a> · <a href="#/-/areas">9 áreas y 60 ramas</a> · <a href="#/-/rutas">${K.rutas.length} rutas</a> · <a href="#/-/grafo">Grafo</a> · <a href="#/-/indice">Índice A–Z</a></p>
    <dl class="ficha">
      <dt>actividades listas</dt><dd>${K.entrada.length} de entrada, con pista, corrección y segundo caso</dd>
      <dt>lecciones</dt><dd>${cuenta((c) => c.dev === 'leccion')} completas</dd>
      <dt>fichas de referencia</dt><dd>${cuenta((c) => c.dev !== 'leccion' && c.dev !== 'pendiente')} con resumen, fuentes o prueba</dd>
      <dt>pendientes</dt><dd>${cuenta((c) => c.dev === 'pendiente')} con lugar y bases, sin lección todavía</dd>
      <dt>cuaderno</dt><dd>Obsidian · aquí solo se lee</dd>
    </dl>`
}

/* ---------- Hoy: un paso por rama activa y los repasos que tocan ---------- */
const comando = (txt) => `<span class="cmd"><code>${esc(txt)}</code> <button type="button" class="boton copiar" data-txt="${esc(txt)}">Copiar</button></span>`
document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('.copiar')
  if (!b) return
  try {
    await navigator.clipboard.writeText(b.dataset.txt)
    b.textContent = 'Copiado'
  } catch {
    const r = document.createRange()
    r.selectNodeContents(b.previousElementSibling)
    getSelection().removeAllRanges()
    getSelection().addRange(r)
    b.textContent = 'Selecciónalo y copia'
  }
  setTimeout(() => (b.textContent = 'Copiar'), 1800)
})
function hoy() {
  cuerpo.classList.add('sin-margen')
  const ramas = D.roadmap.niveles.flatMap((n) => n.ramas)
  const activas = (D.roadmap.activas || []).length ? ramas.filter((r) => D.roadmap.activas.includes(r.rama)) : ramas.slice(0, 3)
  const vencidos = Object.entries(P).filter(([, v]) => v.vencido).map(([k]) => k).filter((k) => C[k]).slice(0, 3)
  const sigAct = K.entrada.find((t) => memoria.act[t.paso] !== 'resuelta')
  const local = !!D.vault
  articulo.innerHTML = `<h1>Hoy</h1>
    <p>Una sesión: primero los repasos que tocan, sin apuntes; después un paso en cada rama activa. Escribe en papel o en Obsidian, y registra la prueba solo cuando la resuelvas sin mirar.</p>
    ${sigAct ? `<section class="hoy-bloque"><h2>Desde cero</h2><p>Te quedan actividades de entrada. Siguiente: <a href="#/-/empezar/${sigAct.paso}">${esc(sigAct.pregunta)}</a></p></section>` : ''}
    <section class="hoy-bloque"><h2>Repasos</h2>${local
      ? vencidos.length
        ? `<ul>${vencidos.map((k) => `<li>${enlace(k)}: responde sin mirar «${esc(C[k].prueba)}». Si aciertas: ${comando(`python3 estudio.py listo ${k} "repaso sin apuntes"`)}</li>`).join('')}</ul>`
        : '<p>No toca ningún repaso hoy.</p>'
      : '<p class="contador">Tus repasos se ven aquí cuando abres Atlas con <code>python3 estudio.py web</code>, que lee tu progreso. Este archivo suelto no lo conoce.</p>'}</section>
    <section class="hoy-bloque"><h2>Un paso por rama activa</h2>
      ${activas.map((r) => {
        const sig = r.metas.find((k) => !hecho(k) && C[k] && C[k].dev !== 'pendiente')
        const pend = r.metas.filter((k) => !hecho(k) && C[k]?.dev === 'pendiente').length
        return `<div class="hoy-rama"><h3><a href="#/-/m/${esc(r.modulo)}">${esc(r.rama)}</a></h3>${sig
          ? `<p>${marca(sig)} ${enlace(sig)} ${etiqueta(sig)}</p>${C[sig].prob ? `<p>${esc(C[sig].prob)}</p>` : ''}<p class="contador">Prueba: ${esc(C[sig].prueba || '')}</p>
             <p>Cuando la resuelvas sin mirar: ${comando(`python3 estudio.py listo ${sig} "dónde está tu evidencia"`)}</p>`
          : '<p>Ya trabajaste todas las fichas escritas de esta rama.</p>'}
          ${pend ? `<p class="contador">${pend} conceptos de esta rama son pendientes: tareas de investigación para escribir en Obsidian.</p>` : ''}</div>`
      }).join('')}
      <p class="contador">Las ramas activas se eligen en la propiedad <code>activas</code> de Roadmap.md. Mantén dos o tres.</p></section>`
}

/* ---------- Empezar desde cero: las doce actividades ---------- */
function actividades() {
  cuerpo.classList.add('sin-margen')
  articulo.innerHTML = `<h1>Empezar desde cero</h1>
    <p>Doce actividades cortas. Puedes hacerlas en pantalla o con papel y objetos de casa. Cada una deja una idea y explica por qué la siguiente tiene sentido.</p>
    <ol class="lista-actividades">${K.entrada.map((t) => `<li class="${memoria.act[t.paso] === 'resuelta' ? 'resuelta' : ''}"><a href="#/-/empezar/${t.paso}">${esc(t.pregunta)}</a> <span class="contador">${memoria.act[t.paso] === 'resuelta' ? '✓ ' : ''}${esc(t.idea)}</span></li>`).join('')}</ol>
    <p><a class="boton" href="#/-/despues">Después de las doce →</a></p>`
}

function actividad(n) {
  const t = K.entrada.find((x) => x.paso === +n)
  if (!t) return actividades()
  cuerpo.classList.add('sin-margen')
  const total = K.entrada.length
  const pareo = t.paso === 1
  articulo.innerHTML = `
    <div class="migas"><a href="#/-/empezar">desde cero</a> / actividad ${t.paso} de ${total}</div>
    <h1>${esc(t.pregunta)}</h1>
    <div class="progreso-act" aria-hidden="true">${K.entrada.map((x) => `<span class="${x.paso === t.paso ? 'actual' : memoria.act[x.paso] === 'resuelta' ? 'hecha' : ''}"></span>`).join('')}</div>
    <div class="situacion">${t.situacionHtml}</div>
    ${t.codigo ? `<pre><code>${esc(t.codigo)}</code></pre>` : ''}
    ${pareo ? tazas() : ''}
    <fieldset class="opciones">
      <legend>Tu respuesta</legend>
      ${t.opciones.map((o, i) => `<button type="button" class="opcion" data-i="${i}">${esc(o.texto)}</button>`).join('')}
    </fieldset>
    <details class="pista"><summary>Pista</summary>${t.pistaHtml}</details>
    <div id="respuesta" role="status" aria-live="polite"></div>`
  if (pareo) activarTazas()
  const fs = articulo.querySelector('.opciones')
  fs.addEventListener('click', (ev) => {
    const b = ev.target.closest('button.opcion')
    if (!b || b.disabled) return
    const o = t.opciones[+b.dataset.i]
    const r = $('#respuesta')
    if (!o.correcta) {
      b.disabled = true
      b.classList.add('mal')
      memoria.act[t.paso] ??= 'intentada'
      guardarMemoria()
      r.innerHTML = `<div class="aviso-caja"><p><strong>Todavía no.</strong> ${esc(o.ayuda)}</p><p>Vuelve a intentarlo.${t.recuperar && t.recuperar !== t.paso ? ` Si te atascas, repasa <a href="#/-/empezar/${t.recuperar}">la actividad ${t.recuperar}</a>.` : ''}</p></div>`
      fs.querySelector('button.opcion:not([disabled])')?.focus()
      return
    }
    for (const x of fs.querySelectorAll('button')) x.disabled = true
    b.classList.add('bien')
    memoria.act[t.paso] = 'resuelta'
    guardarMemoria()
    const sig = K.entrada.find((x) => x.paso === t.paso + 1)
    r.innerHTML = `
      <div class="ok-caja"><p><strong>Bien.</strong> ${esc(o.texto)}.</p></div>
      <h2>Lo que acabas de hacer: ${esc(t.idea.toLowerCase())}</h2>
      ${t.razonHtml}
      <p class="contador">Ideas que aparecen: ${t.conceptos.map((k) => enlace(k)).join(' · ')}</p>
      <h2>Otro caso, sin ayuda</h2>
      ${t.nuevoHtml}
      <p class="contador">Resuélvelo en papel o en tu cabeza antes de abrir la solución. Acertar una vez no es dominio: por eso hay un segundo caso.</p>
      <details class="solucion"><summary>Ver la solución razonada</summary>${t.solucionHtml}</details>
      <h2>Por qué sigue lo siguiente</h2>
      ${t.despuesHtml}
      <p class="contador">Para ampliar: ${fuente(t.fuente)}</p>
      <p>${sig ? `<a class="boton primario" href="#/-/empezar/${sig.paso}">Siguiente: ${esc(sig.pregunta)}</a>` : `<a class="boton primario" href="#/-/despues">Terminaste las doce. ¿Y ahora?</a>`}</p>`
    const h2 = r.querySelector('h2')
    h2.tabIndex = -1
    h2.focus({ preventScroll: true })
    h2.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' })
  })
}

// Actividad 1: emparejar tazas y personas con clic o teclado (sin arrastrar).
function tazas() {
  const personas = ['Ana', 'Luis', 'Sol', 'Leo']
  return `<div class="pareo" role="group" aria-label="Emparejar tazas y personas">
    <p class="contador">Elige una taza y después una persona. Cada taza se usa una sola vez. Con teclado: Tab para moverte, Enter para elegir.</p>
    <div class="fila"><span class="rotulo">Tazas</span>${[1, 2, 3].map((i) => `<button type="button" class="taza" data-t="${i}" aria-pressed="false">☕ taza ${i}</button>`).join('')}</div>
    <div class="fila"><span class="rotulo">Personas</span>${personas.map((p) => `<button type="button" class="persona" data-p="${p}">${p}</button>`).join('')}</div>
    <p class="parejas" aria-live="polite">Sin parejas todavía.</p>
    <button type="button" class="boton reiniciar">Empezar de nuevo</button></div>`
}
function activarTazas() {
  const caja = articulo.querySelector('.pareo')
  let elegida = null
  const parejas = new Map()
  const pinta = () => {
    for (const b of caja.querySelectorAll('.taza')) {
      b.disabled = parejas.has(b.dataset.t)
      b.setAttribute('aria-pressed', b.dataset.t === elegida)
    }
    const usadas = [...parejas.values()]
    for (const b of caja.querySelectorAll('.persona')) b.disabled = usadas.includes(b.dataset.p) || !elegida
    const sin = [...caja.querySelectorAll('.persona')].map((b) => b.dataset.p).filter((p) => !usadas.includes(p))
    caja.querySelector('.parejas').textContent = parejas.size
      ? [...parejas].map(([t, p]) => `taza ${t} → ${p}`).join(' · ') + (parejas.size === 3 ? `. No quedan tazas. Sin pareja: ${sin.join(', ')}.` : '')
      : 'Sin parejas todavía.'
  }
  caja.addEventListener('click', (ev) => {
    const t = ev.target.closest('.taza'), p = ev.target.closest('.persona')
    if (ev.target.closest('.reiniciar')) {
      parejas.clear()
      elegida = null
    } else if (t && !t.disabled) elegida = t.dataset.t
    else if (p && elegida) {
      parejas.set(elegida, p.dataset.p)
      elegida = null
    }
    pinta()
  })
  pinta()
}

function despues() {
  cuerpo.classList.add('sin-margen')
  const opciones = [
    ['¿Cómo reutilizo mi regla?', 'Cambia personas y tazas por estudiantes y sillas, y llama dos veces al mismo procedimiento.', 'funcion-con-parametros'],
    ['¿De dónde sale el grupo de ocho?', 'Tres tarjetas que valen cuatro, dos y uno. Del cero al siete, y luego una más.', 'acarreo'],
    ['¿Cómo sé que mi regla siempre funciona?', 'Busca un caso que la haga fallar y luego separa todas las situaciones en dos grupos.', 'demostracion-por-casos'],
  ]
  articulo.innerHTML = `<h1>Después de las doce</h1>
    <p>Ya comparaste, contaste, escribiste pasos, decidiste, repetiste, recordaste, codificaste en binario y probaste un programa. Elige la siguiente pregunta: cada una retoma algo que acabas de hacer.</p>
    <div class="puertas ancho">${opciones.map(([q, d, k]) => `<a class="puerta" href="${url(k)}"><strong>${esc(q)}</strong><span>${esc(d)}</span><small>${etiqueta(k)} ${esc(C[k]?.t || '')}</small></a>`).join('')}</div>
    <h2>Lecciones para el camino</h2>
    <p>${['valor-posicional', 'sistema-binario', 'asignacion', 'condicional', 'bucle', 'caso-de-prueba'].map((k) => `${marca(k)} ${enlace(k)}`).join(' · ')}</p>
    <h2>La meta del ciclo básico</h2>
    <p>${enlace('proyecto-contador', 'Proyecto: un contador')}, el mismo comportamiento en papel, en una tabla y en un programa con pruebas. Cuando lo defiendas, habrás cerrado el ciclo básico. Para lo demás: <a href="#/-/hoy">Hoy</a>, el <a href="#/-/roadmap">roadmap</a> o las <a href="#/-/rutas">rutas</a>.</p>`
}

/* ---------- Ya sé algo: diagnóstico ---------- */
function diagnostico() {
  cuerpo.classList.add('sin-margen')
  const items = K.diagnostico
  articulo.innerHTML = `<h1>Ya sé algo</h1>
    <p>Elige un punto que creas dominar y responde sin apuntes. Si aciertas <strong>dos casos distintos</strong>, puedes saltar ese módulo. Si fallas, te llevo al concepto concreto, no al principio. El resultado se guarda solo en este navegador y no cuenta como dominio demostrado.</p>
    <div class="diag ancho">${items.map((d) => {
      const est = memoria.diag[d.id]
      return `<section class="diag-item" id="d-${esc(d.id)}"><h3>${esc(d.punto)} <small class="contador">nivel ${d.nivel} · ${d.saltar.map(enlaceModulo).join(', ')}</small>${est === 'superado' ? ' <span class="etiqueta e-leccion">superado</span>' : est === 'fallo' ? ' <span class="etiqueta e-borrador">repasar</span>' : ''}</h3>
        <button type="button" class="boton empezar-diag" data-id="${esc(d.id)}">${est ? 'Repetir' : 'Probar'}</button><div class="diag-zona"></div></section>`
    }).join('')}</div>
    ${memoria.saltar.length ? `<p>Módulos que saltas: ${memoria.saltar.map(enlaceModulo).join(', ')}. <button type="button" class="boton" id="olvidar">Olvidar el diagnóstico</button></p>` : ''}`
  articulo.querySelector('#olvidar')?.addEventListener('click', () => {
    memoria.saltar = []
    memoria.diag = {}
    guardarMemoria()
    mostrar()
  })
  articulo.querySelector('.diag').addEventListener('click', (ev) => {
    const b = ev.target.closest('.empezar-diag')
    if (!b) return
    const d = items.find((x) => x.id === b.dataset.id)
    b.hidden = true
    pregunta(d, 0, b.parentElement.querySelector('.diag-zona'))
  })
}
function pregunta(d, i, zona) {
  const q = d.preguntas[i]
  zona.innerHTML = `<p><strong>${i ? 'Segundo caso' : 'Primer caso'}.</strong> ${esc(q.texto)}</p>
    ${q.codigo ? `<pre><code>${esc(q.codigo)}</code></pre>` : ''}
    <div class="opciones">${q.opciones.map((o, j) => `<button type="button" class="opcion" data-j="${j}">${esc(o.texto)}</button>`).join('')}</div><div class="diag-res" role="status" aria-live="polite"></div>`
  zona.querySelector('.opcion').focus()
  zona.querySelector('.opciones').addEventListener('click', (ev) => {
    const b = ev.target.closest('.opcion')
    if (!b || b.disabled) return
    const o = q.opciones[+b.dataset.j]
    for (const x of zona.querySelectorAll('.opcion')) x.disabled = true
    const res = zona.querySelector('.diag-res')
    if (!o.correcta) {
      b.classList.add('mal')
      memoria.diag[d.id] = 'fallo'
      memoria.saltar = memoria.saltar.filter((m) => !d.saltar.includes(m))
      guardarMemoria()
      res.innerHTML = `<div class="aviso-caja"><p>${esc(o.ayuda)}</p><p>Empieza por ${enlace(d.recuperar)}${d.actividad ? ` o por <a href="#/-/empezar/${d.actividad}">la actividad ${d.actividad}</a>` : ''}, y vuelve cuando quieras.</p></div>`
      return
    }
    b.classList.add('bien')
    if (i + 1 < d.preguntas.length) {
      res.innerHTML = `<p class="ok">Correcto. Un acierto puede ser suerte: prueba otro caso.</p><button type="button" class="boton primario">Segundo caso</button>`
      res.querySelector('button').addEventListener('click', () => pregunta(d, i + 1, zona))
      res.querySelector('button').focus()
      return
    }
    memoria.diag[d.id] = 'superado'
    memoria.saltar = [...new Set([...memoria.saltar, ...d.saltar])]
    guardarMemoria()
    res.innerHTML = `<div class="ok-caja"><p><strong>Dos casos distintos resueltos.</strong> Puedes saltar ${d.saltar.map(enlaceModulo).join(', ')}. «¿Qué necesito antes?» ya no te lo propondrá. Para que cuente como demostrado, regístralo con <code>estudio.py listo</code>.</p></div>`
  })
}

/* ---------- Quiero aprender algo concreto ---------- */
function aprender(consulta = '') {
  cuerpo.classList.add('sin-margen')
  articulo.innerHTML = `<h1>Quiero aprender algo concreto</h1>
    <p>Escribe una pregunta o una meta con tus palabras.</p>
    <form id="meta-form" class="ancho" role="search"><input id="meta-q" type="search" value="${esc(consulta)}" placeholder="¿Cómo guarda una foto mi celular?" aria-label="Pregunta o meta"> <button class="boton primario">Buscar</button></form>
    <div id="meta-res" class="ancho" role="region" aria-live="polite"></div>
    <h2>Ideas para empezar</h2>
    <ul>${K.metas.map((m) => `<li><a href="#/-/meta/${esc(m.id)}">${esc(m.pregunta)}</a></li>`).join('')}</ul>`
  const form = $('#meta-form'), input = $('#meta-q')
  const busca = () => {
    const q = norm(input.value)
    if (!q) return ($('#meta-res').innerHTML = '')
    const palabras = q.split(/[^\p{L}\d]+/u).filter((w) => w.length > 2 && !['como', 'que', 'una', 'los', 'las', 'del', 'por', 'quiero', 'entender', 'aprender', 'para'].includes(w))
    const metas = K.metas.filter((m) => m.palabras.some((p) => q.includes(norm(p))) || norm(m.pregunta).includes(q))
    const acts = K.entrada.filter((t) => palabras.some((w) => norm(t.pregunta + ' ' + t.idea).includes(w)))
    const ramas = K.areas.flatMap((a) => a.ramas).filter((r) => palabras.some((w) => norm(r.rama + ' ' + r.pregunta).includes(w)))
    const conceptos = D.indice
      .filter(([, n]) => n.includes(q) || palabras.some((w) => n.split(' ').some((x) => x.startsWith(w))))
      .sort(([a], [b]) => (C[a].dev === 'pendiente') - (C[b].dev === 'pendiente'))
      .slice(0, 12)
    $('#meta-res').innerHTML =
      (metas.length ? `<h2>Metas</h2><ul>${metas.map((m) => `<li><a href="#/-/meta/${esc(m.id)}"><strong>${esc(m.pregunta)}</strong></a></li>`).join('')}</ul>` : '') +
      (acts.length ? `<h2>Actividades</h2><ul>${acts.map((t) => `<li><a href="#/-/empezar/${t.paso}">${esc(t.pregunta)}</a> <span class="etiqueta e-actividad">Actividad lista</span></li>`).join('')}</ul>` : '') +
      (conceptos.length ? `<h2>Conceptos</h2><ul>${conceptos.map(([k]) => `<li>${enlace(k)} ${etiqueta(k)} <a class="contador" href="#/-/antes/${esc(k)}">¿qué necesito antes?</a></li>`).join('')}</ul>` : '') +
      (ramas.length ? `<h2>Ramas</h2><ul>${ramas.slice(0, 6).map((r) => `<li><a href="#/-/areas">${esc(r.rama)}</a> · ${esc(r.pregunta)}</li>`).join('')}</ul>` : '') ||
      `<p>No encontré nada con esas palabras. Prueba otra forma, por ejemplo «foto», «procesador» o «Transformer», o mira las <a href="#/-/areas">9 áreas</a>.</p>`
  }
  form.addEventListener('submit', (ev) => {
    ev.preventDefault()
    history.replaceState(null, '', '#/-/aprender/' + encodeURIComponent(input.value))
    busca()
  })
  input.focus()
  if (consulta) busca()
}

function meta(id, modo) {
  const m = K.metas.find((x) => x.id === id)
  if (!m) return aprender()
  cuerpo.classList.add('sin-margen')
  if (m.objetivo) origen.set({ id: m.objetivo, meta: m.id, t: m.pregunta })
  const elegido = m.modos?.find((x) => x.id === modo)
  articulo.innerHTML = `<div class="migas"><a href="#/-/aprender">aprender algo concreto</a> / ${esc(m.pregunta)}</div>
    <h1>${esc(m.pregunta)}</h1><p>${esc(m.intro)}</p>
    ${m.modos ? `<h2>¿Qué quieres conseguir?</h2><div class="puertas ancho">${m.modos.map((x) => `<a class="puerta ${x.id === modo ? 'elegida' : ''}" href="${x.ir ? url(x.ir) : `#/-/meta/${esc(m.id)}/${esc(x.id)}`}"><strong>${esc(x.t)}</strong><span>${esc(x.texto)}</span></a>`).join('')}</div>` : ''}
    ${elegido?.pasos ? `<h2>${esc(elegido.t)}: el camino</h2><ol class="pasos">${elegido.pasos.map((k) => `<li>${marca(k)} ${enlace(k)} ${etiqueta(k)}</li>`).join('')}</ol>
      <p class="contador">Cada paso usa el anterior. Si en alguno te falta algo, ábrelo y pulsa «¿Qué necesito antes?»; luego vuelves aquí con «← Volver».</p>` : ''}
    ${m.actividad ? `<p><a class="boton primario" href="#/-/empezar/${m.actividad}">Ir a la actividad ${m.actividad}</a> <a class="boton" href="#/-/empezar/1">Empezar por la 1</a></p>` : ''}
    ${m.objetivo && !m.modos ? `<p><a class="boton primario" href="#/-/antes/${esc(m.objetivo)}">Ver qué necesito antes</a> <a class="boton" href="${url(m.objetivo)}">Ir directo a ${esc(C[m.objetivo]?.t)}</a></p>` : ''}
    ${m.objetivo && m.modos ? `<p class="contador">También puedes ver <a href="#/-/antes/${esc(m.objetivo)}">todas las bases de ${esc(C[m.objetivo]?.t)}</a>.</p>` : ''}`
}

/* ---------- ¿Qué necesito antes? ---------- */
function antes(k) {
  const c = C[k]
  if (!c) return portada()
  cuerpo.classList.add('sin-margen')
  const o = origen.get()
  if (!o || o.id !== k) origen.set({ id: k, t: c.t })
  const { orden, necesita } = bases(k)
  const falta = orden.filter((x) => !hecho(x))
  const listo = (x) => (C[x]?.req || []).every((b) => hecho(b))
  const primero = falta.find(listo)
  const ya = orden.length - falta.length
  articulo.innerHTML = `<div class="migas">${enlace(k)} / bases</div>
    <h1>¿Qué necesito antes de ${esc(c.t)}?</h1>
    <p>${orden.length ? `Debajo de ${esc(c.t)} hay ${orden.length} conceptos. ${ya ? `Ya tienes ${ya} (leídos, demostrados o saltados por el diagnóstico); quedan <strong>${falta.length}</strong>.` : `Te faltan los ${falta.length}.`} Están en orden: cada uno llega después de lo que usa.` : `${esc(c.t)} no tiene bases: puedes empezar directamente.`}</p>
    ${primero ? `<p><a class="boton primario" href="${url(primero)}">Empezar por ${esc(C[primero].t)}</a> <a class="boton" href="${url(k)}">Volver a ${esc(c.t)}</a></p>` : `<p><a class="boton primario" href="${url(k)}">Ir a ${esc(c.t)}</a></p>`}
    ${falta.length ? `<div class="table-wrap ancho"><table class="rama bases-tabla"><thead><tr><td>#</td><td></td><td>Concepto</td><td>Desarrollo</td><td>Por qué hace falta</td><td>Módulo</td></tr></thead>
      ${falta.map((x, i) => `<tr class="${x === primero ? 'siguiente' : ''}"><td class="mono">${String(i + 1).padStart(2, '0')}</td><td>${marca(x)}</td><td>${enlace(x)}</td><td>${etiqueta(x)}</td>
        <td>lo usa ${necesita[x].slice(0, 2).map((y) => esc(C[y]?.t || y)).join(', ')}${necesita[x].length > 2 ? ` y ${necesita[x].length - 2} más` : ''}</td><td class="mono">${esc(moduloDe[x] || '')}</td></tr>`).join('')}</table></div>` : ''}
    <p class="contador">Las bases salen del campo <code>requiere</code> de cada ficha; en las pendientes, de la propuesta de Atlas 3. Son una hipótesis pedagógica: si una no hace falta para ninguna tarea concreta, corrígela en Obsidian.</p>`
}

/* ---------- Catálogo ---------- */
function roadmap() {
  cuerpo.classList.add('sin-margen')
  const activas = new Set(D.roadmap.activas || [])
  articulo.innerHTML = `<h1>Roadmap</h1>
    ${D.roadmap.introHtml || ''}
    ${D.roadmap.niveles.map((n) => `<section class="nivel"><h2>${esc(n.nivel)}</h2>${n.html || ''}
      <div class="table-wrap ancho"><table class="rama"><thead><tr><td>Módulo</td><td></td><td>Conceptos</td><td>Lecciones</td><td>Hechos</td><td>Bases</td></tr></thead>
      ${n.ramas.map((r) => {
        const m = M[r.modulo]
        return `<tr><td class="mono">${esc(r.modulo)}</td><td>${activas.has(r.rama) ? '▶ ' : ''}<a href="#/-/m/${esc(r.modulo)}">${esc(r.rama)}</a></td><td>${r.metas.length}</td>
          <td>${r.metas.filter((k) => C[k]?.dev === 'leccion').length}</td><td>${r.metas.filter(hecho).length}</td><td class="mono">${esc((m?.bases || []).join(' '))}</td></tr>`
      }).join('')}</table></div></section>`).join('')}`
}

function modulo(id) {
  const m = M[id]
  if (!m) return roadmap()
  cuerpo.classList.add('sin-margen')
  const nivel = K.niveles[m.nivel]
  const ramas = ramaDeModulo[id] || []
  const extra = D.roadmap.niveles.flatMap((n) => n.ramas).find((r) => r.modulo === id)?.metas.filter((k) => !m.conceptos.includes(k)) || []
  articulo.innerHTML = `<div class="migas"><a href="#/-/roadmap">roadmap</a> / nivel ${m.nivel} · ${esc(nivel.t)} / ${esc(id)}</div>
    <h1>${esc(m.t)}</h1>
    <dl class="ficha">
      <dt>módulo</dt><dd>${esc(id)} · nivel ${m.nivel} (${esc(nivel.t)})</dd>
      <dt>bases</dt><dd>${m.bases.length ? m.bases.map(enlaceModulo).join(', ') : 'ninguna: es un punto de entrada'}</dd>
      ${m.alguna.length ? `<dt>al menos una de</dt><dd>${m.alguna.map(enlaceModulo).join(', ')}</dd>` : ''}
      <dt>áreas</dt><dd>${ramas.map(([a, r]) => `${esc(a)} → ${esc(r)}`).join('<br>') || '—'}</dd>
      ${memoria.saltar.includes(id) ? '<dt>diagnóstico</dt><dd class="ok">superado: lo puedes saltar</dd>' : ''}
    </dl>
    <h2>Evidencia de salida</h2><p>${esc(m.evidencia)}</p>
    <h2>Conceptos</h2>
    <div class="table-wrap ancho"><table class="rama">${[...m.conceptos, ...extra].map((k, i) => `<tr><td class="mono">${String(i + 1).padStart(2, '0')}</td><td>${marca(k)}</td><td>${enlace(k)}</td><td>${etiqueta(k)}</td><td>${(C[k]?.req || []).filter((b) => moduloDe[b] !== id).map((b) => enlace(b)).join(', ')}</td></tr>`).join('')}</table></div>
    <p class="contador">La última columna muestra las bases que vienen de otros módulos.</p>
    <h2>Fuentes</h2>
    <ul>${m.fuentes.map((f) => `<li>${fuente(f)}${f === m.principal ? ' <strong>(principal)</strong>' : ''} <span class="contador">${esc(K.fuentes[f]?.tipo || '')} · ${esc(K.fuentes[f]?.idioma || '')}</span><br><small>${esc(K.fuentes[f]?.o || '')}</small></li>`).join('')}</ul>
    ${(K.cs2023[id] || []).length ? `<h2>Cobertura CS2023</h2><ul>${K.cs2023[id].map((u) => `<li><a href="${esc(u.url)}" target="_blank" rel="noreferrer">${esc(u.u)}</a> · ${esc(u.tema)} · <span class="${/parcial/i.test(u.estado) ? 'aviso' : ''}">${esc(u.estado)}</span>${u.falta ? `<br><small>Falta: ${esc(u.falta)}</small>` : ''}</li>`).join('')}</ul>` : ''}
    ${m.arxiv.length ? `<h2>Lecturas de investigación</h2><ul>${m.arxiv.filter((a) => K.arxiv[a]).map((a) => `<li><a href="${esc(K.arxiv[a].url)}" target="_blank" rel="noreferrer">${esc(K.arxiv[a].t)}</a> <span class="contador">${esc(a)} · ${esc(K.arxiv[a].estado)}</span><br><small>${esc(K.arxiv[a].pregunta)}</small></li>`).join('')}</ul>` : ''}`
}

function areas() {
  cuerpo.classList.add('sin-margen')
  articulo.innerHTML = `<h1>Nueve áreas, sesenta ramas</h1>
    <p>Un índice para elegir qué estudiar, no una secuencia obligatoria. Cada rama parte de una pregunta. Los módulos vinculados son puntos de partida.</p>
    ${K.areas.map((a, i) => `<section class="area"><h2 id="area-${i + 1}">${i + 1}. ${esc(a.area)}</h2>
      ${a.ramas.map((r) => `<div class="rama-area"><h3>${esc(r.rama)}</h3><p><strong>${esc(r.pregunta)}</strong></p>
        <p class="contador">${esc(r.progresion)}</p><p><em>Reto.</em> ${esc(r.reto)}</p>
        <p>${r.modulos.map(enlaceModulo).join(' · ')}</p>
        <p class="contador">Para explorar: ${r.fuentes.map(fuente).join(' · ')}</p></div>`).join('')}</section>`).join('')}`
}

function rutas() {
  cuerpo.classList.add('sin-margen')
  articulo.innerHTML = `<h1>Rutas</h1><p>Recorridos hacia una meta. Respetan las bases entre módulos, pero no son la única forma de llegar.</p>
    ${K.rutas.map((r) => `<section class="ruta"><h2>${esc(r.nombre)}</h2><p>${esc(r.descripcion)}</p>
      <p class="contador">Meta: ${r.objetivos.map(enlaceModulo).join(', ')}</p>
      <details><summary>${r.recorrido.length} módulos en orden</summary><ol>${r.recorrido.map((m) => `<li>${enlaceModulo(m)}</li>`).join('')}</ol>
      ${r.puentes.length ? `<p class="contador">Repasos puntuales de otros módulos: ${r.puentes.map((k) => enlace(k)).join(', ')}</p>` : ''}</details></section>`).join('')}`
}

/* ---------- Ficha de concepto ---------- */
const buscarFuera = (term) =>
  [['https://es.wikipedia.org/w/index.php?search=', 'Wikipedia'], ['https://en.wikipedia.org/w/index.php?search=', 'Wikipedia (en)'],
    ['https://www.youtube.com/results?search_query=', 'YouTube'], ['https://es.khanacademy.org/search?page_search_query=', 'Khan Academy'],
    ['https://openstax.org/search?q=', 'OpenStax'], ['https://scholar.google.com/scholar?q=', 'Scholar']]
    .map(([u, n]) => `<a href="${u}${encodeURIComponent(term)}" target="_blank" rel="noreferrer">${n}</a>`).join(' · ')
const obsidian = (c) => (D.vault ? `obsidian://open?path=${encodeURIComponent(D.vault.replace(/\/$/, '') + '/' + c.path)}` : null)
const lista = (ks) => (ks?.length ? `<ul>${ks.filter((k) => C[k]).map((k) => `<li>${marca(k)} ${enlace(k)}</li>`).join('')}</ul>` : '<p class="contador">—</p>')

function banner(k) {
  const o = origen.get()
  if (!o || o.id === k) return ''
  const destino = o.meta ? `#/-/meta/${esc(o.meta)}` : url(o.id)
  return `<div class="regreso" role="note">Estás preparando <strong>${esc(o.t)}</strong>. <a href="${destino}" class="volver">← Volver</a> · <a href="#/-/antes/${esc(o.id)}">ver las bases</a> · <button type="button" class="enlace" id="soltar">terminar</button></div>`
}

function concepto(k, ancla) {
  const c = C[k]
  cuerpo.classList.remove('sin-margen')
  const p = P[k]
  const m = moduloDe[k]
  const [, , est] = aprendizaje(k)
  const autor = { ia: 'esqueleto IA', propio: 'propio', importado: 'importado' }[c.aut] || c.aut || '—'
  const red = { borrador: '<span class="aviso">borrador · verificar con las fuentes</span>', 'sin-revisar': 'sin revisar', revisado: '<span class="ok">revisado</span>' }[c.red] || esc(c.red || '')
  const obs = obsidian(c)
  const pendiente = c.dev === 'pendiente'
  const mod = M[m]
  const acts = enActividad[k] || []
  articulo.innerHTML = `${banner(k)}
    <div class="migas"><a href="#/-/roadmap">roadmap</a> / ${mod ? `nivel ${mod.nivel} / <a href="#/-/m/${esc(m)}">${esc(m)} · ${esc(mod.t)}</a>` : esc(c.area || 'fuera del inventario')} / ${esc(k)}</div>
    <h1>${esc(c.t)} ${etiqueta(k)}</h1>
    <dl class="ficha">
      <dt>módulo</dt><dd>${mod ? enlaceModulo(m) + ` · nivel ${mod.nivel}` : '— fuera del inventario de Atlas 3'}</dd>
      <dt>estado</dt><dd>${est}${p?.repaso ? ` · repaso ${esc(p.repaso)}${p.vencido ? ' <span class="aviso">(vencido)</span>' : ''}` : ''}</dd>
      <dt>desarrollo</dt><dd>${desarrollo(k)[1]}${pendiente ? '' : ` · ${red} · ${esc(autor)}`}</dd>
      <dt>requiere</dt><dd>${c.req.length ? c.req.map((r) => enlace(r)).join(', ') : 'nada: es un punto de entrada'}</dd>
      <dt>archivo</dt><dd><code>${esc(c.path)}</code></dd>
    </dl>
    <p class="acciones"><a class="boton" href="#/-/antes/${esc(k)}">¿Qué necesito antes?</a>${acts.map((n) => ` <a class="boton" href="#/-/empezar/${n}">Actividad ${n}: ${esc(K.entrada[n - 1].pregunta)}</a>`).join('')}</p>
    ${pendiente ? pendienteHtml(mod, m) : `${c.prob && c.dev !== 'leccion' ? `<p><strong>Problema.</strong> ${esc(c.prob)}</p>` : ''}${c.html}${c.prueba && c.dev !== 'leccion' ? `<h2>Prueba de dominio</h2><p>${esc(c.prueba)}</p>` : ''}`}
    ${c.prop?.length ? `<h2>Bases propuestas por Atlas 3</h2><p>Atlas 3 propone otras bases: ${c.prop.map((r) => enlace(r)).join(', ')}. Sin revisar. Para decidir, pregúntate qué paso concreto no podrías hacer sin cada una.</p>` : ''}
    <h2 id="investigar">Investigar</h2>
    <p>${buscarFuera(c.t)}</p>
    <p>${obs ? `<a class="boton" href="${esc(obs)}">Abrir en Obsidian</a>` : ''}<span class="contador">Para marcar como leído: <code>leido: true</code> en la ficha. Para demostrarlo: <code>python3 estudio.py listo ${esc(k)} "tu evidencia"</code>.</span></p>`
  articulo.querySelector('#soltar')?.addEventListener('click', () => {
    origen.set(null)
    mostrar()
  })
  limpiar(articulo)
  margen.innerHTML = `
    <h3>Grafo local</h3>
    <canvas class="lienzo" aria-label="Grafo de relaciones de ${esc(c.t)}"></canvas>
    <div class="controles"><button data-prof="1" aria-pressed="true">1 salto</button><button data-prof="2" aria-pressed="false">2 saltos</button><a href="#/-/grafo" style="margin-left:auto">global ↗</a></div>
    <p class="leyenda">── requiere · ┄ otras relaciones · clic abre</p>
    <h3>Bases (requiere)</h3>${lista(c.req)}
    <h3>Lo usan</h3>${lista(c.usan)}
    ${c.rec?.length ? `<h3>Recomendado antes</h3>${lista(c.rec)}` : ''}
    ${[...(c.mec || []), ...(c.apl || []), ...(c.con || []), ...(c.par || [])].length ? `<h3>Relacionados</h3>${lista([...new Set([...(c.mec || []), ...(c.apl || []), ...(c.con || []), ...(c.par || [])])])}` : ''}
    ${c.links?.length ? `<h3>Enlazados en el texto</h3>${lista(c.links)}` : ''}`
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

function pendienteHtml(mod, m) {
  if (!mod) return ''
  const refs = [mod.principal, ...mod.fuentes.filter((f) => f !== mod.principal)].slice(0, 5)
  return `<div class="callout callout-todo"><strong>Pendiente de lección</strong>
      <p>Este concepto está en el inventario, con su lugar y sus bases, pero todavía no tiene explicación propia. Es una tarea de investigación: usa las fuentes del módulo, escribe en su ficha de Obsidian y, cuando tengas un resumen con citas, cambia <code>desarrollo</code> a <code>ficha</code>.</p></div>
    <h2>Dónde encaja</h2>
    <p>Forma parte de ${enlaceModulo(m)}. Evidencia de salida del módulo: ${esc(mod.evidencia)}</p>
    <h2>Fuentes de orientación</h2>
    <p class="contador">Fuentes del módulo, sin comprobar para este concepto concreto.</p>
    <ol>${refs.map((f) => `<li>${fuente(f)} <span class="contador">${esc(K.fuentes[f]?.tipo || '')} · ${esc(K.fuentes[f]?.idioma || '')}</span><br><small>${esc(K.fuentes[f]?.o || '')}</small></li>`).join('')}</ol>`
}

// Las secciones del cuaderno vacías no se muestran: la web presenta lo que ya escribiste.
function limpiar(raiz) {
  const viejo = [...raiz.querySelectorAll('details.callout')].find((d) => /Texto anterior/.test(d.querySelector('summary')?.textContent))
  viejo?.remove()
  for (const h of [...raiz.querySelectorAll('h2')]) {
    if (h.id === 'investigar') continue
    const resto = []
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) resto.push(n)
    const texto = resto
      .map((n) => (n.matches('.table-wrap, table') ? [...n.querySelectorAll('td')].map((x) => x.textContent).join('') : n.textContent))
      .join('')
      .trim()
    if (!texto || /^Añade aquí cada fuente/.test(texto)) {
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

/* ---------- Python ejecutable y ejercicios con pruebas ---------- */
document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('.py-run, .py-reset')
  if (!b) return
  const caja = b.closest('.py')
  const area = caja.querySelector('textarea')
  const sal = caja.querySelector('.py-salida')
  const est = caja.querySelector('.py-estado')
  if (b.classList.contains('py-reset')) {
    area.value = area.defaultValue
    sal.hidden = true
    est.textContent = ''
    return
  }
  b.disabled = true
  est.textContent = listo() ? 'Ejecutando…' : 'Cargando Python (la primera vez tarda unos segundos)…'
  const r = await ejecutar(area.value, caja.dataset.pruebas || '')
  b.disabled = false
  sal.hidden = false
  caja.classList.remove('py-ok', 'py-mal')
  const salida = (r.salida || '').trimEnd()
  if (r.estado === 'ok') {
    if (r.total) caja.classList.add('py-ok')
    est.textContent = r.total ? `✓ ${r.pasan} de ${r.total} pruebas pasan` : 'Hecho'
    sal.textContent = salida || (r.total ? 'Todas las pruebas pasan.' : '(sin salida: usa print para mostrar algo)')
  } else if (r.estado === 'falla') {
    caja.classList.add('py-mal')
    est.textContent = `${r.pasan} de ${r.total} pruebas pasan`
    sal.textContent = (salida ? salida + '\n\n' : '') + 'Falla: ' + r.error + '\nPrueba: ' + r.prueba
  } else if (r.estado === 'error') {
    caja.classList.add('py-mal')
    est.textContent = 'Error al ejecutar'
    sal.textContent = (salida ? salida + '\n\n' : '') + r.error
  } else if (r.estado === 'tiempo') {
    caja.classList.add('py-mal')
    est.textContent = 'Detenido'
    sal.textContent = 'Tardó demasiado y lo detuve. ¿Hay un bucle que nunca termina?'
  } else {
    est.textContent = 'Sin Python'
    sal.textContent = 'No pude cargar Python. Abre Atlas con «python3 estudio.py web» (funciona sin conexión) o conéctate a internet.'
  }
})

/* ---------- Grafos ---------- */
const colorNivel = (k) => {
  const nivel = M[moduloDe[k]]?.nivel
  return nivel ? colorDe((nivel - 1) * 3) : '#888'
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
  const ok = getComputedStyle(document.documentElement).getPropertyValue('--ok').trim()
  const nodos = [...ids].map((k) => ({
    id: k,
    label: C[k].t,
    r: 3 + Math.sqrt(grado[k] || 0) * (todas ? 1.2 : 1.8),
    color: C[k].dev === 'pendiente' ? '#9aa0a6' : colorNivel(k),
    marca: hecho(k) ? ok : null,
    grande: todas && (C[k].usan?.length || 0) >= 8,
  }))
  return { nodos, enlaces }
}
function global(todas) {
  cuerpo.classList.add('sin-margen')
  const ids = new Set(Object.keys(C).filter((k) => todas || C[k].dev !== 'pendiente'))
  articulo.innerHTML = `
    <h1>Grafo</h1>
    <div class="controles ancho">
      <button data-z="1.25">+</button><button data-z="0.8">−</button>
      <a href="#/-/grafo${todas ? '' : '/todo'}" class="boton">${todas ? 'Solo fichas escritas' : `Incluir los ${Object.values(C).filter((c) => c.dev === 'pendiente').length} pendientes`}</a>
      <span class="leyenda" style="margin-left:8px">${ids.size} conceptos · arrastra nodos · rueda para zoom · clic abre</span>
    </div>
    <canvas class="grafo-global ancho" aria-label="Grafo de conceptos"></canvas>
    <p class="leyenda ancho">${[1, 2, 3, 4].map((n) => `<span style="color:${colorDe((n - 1) * 3)}">●</span> nivel ${n} · ${esc(K.niveles[n].t)}`).join(' &nbsp; ')} &nbsp; <span style="color:#9aa0a6">●</span> pendiente</p>`
  const g = grafo(articulo.querySelector('canvas'), { ...armar(ids, true), alAbrir: ir, fuerza: 0.8 })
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
  articulo.innerHTML = `<h1>Índice A–Z</h1><p class="contador">${D.indice.length} conceptos. Los pendientes aparecen en gris.</p><div class="indice ancho">${Object.entries(grupos)
    .sort()
    .map(([l, ks]) => `<h3>${esc(l)}</h3>${ks.sort((a, b) => C[a].t.localeCompare(C[b].t)).map((k) => `<a href="${url(k)}" data-c="${esc(k)}" class="${C[k].dev === 'pendiente' ? 'tenue' : ''}">${esc(C[k].t)}</a>`).join('')}`)
    .join('')}</div>
    <details style="margin-top:30px"><summary class="contador">Licencias de terceros</summary><pre>${esc(D.licencias || '')}</pre></details>`
}

/* ---------- Router ---------- */
let actual = null
function mostrar() {
  actual?.destruir()
  actual = null
  margen.innerHTML = ''
  const r = ruta()
  const nav = { hoy: 'hoy', empezar: 'inicio', despues: 'inicio', diagnostico: 'inicio', aprender: 'inicio', meta: 'inicio', roadmap: 'roadmap', m: 'roadmap', antes: 'roadmap', areas: 'areas', rutas: 'areas', grafo: 'grafo', indice: 'indice' }
  const activo = r.vista ? nav[r.vista] : r.id ? 'roadmap' : 'inicio'
  for (const a of document.querySelectorAll('[data-nav]')) a.classList.toggle('activo', a.dataset.nav === activo)
  const vistas = {
    empezar: () => (r.arg ? actividad(r.arg) : actividades()),
    despues,
    diagnostico,
    hoy,
    aprender: () => aprender(r.arg),
    meta: () => meta(r.arg, r.extra),
    antes: () => antes(r.arg),
    roadmap,
    m: () => modulo(r.arg),
    areas,
    rutas,
    grafo: () => global(r.arg === 'todo'),
    indice,
  }
  if (r.vista && vistas[r.vista]) vistas[r.vista]()
  else if (C[r.id]) concepto(r.id, r.ancla)
  else portada()
  const h1 = articulo.querySelector('h1')
  document.title = (h1 ? h1.textContent.replace(/\s+/g, ' ').trim() + ' · ' : '') + 'Atlas'
  pintarArbol()
  arbol.querySelector('a.actual')?.scrollIntoView({ block: 'nearest' })
  if (!r.ancla) window.scrollTo(0, 0)
  if (!articulo.contains(document.activeElement)) articulo.focus({ preventScroll: true })
}
addEventListener('hashchange', mostrar)
$('#ver-arbol').addEventListener('click', () => {
  const abierto = document.body.classList.toggle('arbol-abierto')
  $('#ver-arbol').setAttribute('aria-expanded', abierto)
})
addEventListener('hashchange', () => document.body.classList.remove('arbol-abierto'))

/* ---------- Búsqueda rápida (barra superior) ---------- */
const q = $('#q'), res = $('#resultados')
let sel = 0
function resultados() {
  const t = norm(q.value.trim())
  if (!t) return (res.hidden = true)
  const hits = D.indice
    .filter(([, n]) => n.includes(t))
    .sort(([a], [b]) => (C[a].dev === 'pendiente') - (C[b].dev === 'pendiente') || norm(C[b].t).startsWith(t) - norm(C[a].t).startsWith(t) || C[a].t.localeCompare(C[b].t))
    .slice(0, 10)
  sel = 0
  res.innerHTML =
    hits.map(([k], i) => `<a href="${url(k)}" data-c="${esc(k)}" aria-selected="${i === 0}">${esc(C[k].t)}<small>${esc(desarrollo(k)[1])} · ${esc(moduloDe[k] ? M[moduloDe[k]].t : C[k].area || '')}</small></a>`).join('') +
    `<a href="#/-/aprender/${encodeURIComponent(q.value)}" data-meta="1" aria-selected="${!hits.length}">Buscar «${esc(q.value)}» como pregunta o meta →</a>`
  res.hidden = false
}
q.addEventListener('input', resultados)
q.addEventListener('keydown', (ev) => {
  const items = [...res.querySelectorAll('a')]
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
  const items = [...res.querySelectorAll('a')]
  const a = items.find((x) => x.getAttribute('aria-selected') === 'true') || items[0]
  if (a) location.hash = a.getAttribute('href')
  res.hidden = true
  q.value = ''
})
res.addEventListener('click', () => {
  res.hidden = true
  q.value = ''
})
addEventListener('keydown', (ev) => {
  if (ev.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
    ev.preventDefault()
    q.focus()
  }
})
document.addEventListener('click', (ev) => {
  if (!ev.target.closest('#resultados, #buscar')) res.hidden = true
})

/* ---------- Vistas previas al pasar sobre un enlace ---------- */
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
    pop.innerHTML = `<h4>${esc(c.t)}</h4><p class="contador">${esc(desarrollo(k)[1])} · ${esc(moduloDe[k] ? M[moduloDe[k]].t : c.area || '')} · ${aprendizaje(k)[2]}</p>
      <p>${esc(c.resumen || c.prob || (c.dev === 'pendiente' ? 'Pendiente de lección: tiene lugar y bases, todavía no explicación.' : 'Sin resumen todavía.'))}</p>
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
