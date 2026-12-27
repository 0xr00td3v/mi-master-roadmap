import {grafo, controles, colorDe} from './grafo.mjs'
import {tipos} from './vocabulario.mjs'
import {crearHistorial,botonesHistorial,controlesHistorial} from './historial-nodos.mjs'

export function pares(filas) {
  const grupos=new Map()
  for (const {a,b,r} of filas) {
    if (a===b) continue
    const k=[a,b].sort().join(':')
    const e=grupos.get(k)
    if (!e) grupos.set(k,{source:a,target:b,tipo:r==='menciona'?'rel':'req'})
    else if (r!=='menciona') {
      if (e.tipo==='rel') Object.assign(e,{source:a,target:b,tipo:'req'})
      else if (e.source!==a) e.ambos=true
    }
  }
  return [...grupos.values()]
}

export function redPersonal(pagina, indice, esc, vinculo) {
  const familias=[...new Set(Object.values(tipos).map(t=>t.familia))]
  pagina.innerHTML=`<section class="red">
    <div class="red-cabecera"><h1>Red de apuntes</h1>${botonesHistorial}</div><p><a href="#/-/red">Red del temario</a> · <a href="#/-/apuntes">Todos los apuntes</a></p>
    <div class="red-filtros">
    <label>Buscar en notas y contextos <input type="search"></label>
    <label>Perspectiva<select><option value="">Todas</option>${familias.map(f=>`<option>${esc(f)}</option>`).join('')}</select></label>
    <label><input type="checkbox" checked> Incluir menciones</label>
    <button type="button">Quitar selección</button></div>
    <p class="red-info"></p>
    <div class="red-diagrama"><canvas aria-label="Grafo de apuntes. La lista siguiente permite navegar con teclado."></canvas>
    <div><button aria-label="Acercar">+</button><button aria-label="Alejar">−</button></div></div>
    <details class="fisica"></details><p class="inspeccion" role="status"></p>
    <h2>Relaciones</h2><ol class="red-lista"></ol>
    <details><summary>Vocabulario</summary><dl>${Object.entries(tipos).map(([k,t])=>`<dt>${esc(k)} · ${esc(t.familia)}</dt><dd>${esc(t.definicion)}</dd>`).join('')}</dl></details>
    </section>`
  const $=s=>pagina.querySelector(s)
  const buscar=$('[type=search]'), filtro=$('select'), menciones=$('[type=checkbox]')
  let foco=new URLSearchParams(location.hash.split('?')[1]).get('id')
  let dibujo, anterior
  const historial=crearHistorial()
  historial.registrar(foco||'')
  const actualizarHistorial=controlesHistorial(pagina,historial,id=>{foco=id||null;pintar()})
  function elegir(id){foco=id;historial.registrar(id||'');actualizarHistorial();pintar()}
  function pintar() {
    if (!indice) return
    const notas=new Map(indice.notas.map(n=>[n.id,n]))
    if (!notas.has(foco)) foco=null
    const q=buscar.value.trim().toLowerCase()
    const coincide=id=>[notas.get(id).titulo,...notas.get(id).aliases].some(s=>s.toLowerCase().includes(q))
    const filas=indice.red.aristas.filter(e=>
      (!foco || e.a===foco || e.b===foco) && (!filtro.value || tipos[e.r].familia===filtro.value) &&
      (menciones.checked || e.r!=='menciona') && (coincide(e.a)||coincide(e.b)||e.contexto.toLowerCase().includes(q)))
    const ids=new Set(foco?[foco]:[])
    for (const e of filas) { ids.add(e.a);ids.add(e.b) }
    if (!foco&&!filtro.value) for (const id of notas.keys()) if (coincide(id)) ids.add(id)
    const visibles=new Set([...ids].slice(0,100))
    const enlaces=pares(filas.filter(e=>visibles.has(e.a)&&visibles.has(e.b)))
    const nodos=[...visibles].map(id=>({id,label:notas.get(id).titulo,r:id===foco?9:5,color:colorDe(id===foco?1:0)}))
    const detalle = id => {
      const elegida=notas.get(id||foco)
      const aristas=filas.filter(e=>id===e.a||id===e.b)
      $('.inspeccion').innerHTML=(elegida ? vinculo(elegida)+' · '+aristas.slice(0,4).map(e=>
        esc(e.a===id?tipos[e.r].directa:tipos[e.r].inversa)+' '+vinculo(notas.get(e.a===id?e.b:e.a))).join(' · ') :
        'Selecciona un nodo para consultar sus enlaces. Las flechas indican dirección y el trazo discontinuo, una mención.')
    }
    $('.red-info').textContent=`${nodos.length} de ${ids.size} notas visibles · ${filas.length} relaciones`
    const entrada=id=>`<button class="enfocar" data-id="${id}" title="Seleccionar nodo">◎</button> ${vinculo(notas.get(id))}`
    $('.red-lista').innerHTML=filas.map(e=>`<li>${entrada(e.a)} <em>${esc(tipos[e.r].directa)}</em> ${entrada(e.b)}${e.contexto?' — '+esc(e.contexto):''}</li>`).join('')
    const usados=new Set(filas.flatMap(e=>[e.a,e.b]))
    for (const id of ids) if (!usados.has(id)) $('.red-lista').insertAdjacentHTML('beforeend','<li>'+entrada(id)+'</li>')
    $('.red-lista').onclick=ev=>{if(ev.target.dataset.id)elegir(ev.target.dataset.id)}
    detalle(foco)
    const firma=JSON.stringify([nodos,enlaces])
    if (firma===anterior) return
    anterior=firma
    const inicial=dibujo?.estado()
    dibujo?.destruir()
    // Cada instancia posee sus eventos de puntero y su observador.
    const canvas=$('canvas').cloneNode()
    $('canvas').replaceWith(canvas)
    dibujo=grafo(canvas,{nodos,enlaces,inicial,alAbrir:elegir,alPasar:detalle,etiquetas:'todas'})
    const fisica=$('.fisica')
    const prefs=fisica.querySelector('form') && new FormData(fisica.querySelector('form'))
    const aplicar=controles(fisica,dibujo)
    if (prefs) {
      for (const [clave,valor] of prefs) fisica.querySelector('[name="'+clave+'"]').value=valor
      aplicar()
    }
    $('.red-diagrama button').onclick=()=>dibujo.zoom(1.3)
    $('.red-diagrama button:last-child').onclick=()=>dibujo.zoom(1/1.3)
  }
  buscar.oninput=filtro.onchange=menciones.onchange=pintar
  $('.red-filtros button').onclick=()=>elegir(null)
  pintar()
  return {actualizar(datos){indice=datos;pintar()},destruir(){dibujo?.destruir()}}
}
