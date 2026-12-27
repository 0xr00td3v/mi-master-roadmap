// Sesiones de investigación: se conservan rutas y posiciones, no copias de apuntes.
const CLAVE='atlas.espacios.v1', MAX_ESPACIOS=20, MAX_PESTANAS=40
const corta=(s,n=140)=>String(s||'').trim().slice(0,n)
const hashValido=s=>typeof s==='string'&&s.startsWith('#/')&&s.length<=6500
const pestana=(hash='#/',titulo='Computación')=>({hash,titulo,y:0})
const grupo=(nombre='Investigación')=>({nombre,activo:0,pestanas:[pestana()]})
export function restaurarEspacios(raw){
  try{
    const d=typeof raw==='string'?JSON.parse(raw):raw
    const grupos=d?.grupos?.slice(0,MAX_ESPACIOS).flatMap(g=>{
      const pestanas=g?.pestanas?.slice(0,MAX_PESTANAS).filter(t=>hashValido(t?.hash)).map(t=>({hash:t.hash,titulo:corta(t.titulo)||'Atlas',y:Number.isFinite(t.y)?Math.max(0,Math.min(1e7,t.y)):0}))
      return Array.isArray(pestanas)&&pestanas.length?[{nombre:corta(g.nombre,50)||'Investigación',pestanas,activo:Math.max(0,Math.min(pestanas.length-1,Number.isInteger(g.activo)?g.activo:0))}]:[]
    })
    if(grupos?.length)return {activo:Math.max(0,Math.min(grupos.length-1,Number.isInteger(d.activo)?d.activo:0)),grupos}
  }catch{}
  return {activo:0,grupos:[grupo()]}
}
export function montarEspacios(host,{navegar,titulo,rutaExterna}){
  let almacen;try{almacen=localStorage.getItem(CLAVE)}catch{}
  const d=restaurarEspacios(almacen), g=()=>d.grupos[d.activo], t=()=>g().pestanas[g().activo]
  let pendiente=false, temporizador, preparado=false
  const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(d))}catch{}}
  const normal=()=>hashValido(location.hash)?location.hash:'#/'
  function capturar(){if(preparado&&t().hash===normal())t().y=window.scrollY;guardar()}
  if(!location.hash&&almacen)history.replaceState(null,'',t().hash)
  else if(location.hash&&t().hash!==normal()){t().hash=normal();t().titulo=titulo(t().hash);t().y=0}
  host.innerHTML='<div class="espacios-barra"><label class="espacios-selector"><span>Espacio</span><select aria-label="Espacio de trabajo"></select></label><button type="button" data-accion="crear" title="Nuevo espacio" aria-label="Nuevo espacio">+</button><button type="button" data-accion="renombrar" title="Renombrar espacio" aria-label="Renombrar espacio">✎</button><button type="button" data-accion="borrar" title="Cerrar espacio" aria-label="Cerrar espacio">×</button><div class="espacios-derecha"><button type="button" data-accion="url" title="Abrir URL" aria-label="Abrir URL">↗ <span>Enlace</span></button></div></div><div class="espacios-pestanas"><div class="espacios-lista" role="tablist" aria-label="Pestañas de investigación"></div><button type="button" data-accion="nueva" aria-label="Nueva pestaña" title="Nueva pestaña">+</button></div><dialog class="espacios-dialogo"><form><h2></h2><label><span></span><input required maxlength="4096" autocomplete="off"></label><p role="status"></p><div><button type="button" data-cancelar>Cancelar</button><button type="submit">Aceptar</button></div></form></dialog>'
  const selector=host.querySelector('select'), lista=host.querySelector('.espacios-lista'), dialogo=host.querySelector('dialog')
  const campo=dialogo.querySelector('input'), aviso=dialogo.querySelector('[role=status]')
  let operacion
  function pintar(){
    selector.replaceChildren(...d.grupos.map((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=x.nombre;o.selected=i===d.activo;return o}))
    host.querySelector('[data-accion=crear]').disabled=d.grupos.length>=MAX_ESPACIOS
    host.querySelector('[data-accion=borrar]').disabled=d.grupos.length===1
    host.querySelector('[data-accion=nueva]').disabled=g().pestanas.length>=MAX_PESTANAS
    lista.replaceChildren(...g().pestanas.map((p,i)=>{
      const box=document.createElement('div');box.className='espacio-pestana';box.classList.toggle('activa',i===g().activo)
      const b=document.createElement('button');b.type='button';b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===g().activo));b.setAttribute('aria-controls','pagina');b.title=p.titulo;b.textContent=p.titulo
      const cerrar=document.createElement('button');cerrar.type='button';cerrar.dataset.cerrar=i;cerrar.title='Cerrar '+p.titulo;cerrar.setAttribute('aria-label',cerrar.title);cerrar.textContent='×'
      box.append(b,cerrar);return box
    }))
    const actual=lista.querySelector('.activa');if(actual){const x=actual.offsetLeft-lista.offsetLeft;if(x<lista.scrollLeft)lista.scrollLeft=x;else if(x+actual.offsetWidth>lista.scrollLeft+lista.clientWidth)lista.scrollLeft=x+actual.offsetWidth-lista.clientWidth}
    guardar()
  }
  function aplicar(){pendiente=true;pintar();if(normal()===t().hash)navegar();else location.hash=t().hash}
  function abrir(hash,nombre=titulo(hash),activar=true){
    if(!hashValido(hash))return false
    capturar()
    const existente=g().pestanas.findIndex(p=>p.hash===hash)
    if(existente>=0&&activar){g().activo=existente;aplicar();return true}
    if(g().pestanas.length>=MAX_PESTANAS){window.alert('El espacio tiene 40 pestañas. Cierra alguna antes de abrir otra.');return false}
    g().pestanas.push(pestana(hash,corta(nombre)||titulo(hash)))
    if(activar){g().activo=g().pestanas.length-1;aplicar()}else pintar()
    return true
  }
  function cerrar(i){
    capturar()
    const actual=g().activo
    g().pestanas.splice(i,1)
    if(!g().pestanas.length)g().pestanas.push(pestana())
    g().activo=i<actual?actual-1:Math.min(actual,g().pestanas.length-1)
    if(i===actual)aplicar();else pintar()
  }
  function preguntar(op,tituloDialogo,label,valor=''){
    operacion=op;dialogo.querySelector('h2').textContent=tituloDialogo;dialogo.querySelector('label span').textContent=label
    campo.value=valor;campo.maxLength=op==='url'?4096:50;aviso.textContent=''
    dialogo.showModal();campo.focus();campo.select()
  }
  dialogo.querySelector('[data-cancelar]').onclick=()=>dialogo.close()
  dialogo.querySelector('form').onsubmit=e=>{
    e.preventDefault();const valor=campo.value.trim()
    if(!valor){aviso.textContent='Introduce un valor.';return}
    if(operacion==='url'){const ruta=rutaExterna(valor);if(!ruta){aviso.textContent='Introduce una URL HTTPS o HTTP válida.';return}dialogo.close();abrir(ruta);return}
    capturar()
    if(operacion==='crear'&&d.grupos.length<MAX_ESPACIOS){d.grupos.push(grupo(valor));d.activo=d.grupos.length-1;dialogo.close();aplicar()}
    else if(operacion==='renombrar'){g().nombre=valor;dialogo.close();pintar()}
  }
  selector.onchange=()=>{capturar();d.activo=Number(selector.value);aplicar()}
  host.onclick=e=>{
    const el=e.target.closest('button');if(!el)return
    if(el.dataset.tab!==undefined){const i=Number(el.dataset.tab);if(i!==g().activo){capturar();g().activo=i;aplicar()}return}
    if(el.dataset.cerrar!==undefined){cerrar(Number(el.dataset.cerrar));return}
    switch(el.dataset.accion){
      case 'nueva':capturar();if(g().pestanas.length<MAX_PESTANAS){g().pestanas.push(pestana());g().activo=g().pestanas.length-1;aplicar()}break
      case 'crear':preguntar('crear','Nuevo espacio','Nombre');break
      case 'renombrar':preguntar('renombrar','Renombrar espacio','Nombre',g().nombre);break
      case 'borrar':if(d.grupos.length>1&&confirm('¿Cerrar el espacio «'+g().nombre+'» y sus pestañas? Tus apuntes no se eliminan.')){d.grupos.splice(d.activo,1);d.activo=Math.min(d.activo,d.grupos.length-1);aplicar()}break
      case 'url':preguntar('url','Abrir enlace','Dirección web');break
    }
  }
  addEventListener('scroll',()=>{if(!preparado||pendiente||t().hash!==normal())return;t().y=window.scrollY;clearTimeout(temporizador);temporizador=setTimeout(guardar,180)},{passive:true})
  addEventListener('pagehide',capturar)
  pintar()
  return {
    abrir,
    antes(){const hash=normal();if(t().hash!==hash){t().hash=hash;t().titulo=titulo(hash);t().y=0}const y=t().y;pendiente=true;return y},
    despues(y,nombre){t().titulo=corta(nombre)||titulo(t().hash);pintar();const tab=t();requestAnimationFrame(()=>{if(tab!==t())return;if(y>0)window.scrollTo(0,y);pendiente=false;preparado=true;guardar()})},
    // Algunas vistas cambian de centro sin desmontarse.
    actualizarRuta(hash){if(hashValido(hash)){t().hash=hash;t().titulo=titulo(hash);pintar()}},
    nombre(nombre){t().titulo=corta(nombre)||t().titulo;pintar()}
  }
}
