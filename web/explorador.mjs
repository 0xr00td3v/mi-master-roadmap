import { grafo, controles } from './grafo.mjs'
import { colorRama } from './ramas.mjs'
import { ejeDe } from './jerarquia.mjs'
import { indexar, explorar, ordenar } from './red.mjs'
import { historialDe, botonesHistorial, controlesHistorial } from './historial-nodos.mjs'

let indice
const modos = {
  global: 'Relaciones entre áreas', local: 'Entorno local', bases: 'Prerrequisitos',
  usos: 'Aplicaciones', cruces: 'Entre disciplinas', historia: 'Historia y origen'
}

export function explorador(pagina, D, AREA, esc, norm, enlace) {
  const { temas: T, fuentes: F, red } = D
  indice ??= indexar(T, red.aristas)
  const q = new URLSearchParams(location.hash.split('?')[1])
  const valido = (obj, campo) => q.has(campo) && Object.hasOwn(obj, q.get(campo)) ? q.get(campo) : ''
  const vista = valido(modos, 'vista') || (q.has('tema') ? 'local' : 'global')
  const global = vista === 'global'
  const tema = valido(T, 'tema') || (vista === 'historia' ? 'alan-turing' : 'autoatencion')
  const area = valido(AREA, 'area'), nivel = valido(D.niveles, 'nivel')
  const profundidad = [1,2,3,4,5].find(i => i === Number(q.get('saltos'))) || 1
  const sugeridas = q.get('sugeridas') === '1'
  const estado = { tema, vista, area, nivel, profundidad, sugeridas }
  const ejes=T[D.raiz].h
  const eje=global && ejes.includes(q.get('eje')) ? q.get('eje') : ''
  const categoria=k=>ejeDe(T,D.raiz,k)
  const oscuro=['noche','oled'].includes(document.documentElement.dataset.tema)
  const color=k=>colorRama(categoria(k),oscuro)
  const filas = explorar(indice, estado).filter(e=>!eje || categoria(e.a)===eje || categoria(e.b)===eje)
  const url = cambios => '#/-/red?' + new URLSearchParams({
    tema, vista, area, nivel, eje, saltos: profundidad, sugeridas: Number(sugeridas), ...cambios
  }).toString()
  const centrar = k => url({ tema: k, vista: 'local', area: '', nivel: '', eje:'', saltos: 1 })
  const nombre = k => T[k].k === 'area' ? (T[k].orden_area || T[k].a) + ' · ' + T[k].t : T[k].t
  const foco = k => `<a href="${centrar(k)}" title="Centrar en ${esc(k)}">${esc(nombre(k))}</a>`
  const fuente = id => `<a href="${esc(F[id].u)}" target="_blank" rel="noreferrer">${esc(F[id].t)}</a>`
  const control = (id, label, opciones, valor) => `<label>${label}
    <select data-campo="${id}">${opciones.map(([v, t]) => `<option value="${v}" ${v === valor ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`
  const todos = D.orden.filter(k=>T[k].k==='area').map(k=>[T[k].a,nombre(k)])
  const ruta = ordenar(indice, tema, sugeridas)
  const estricta = new Set(ordenar(indice, tema, false))
  const pasos = ruta.map(k => `<li>${foco(k)} ${estricta.has(k) ? '' : '<small>opcional</small>'}</li>`)
  let nivelActual = tema
  while (nivelActual && T[nivelActual].k !== 'nivel') nivelActual = T[nivelActual].p
  const bloque = nivelActual ? T[nivelActual].p : tema
  const final = T[bloque].h.find(k => T[k].n === 5)
  const contexto = [T[tema].p, AREA[T[tema].a]].filter(k => k && k !== tema)
  const progresion = final ? url({ tema: final, vista: 'bases', area: '', nivel: '', sugeridas: 1, saltos: 4 }) : ''
  const muestras = vista === 'historia' ? ['alan-turing','claude-shannon','transformer'] :
    ['transformer','paginacion-por-demanda','http-200-ok','teorema-de-bayes']
  const ejemplos = muestras.filter(k => T[k]).map(k =>
    `<a href="${url({ tema:k, vista:global ? 'local' : vista, area:'', nivel:'' })}">${esc(nombre(k))}</a>`)
  pagina.innerHTML = `<section class="red">
    <div class="red-cabecera"><h1>Red de conocimiento</h1>${botonesHistorial}</div>
    <nav class="mapa-modos" aria-label="Modo de gráfico">
      <a href="#/-/red?vista=jerarquica${global?'':'&tema='+encodeURIComponent(tema)}">Jerarquía</a>
      <a href="#/-/red?vista=global" aria-current="page">Relaciones libres</a>
    </nav>
    ${document.body.dataset.local ? '<p><a href="#/-/red?personal=1">Explorar la red de apuntes</a></p>' : ''}
    <form class="red-busca"><input type="search" aria-label="Centrar en un tema" placeholder="Buscar por tema, nombre en inglés o identificador…" autocomplete="off">
    <div aria-live="polite"></div></form>
    <div class="red-filtros">
    ${control('vista','Vista',Object.entries(modos),vista)}
    ${control('area','Área',[['','Todas'], ...todos],area)}
    ${global ? control('eje','Categoría',[['','Todas'], ...ejes.map(k=>[k,T[k].t])],eje) : ''}
    ${global ? '' : control('nivel','Nivel',[['','Todos'], ...Object.entries(D.niveles)],nivel)
      + control('saltos','Saltos',[1,2,3,4,5].map(x => [x,x]),profundidad)}
    ${['bases','usos'].includes(vista) ? `<label><input type="checkbox" ${sugeridas ? 'checked' : ''}> Incluir sugerencias</label>` : ''}
    </div>
    <p class="red-pistas">Explorar · ${ejemplos.join(' · ')}</p>
     ${global ? '<h2>Relaciones entre áreas</h2><p class="red-info">La posición responde a las conexiones; el color indica la categoría principal de cada área.</p>' : `<h2>${esc(nombre(tema))}</h2>
    <p>${enlace(tema,'Abrir en el temario')} · ${[...new Set(contexto)].map(foco).join(' · ')} · <a href="${url({vista:'bases',area:'',nivel:''})}">Ver requisitos</a>
    ${progresion ? ` · <a href="${progresion}">Del nivel básico a investigación · ${esc(nombre(bloque))}</a>` : ''}</p>`}
    ${vista === 'bases' ? `<h3>Orden de estudio completo</h3>
    ${ruta.length > 1 ? `<ol class="red-pasos">${pasos.join('')}</ol><small>Incluye el destino. Los filtros del mapa no recortan este orden.</small>` :
      '<p>Sin requisitos registrados para este tema. Puedes consultar su área o su nivel.</p>'}` : ''}
    <h3>${filas.length} relaciones ${area || eje || (!global && nivel) ? `· <a href="${url({area:'',nivel:'',eje:''})}">Quitar filtros</a>` : ''}</h3>
    <ul class="red-leyenda" aria-label="Colores de categorías">${ejes.map(k=>`<li style="--tono:${colorRama(k,oscuro)}"><span aria-hidden="true"></span>${esc(T[k].t)}</li>`).join('')}</ul>
    <div class="red-diagrama" hidden><canvas aria-label="Red interactiva. Todas las relaciones figuran en la lista siguiente."></canvas>
      <div><button aria-label="Acercar">+</button><button aria-label="Alejar">−</button></div></div>
    <details class="fisica" hidden></details><p class="red-info"></p>
    <ol class="red-lista"></ol><button class="red-mas" hidden>Ver más relaciones</button></section>`

  const $ = s => pagina.querySelector(s)
  const historial=historialDe('red')
  historial.registrar(location.hash)
  controlesHistorial(pagina,historial,hash=>{location.hash=hash})
  for (const sel of pagina.querySelectorAll('[data-campo]')) {
    sel.onchange = () => { location.hash = url({ [sel.dataset.campo]: sel.value }) }
  }
  const check = $('input[type=checkbox]')
  if (check) check.onchange = () => { location.hash = url({ sugeridas: Number(check.checked) }) }
  const buscador = $('.red-busca'), resultados = buscador.querySelector('div')
  buscador.oninput = () => {
    const texto = norm(buscador.querySelector('input').value.trim())
    const hits = texto ? D.orden.filter(k => norm(nombre(k)+' '+T[k].en+' '+k).includes(texto)) : []
    const exacto = k => k === texto || norm(T[k].t) === texto
    hits.sort((a,b) => Number(exacto(b)) - Number(exacto(a)))
    resultados.innerHTML = hits.slice(0,12).map(k => `<div>${foco(k)} <small>${esc(k)}</small></div>`).join('') ||
      (texto ? 'Sin coincidencias' : '')
  }
  buscador.onsubmit = ev => { ev.preventDefault(); resultados.querySelector('a')?.click() }
  let pos = 0
  function siguiente() {
    const tramo = filas.slice(pos, pos + 60)
    $('.red-lista').insertAdjacentHTML('beforeend', tramo.map(({a,r,b,inversa,origen,salto}) =>
      `<li>${foco(a)} <em>${esc(red.tipos[r][Number(inversa)])}</em> ${T[b] ? foco(b) : fuente(b.slice(1))}
      <small>${global ? '' : 'Salto '+salto+' · '}${F[origen] ? fuente(origen) : esc(origen)}</small></li>`).join(''))
    pos += tramo.length
    $('.red-mas').hidden = pos >= filas.length
  }
  siguiente()
  $('.red-mas').onclick = siguiente
  const ids = new Set(), enlaces = []
  for (const { a, b, inversa, r } of filas) {
    if (!T[b] || ids.size >= 100 && (!ids.has(a) || !ids.has(b))) continue
    ids.add(a); ids.add(b)
    const simetrica = ['alternativa','comparte','contexto'].includes(r)
    enlaces.push({ source: inversa ? b : a, target: inversa ? a : b, tipo: simetrica ? 'rel' : 'req' })
  }
  $('.red-info').textContent = !filas.length ? 'Sin relaciones registradas para esta selección.' :
    !ids.size ? 'Referencias directas del catálogo.' :
    `${ids.size} nodos dibujados de un máximo de 100. Las flechas siguen el sentido original de cada relación. Los trazos discontinuos indican relaciones simétricas. Selecciona un nodo para centrarlo. La lista incluye también las fuentes.`
  if (!ids.size) return null
  $('.red-diagrama').hidden = false
  const nodos = [...ids].map(id => ({
    id, label: global ? T[id].t : nombre(id), r: !global && id === tema ? 9 : 5,
    color: color(id)
  }))
  const dibujo = grafo($('canvas'), { nodos, enlaces, centro: !global && ids.has(tema) ? tema : null,
    etiquetas: ids.size <= 12 ? 'todas' : 'auto', alAbrir: id => { location.hash = centrar(id) } })
  $('.red-diagrama button').onclick = () => dibujo.zoom(1.4)
  $('.red-diagrama button:last-child').onclick = () => dibujo.zoom(1/1.4)
  $('.fisica').hidden = false
  controles($('.fisica'), dibujo)
  return dibujo
}
