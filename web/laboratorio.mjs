export function laboratorio(panel,id,version,sincronizar) {
  const boton = document.createElement('button')
  boton.className = 'boton'
  boton.textContent = 'Laboratorio'
  panel.querySelector('article.nota').before(boton)
  boton.onclick = () => abrir('')
  const nota=panel.querySelector('article.nota')
  const etiquetas={grafica:'Gráfica',geometria:'Geometría',tres:'Superficie 3D',datos:'Datos',simbolo:'Cálculo simbólico',circuito:'Circuito'}
  for (const bloque of nota.querySelectorAll('pre > code.language-atlas-lab')) {
    let datos
    try { datos=JSON.parse(bloque.textContent) } catch { continue }
    if(!datos || !Object.hasOwn(etiquetas,datos.tipo) || typeof datos.valor!=='string') continue
    const acceso=boton.cloneNode()
    acceso.textContent=etiquetas[datos.tipo]+' · Abrir en el laboratorio'
    acceso.onclick=async()=>{
      const bytes=new TextEncoder().encode(datos.tipo+'\n'+datos.valor)
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
      abrir('bloque-'+Array.from(digest,b=>b.toString(16).padStart(2,'0')).join(''))
    }
    bloque.parentElement.replaceWith(acceso)
  }
  for (const enlace of nota.querySelectorAll('.adjunto[data-tipo="application/x-excalidraw"] a')) {
    if(!enlace.textContent.endsWith('.excalidraw')) continue
    const acceso=boton.cloneNode()
    acceso.textContent='Editar dibujo'
    acceso.onclick=()=>abrir(enlace.pathname.split('/').pop())
    enlace.after(acceso)
  }
  async function abrir(seleccion) {
    const disponible=await fetch('/lab/index.html',{method:'HEAD'}).catch(()=>null)
    if(!disponible?.ok) {
      boton.textContent='Prepara el laboratorio con npm run laboratorio --prefix web y reinicia Atlas'
      return
    }
    const dialog = document.createElement('dialog')
    dialog.className = 'taller'
    const marco = document.createElement('iframe')
    marco.title = 'Laboratorio del apunte'
    marco.src = '/lab/index.html?' + new URLSearchParams({id,version,seleccion})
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
