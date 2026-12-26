import {documentoDibujo,dibujo} from './experimentos.mjs'

function icono(nombre,trazo,accion) {
  const b=document.createElement('button')
  b.type='button'
  b.title=nombre
  b.setAttribute('aria-label',nombre)
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+trazo+'"/></svg>'
  b.onclick=accion
  return b
}

function figura(origen,tipo,etiqueta,leer,editar,signal) {
  const caja=document.createElement('span')
  caja.className='recurso-inline '+tipo
  const acciones=document.createElement('span')
  acciones.className='acciones-recurso'
  const ampliar=icono('Ampliar '+etiqueta,'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6M4 4l6 6m4 4 6 6m0-16-6 6m-4 4-6 6',()=>{
    if(document.fullscreenElement===caja) document.exitFullscreen()
    else if(caja.requestFullscreen) caja.requestFullscreen().catch(()=>caja.classList.toggle('grande'))
    else caja.classList.toggle('grande')
  })
  acciones.append(ampliar)
  if(editar) acciones.append(icono('Editar '+etiqueta,'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M4 16l4 4',async()=>{
    if(document.fullscreenElement===caja) await document.exitFullscreen()
    caja.classList.remove('grande')
    editar()
  }))
  const marco=document.createElement('iframe')
  marco.title=etiqueta
  marco.loading='lazy'
  marco.src='/lab/index.html?lectura'
  marco.onload=async()=>{
    let valor
    try{
      valor=await leer()
      if(signal.aborted) return
      const resultado=await marco.contentWindow.representar(tipo,tipo==='dibujo'?documentoDibujo(valor):valor)
      if(tipo==='dibujo'){
        const lienzo=document.createElement('canvas')
        lienzo.width=resultado.width
        lienzo.height=resultado.height
        lienzo.getContext('2d').drawImage(resultado,0,0)
        lienzo.setAttribute('aria-label','Dibujo de Excalidraw')
        marco.replaceWith(lienzo)
      }
    }catch{
      if(signal.aborted) return
      if(tipo==='dibujo' && valor){
        try { marco.replaceWith(dibujo(valor)); return } catch {}
      }
      marco.replaceWith('Vista no disponible · '+etiqueta)
    }
  }
  caja.append(marco,acciones)
  origen.replaceWith(caja)
}

export function laboratorio(panel,id,version,sincronizar,signal) {
  const boton = document.createElement('button')
  boton.className = 'boton'
  boton.textContent = 'Laboratorio'
  panel.querySelector('article.nota')?.before(boton)
  boton.onclick = () => abrir('')
  const nota=panel.querySelector('article.nota')||panel
  const etiquetas={mermaid:'Diagrama',grafica:'Gráfica',geometria:'Geometría',tres:'Superficie 3D',datos:'Datos',simbolo:'Cálculo simbólico',circuito:'Circuito'}
  const repeticiones=new Map()
  for (const bloque of nota.querySelectorAll('pre > code.language-atlas-lab,pre > code.language-mermaid')) {
    const mermaid=bloque.classList.contains('language-mermaid')
    let datos
    try { datos=mermaid?{tipo:'mermaid',valor:bloque.textContent.trimEnd()}:JSON.parse(bloque.textContent) }
    catch { bloque.parentElement.replaceWith('Recurso inválido'); continue }
    if(!datos || !Object.hasOwn(etiquetas,datos.tipo) || typeof datos.valor!=='string') {
      bloque.parentElement.replaceWith('Recurso incompatible')
      continue
    }
    const {tipo,valor}=datos
    const clave=tipo+'\n'+valor
    const orden=repeticiones.get(clave)||0
    repeticiones.set(clave,orden+1)
    figura(bloque.parentElement,tipo,etiquetas[tipo],()=>valor,async()=>{
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(clave)))
      abrir('bloque-'+Array.from(digest,b=>b.toString(16).padStart(2,'0')).join(''),orden)
    },signal)
  }
  for (const enlace of nota.querySelectorAll('.adjunto[data-tipo="application/x-excalidraw"] a')) {
    const src=enlace.href
    const editar=enlace.parentNode.dataset.editable==='true'?()=>abrir(enlace.pathname.split('/').pop()):null
    figura(enlace.parentNode,'dibujo','dibujo',async()=>{
      const r=await fetch(src,{signal})
      if(!r.ok) throw Error()
      return r.text()
    },editar,signal)
  }
  async function abrir(seleccion,orden=0) {
    const disponible=await fetch('/lab/index.html',{method:'HEAD'}).catch(()=>null)
    if(!disponible?.ok) {
      boton.textContent='Prepara el laboratorio con npm run laboratorio --prefix web y reinicia Atlas'
      return
    }
    const dialog = document.createElement('dialog')
    dialog.className = 'taller'
    const marco = document.createElement('iframe')
    marco.title = 'Laboratorio del apunte'
    marco.src = '/lab/index.html?' + new URLSearchParams({id,version,seleccion,orden,tema:document.documentElement.dataset.tema})
    dialog.append(marco)
    document.body.append(dialog)
    function mensaje(e) {
      if (e.source !== marco.contentWindow || e.origin !== location.origin) return
      if (e.data === 'guardado' || e.data === 'cerrar') dialog.close()
    }
    window.addEventListener('message', mensaje)
    dialog.oncancel = e => {
      if (!confirm('¿Cerrar el laboratorio y descartar los cambios sin guardar?')) e.preventDefault()
    }
    dialog.onclose = () => {
      window.removeEventListener('message',mensaje)
      dialog.remove()
      sincronizar()
    }
    dialog.showModal()
  }
}
