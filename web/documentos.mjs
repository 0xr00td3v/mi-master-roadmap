import { laboratorio } from './laboratorio.mjs'
import { cobertura } from './cobertura.mjs'
import {redPersonal} from './red-personal.mjs'
import { activar } from './experimentos.mjs'
import { tipos } from './vocabulario.mjs'
const url = id => '#/-/nota?id=' + encodeURIComponent(id)
const api = async (ruta, signal) => {
  const respuesta = await fetch('/api/' + ruta, {
    signal, cache:'no-store', headers:{'X-Atlas':'local'}
  })
  if (!respuesta.ok) throw new Error('Lectura no disponible')
  return respuesta.json()
}

export function documentos({T, N, esc, enlace, actualizar}) {
  let indice, peticion, busqueda, ocupado = false
  const porTema = new Map()
  const menu = document.createElement('a')
  menu.href = '#/-/apuntes'
  menu.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4m3-10h7m-7 4h5"/></svg><span>Apuntes</span><small hidden></small>'
  const [,tituloMenu,contador]=menu.children
  document.querySelector('#accesos').append(menu)
  const vinculo = n => `<a href="${url(n.id)}">${esc(n.titulo)}</a>`
  const abrir = n => 'obsidian://open?' + new URLSearchParams({
    vault:indice.vault, file:'notas/' + n.ruta
  }).toString().replaceAll('+','%20')

  async function sincronizar() {
    if (ocupado || document.hidden) return
    ocupado = true
    try {
      const v = await api('version')
      if (indice?.catalogo && v.catalogo !== indice.catalogo) {
        menu.title = 'Catálogo actualizado. Recarga para ver los cambios de la aplicación.'
        menu.dataset.cambio = 'true'
      }
      if (indice?.version === v.version && indice.catalogo === v.catalogo) return
      indice = await api('indice')
      porTema.clear()
      for (const k of Object.keys(N)) delete N[k]
      for (const n of indice.notas) {
        for (const k of n.temas) {
          if (!Object.hasOwn(T,k)) continue
          if (!porTema.has(k)) porTema.set(k, [])
          porTema.get(k).push(n)
          N[k] = porTema.get(k).length === 1 ? n : {estado:'anotado'}
        }
      }
      contador.textContent = String(indice.notas.length)
      contador.hidden = false
      tituloMenu.textContent = 'Apuntes' + (indice.errores.length ? ' · Revisar' : '')
      if (menu.dataset.cambio) tituloMenu.textContent += ' · Recargar catálogo'
      actualizar(indice)
    } catch {
      if (indice) indice.version = null
      contador.hidden = true
      tituloMenu.textContent = 'Apuntes · Sin sincronizar'
    } finally {
      ocupado = false
    }
  }
  setInterval(sincronizar, 2000)
  window.addEventListener('focus', sincronizar)
  document.addEventListener('visibilitychange', sincronizar)

  function lista(pagina) {
    const filtro = pagina.querySelector('#filtrar-notas')
    const valor = filtro?.value || ''
    const activo = document.activeElement === filtro
    const texto = pagina.querySelector('#texto-notas')?.checked
    pagina.innerHTML = `<section class="apuntes">
      <header class="apuntes-cabecera"><h1>Apuntes</h1><p class="en">Documentos locales de Obsidian</p>
        <nav aria-label="Explorar apuntes" class="accesos-inicio"><a href="#/-/red?personal=1">Red de apuntes</a><a href="#/-/cobertura">Cobertura académica</a></nav>
      </header>
      ${!indice ? '<p role="status">Cargando apuntes…</p>' : `
        ${indice.errores.map(e => '<p role="alert">'+esc(e)+'</p>').join('')}
        <div class="apuntes-filtros">
          <div class="apuntes-busqueda"><label for="filtrar-notas">Filtrar por título, alias o ruta</label>
            <input id="filtrar-notas" type="search" placeholder="Buscar apuntes…" autocomplete="off" maxlength="256"></div>
          <label class="apuntes-contenido"><input type="checkbox" id="texto-notas"> Incluir contenido</label>
        </div>
        <p class="apuntes-estado" role="status"></p><ul class="apuntes-lista" aria-label="Apuntes disponibles"></ul>
      `}
    </section>`
    if (!indice) return
    const input = pagina.querySelector('#filtrar-notas')
    input.value = valor
    const incluir = pagina.querySelector('#texto-notas')
    incluir.checked = !!texto
    const estado = pagina.querySelector('[role="status"]')
    const lista = pagina.querySelector('ul')
    const pintar = filas => {
      lista.innerHTML = filas.map((n,i) =>
        `<li><a class="apunte-fila" href="${url(n.id)}" aria-labelledby="apunte-titulo-${i}" aria-describedby="apunte-ruta-${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></svg><span><strong id="apunte-titulo-${i}">${esc(n.titulo)}</strong><small id="apunte-ruta-${i}">${esc(n.ruta)}</small></span></a></li>`).join('')
      estado.textContent = filas.length === 0 ? (indice.notas.length ? 'Sin coincidencias.' : 'Aún no hay apuntes.') :
        `${filas.length.toLocaleString('es-ES')} ${filas.length===1?'apunte':'apuntes'}${filas.length!==indice.notas.length?' de '+indice.notas.length.toLocaleString('es-ES'):''}`
    }
    input.oninput = incluir.onchange = () => {
      busqueda?.abort()
      const q = input.value.trim().toLocaleLowerCase()
      const coincide = n => [n.titulo,n.ruta,...n.aliases].some(x=>x.toLocaleLowerCase().includes(q))
      pintar(indice.notas.filter(coincide))
      if (!incluir.checked || q.length < 2) return
      const controller = busqueda = new AbortController()
      const signal = controller.signal
      setTimeout(async () => {
        if (signal.aborted || !lista.isConnected) return
        try {
          const r = await fetch('/api/buscar', {method:'POST', signal, cache:'no-store',
            headers:{'X-Atlas':'local','Content-Type':'application/json'},body:JSON.stringify(q)})
          if (!r.ok) throw new Error()
          const datos = await r.json()
          if (signal.aborted || datos.version !== indice.version) return
          const ids = new Set(datos.ids)
          pintar(indice.notas.filter(n=>coincide(n) || ids.has(n.id)))
        } catch {
          if (!signal.aborted) estado.textContent = 'No se pudo consultar el texto.'
        }
      },300)
    }
    input.oninput()
    if (activo) input.focus({preventScroll:true})
  }

  function conexiones(n) {
    const filas = indice.red.aristas.filter(e=>e.a===n.id || e.b===n.id).map(e=>{
      const directa=e.a===n.id
      const otra=indice.notas.find(x=>x.id===(directa?e.b:e.a))
      const tipo=tipos[e.r]
      return `<li><span title="${esc(tipo.definicion)}">${esc(directa?tipo.directa:tipo.inversa)}</span> · ${vinculo(otra)}${e.contexto?' — '+esc(e.contexto):''}</li>`
    })
    const avisos=indice.red.avisos.filter(a=>a.id===n.id).map(a=>'<li>'+esc(a.mensaje)+'</li>')
    return '<p><a href="#/-/red?personal=1&id='+n.id+'">Explorar conexiones</a></p>' + (filas.length?'<h2>Relaciones y enlaces entrantes</h2><ul>'+filas.join('')+'</ul>':'') +
      (avisos.length?'<details open><summary>Por revisar</summary><ul>'+avisos.join('')+'</ul></details>':'')
  }

  async function incluir(panel, camino, signal, limite) {
    for (const a of panel.querySelectorAll('a[data-incluir]')) {
      const parametros = new URLSearchParams(a.hash.split('?')[1])
      const id=parametros.get('id')
      if (camino.includes(id) || camino.length>3 || limite.restantes--<=0) {
        a.after(' · Inclusión limitada')
        continue
      }
      try {
        const datos=await api('notas/'+encodeURIComponent(id), signal)
        if (signal.aborted || datos.version!==indice.version) return
        const bloque=document.createElement('blockquote')
        bloque.className='nota'
        bloque.innerHTML=datos.html
        const seccion=parametros.get('seccion')
        if (seccion) {
          const cabeceras=[...bloque.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(e=>e.textContent===seccion)
          if (cabeceras.length!==1) throw Error()
          const inicio=cabeceras[0]
          let fin=inicio.nextElementSibling
          while (fin && (!/^H[1-6]$/.test(fin.tagName) || fin.tagName>inicio.tagName)) fin=fin.nextElementSibling
          const rango=document.createRange()
          rango.selectNodeContents(bloque)
          rango.setStartBefore(inicio)
          if (fin) rango.setEndBefore(fin)
          bloque.replaceChildren(rango.cloneContents())
        }
        a.after(bloque)
        activar(bloque, signal)
        laboratorio(bloque,id,datos.version,sincronizar,signal)
        await incluir(bloque,[...camino,id],signal,limite)
      } catch { if (!signal.aborted) a.after(' · Inclusión no disponible') }
    }
  }

  async function ver(panel, tema, plantilla, cambio=false) {
    peticion?.abort()
    if (!panel || !indice) return
    const params = new URLSearchParams(location.hash.split('?')[1])
    const notas = tema ? porTema.get(tema) || [] : indice.notas.filter(x => x.id === params.get('id'))
    // Los apuntes existentes son protagonistas; la acción de crear queda al final.
    if (tema && panel.classList.contains('lector-tema')) {
      const cabecera=panel.parentElement.querySelector('.tema-cabecera')
      if (notas.length && cabecera.nextElementSibling!==panel) cabecera.after(panel)
      else if(!notas.length && panel.parentElement.lastElementChild!==panel) panel.parentElement.append(panel)
    }
    if (!notas.length) {
      if (!tema) {
        document.title = 'Apuntes · Enciclopedia del conocimiento computacional'
        panel.textContent = 'Apunte no disponible. Revisa el índice de apuntes.'
        return
      }
      const ruta = tema + '.md'
      if (indice.errores.length || indice.notas.some(x=>x.ruta === ruta)) {
        panel.innerHTML = '<a href="#/-/apuntes">Revisar apuntes antes de crear otro</a>'
        return
      }
      const u = new URLSearchParams({vault:indice.vault,file:'notas/'+ruta,content:plantilla(tema)})
      panel.innerHTML = `<p><a class="boton" href="obsidian://new?${esc(u.toString().replaceAll('+','%20'))}">Crear mi nota en Obsidian</a></p>`
      return
    }
    if (notas.length > 1) {
      panel.innerHTML = '<h2>Apuntes</h2><ul>' + notas.map(n=>'<li>'+vinculo(n)+'</li>').join('') + '</ul>'
      return
    }
    const n = notas[0]
    const controller = peticion = new AbortController()
    try {
      const datos = await api('notas/'+n.id, controller.signal)
      if (controller.signal.aborted || !panel.isConnected) return
      if (datos.version !== indice.version) {
        indice.version = null
        return
      }
      const html = datos.html
      const temas = n.temas.filter(k=>Object.hasOwn(T,k)).map(k=>enlace(k)).join(' · ')
      const y = scrollY
      panel.innerHTML = (tema ? '<p class="en">Apunte · '+vinculo(n)+'</p>' :
        '<h1>'+esc(n.titulo)+'</h1><p class="en">'+temas+'</p>') +
        '<article class="nota md">'+html+'</article><p><a class="boton" href="'+esc(abrir(n))+'">Abrir mi nota en Obsidian</a></p>'
      panel.insertAdjacentHTML('beforeend',conexiones(n))
      activar(panel,controller.signal)
      laboratorio(panel,n.id,datos.version,sincronizar,controller.signal)
      incluir(panel,[n.id],controller.signal,{restantes:12})
      if (!tema) document.title = n.titulo + ' · Enciclopedia del conocimiento computacional'
      const seccion = params.get('seccion')
      if (cambio && !seccion) scrollTo(0,y)
      else if (seccion) {
        const destinos = [...panel.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h=>h.textContent===seccion)
        if (destinos.length === 1) destinos[0].scrollIntoView()
        else panel.insertAdjacentHTML('afterbegin','<p role="status">Encabezado ambiguo o ausente.</p>')
      }
    } catch {
      if (!controller.signal.aborted) {
        panel.textContent = 'Apunte no disponible. Reintentando la lectura.'
        indice.version = null
      }
    }
  }
  return {sincronizar, lista, ver, cobertura:pagina=>cobertura(pagina,esc,vinculo,indice), red:pagina=>redPersonal(pagina,indice,esc,vinculo), cancelar:()=>{ peticion?.abort(); busqueda?.abort() }}
}
