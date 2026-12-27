// Espacios privados, pestañas persistentes y ramas de navegación.
const CLAVE='atlas.espacios.v1', MAX_ESPACIOS=20, MAX_PESTANAS=100, MAX_FAVORITOS=200
const corta=(s,n=140)=>String(s||'').trim().slice(0,n)
const hashValido=s=>typeof s==='string'&&s.startsWith('#/')&&s.length<=6500
const nuevoId=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)
const pestana=(hash='#/',titulo='Computación',padre=null,vacia=false)=>({id:nuevoId(),hash,titulo,y:0,padre,fijada:false,plegada:false,vacia})
const grupo=(nombre='Investigación')=>({nombre,activo:0,pestanas:[pestana('#/','Computación',null,true)],carpetas:[],cerradas:[]})
export function claveRuta(hash){
  if(!hash.startsWith('#/-/visor?'))return hash
  const q=new URLSearchParams(hash.split('?')[1]);for(const k of ['pagina','zoom','nombre','lector'])q.delete(k)
  return '#/-/visor?'+q.toString()
}
const contexto=hash=>hash.startsWith('#/-/')?hash.split('?')[0]:hash
const descendientes=(g,id)=>{
  const vistos=new Set([id]);let cambio=true
  while(cambio){cambio=false;for(const n of [...g.pestanas,...g.carpetas])if(vistos.has(n.padre)&&!vistos.has(n.id)){vistos.add(n.id);cambio=true}}
  return vistos
}
function sinCiclos(g){
  const nodos=[...g.pestanas,...g.carpetas],mapa=new Map(nodos.map(n=>[n.id,n]))
  for(const n of nodos){const vistos=new Set([n.id]);let p=n.padre
    while(p){if(!mapa.has(p)||vistos.has(p)){n.padre=null;break}vistos.add(p);p=mapa.get(p).padre}
  }
}
export function restaurarEspacios(raw){
  try{
    const d=typeof raw==='string'?JSON.parse(raw):raw
    const grupos=d?.grupos?.slice(0,MAX_ESPACIOS).flatMap(g=>{
      const ids=new Set(),id=(s,i)=>{const v=typeof s==='string'&&s.length<=100&&!ids.has(s)?s:'n-'+i+'-'+nuevoId();ids.add(v);return v}
      const limpiar=(t,i)=>({id:id(t.id,i),hash:t.hash,titulo:corta(t.titulo)||'Atlas',y:Number.isFinite(t.y)?Math.max(0,Math.min(1e7,t.y)):0,padre:typeof t.padre==='string'?t.padre:null,fijada:!!t.fijada,plegada:!!t.plegada,vacia:!!t.vacia,grupoNombre:corta(t.grupoNombre,50)})
      const pestanas=g?.pestanas?.slice(0,MAX_PESTANAS).filter(t=>hashValido(t?.hash)).map(limpiar)
      if(!pestanas?.length)return []
      const carpetas=(Array.isArray(g.carpetas)?g.carpetas:[]).slice(0,MAX_PESTANAS).filter(c=>c&&c.nombre).map((c,i)=>({id:id(c.id,'c'+i),nombre:corta(c.nombre,50)||'Grupo',padre:typeof c.padre==='string'?c.padre:null,plegada:!!c.plegada,carpeta:true}))
      const cerradas=(Array.isArray(g.cerradas)?g.cerradas:[]).slice(0,20).filter(t=>hashValido(t?.hash)).map((t,i)=>limpiar(t,'x'+i))
      const nuevo={nombre:corta(g.nombre,50)||'Investigación',pestanas,carpetas,cerradas,activo:Math.max(0,Math.min(pestanas.length-1,Number.isInteger(g.activo)?g.activo:0))}
      sinCiclos(nuevo);return [nuevo]
    })
    const favoritos=(Array.isArray(d?.favoritos)?d.favoritos:[]).slice(0,MAX_FAVORITOS).filter(f=>hashValido(f?.hash)).map(f=>({hash:f.hash,titulo:corta(f.titulo)||'Atlas'}))
    if(grupos?.length)return {activo:Math.max(0,Math.min(grupos.length-1,Number.isInteger(d.activo)?d.activo:0)),grupos,favoritos,panel:d.panel==='mapa'?'mapa':'pestanas'}
  }catch{}
  return {activo:0,grupos:[grupo()],favoritos:[],panel:'pestanas'}
}

const dibujos={
  mas:'<path d="M12 5v14M5 12h14"/>', cerrar:'<path d="m6 6 12 12M18 6 6 18"/>', puntos:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  pin:'<path d="m15 3 6 6-4 2-3 5-3-3-7 7M11 13l-3-3 5-3 2-4Z"/>',
  estrella:'<path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 3Z"/>',
  enlace:'<path d="M10 13a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-5l-2 2M14 11a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 6 5l2-2"/>',
  carpeta:'<path d="M3 5h7l2 2h9v12H3Z"/>', rama:'<path d="M5 4v11q0 3 3 3h11M15 14l4 4-4 4"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"/>',
  documento:'<path d="M6 3h8l4 4v14H6Z M14 3v5h5M9 12h6M9 16h6"/>',
  panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
  lista:'<path d="M5 5h14M5 12h14M5 19h14M3 5h.1M3 12h.1M3 19h.1"/>',
  izq:'<path d="m15 6-6 6 6 6"/>', der:'<path d="m9 6 6 6-6 6"/>', abajo:'<path d="m6 9 6 6 6-6"/>'
}
const icono=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+dibujos[n]+'</svg>'
const boton=(accion,n,label,extra='')=>'<button type="button" data-accion="'+accion+'" class="esp-icono" title="'+label+'" aria-label="'+label+'" '+extra+'>'+icono(n)+'</button>'
export function montarEspacios(host,{navegar,titulo,rutaExterna,gestor,alPanel}){
  let almacen;try{almacen=localStorage.getItem(CLAVE)}catch{}
  const d=restaurarEspacios(almacen),g=()=>d.grupos[d.activo],t=()=>g().pestanas[g().activo]
  let pendiente=false,temporizador,preparado=false,restaurarY=null,objetivo=null
  const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(d))}catch{}}
  const normal=()=>hashValido(location.hash)?location.hash:'#/'
  const scroll=()=>document.querySelector('body.modo-visor .visor-scroll')||document.scrollingElement
  function capturar(){if(preparado&&!pendiente&&t().hash===normal())t().y=scroll()?.scrollTop||0;guardar()}
  if(!location.hash&&almacen)history.replaceState(null,'',t().hash)
  host.innerHTML='<div class="espacios-barra"><div class="espacios-izquierda"><label class="espacios-selector" title="Cambiar espacio">'+icono('carpeta')+'<select aria-label="Espacio de trabajo"></select></label><details class="espacios-menu"><summary class="esp-icono" aria-label="Gestionar espacios" title="Gestionar espacios">'+icono('puntos')+'</summary><div class="esp-menu-lista"><button data-accion="crear">Nuevo espacio</button><button data-accion="renombrar">Renombrar espacio</button><button data-accion="borrar">Cerrar espacio</button></div></details></div><div class="espacios-pestanas"><div class="espacios-lista" role="tablist" aria-label="Pestañas de investigación"></div>'+boton('nueva','mas','Nueva pestaña (Alt+Shift+T)')+'</div><div class="espacios-derecha">'+boton('fijar','pin','Fijar pestaña (Alt+Shift+P)','aria-pressed="false"')+boton('favorito','estrella','Marcar favorito (Alt+Shift+D)','aria-pressed="false"')+'<details class="esp-favoritos"><summary class="esp-icono" aria-label="Favoritos" title="Favoritos">'+icono('lista')+'</summary><div class="esp-menu-lista esp-favoritos-lista"></div></details>'+boton('url','enlace','Abrir URL')+boton('panel','panel','Gestionar pestañas a la derecha')+'</div></div><dialog class="espacios-dialogo"><form><h2></h2><label><span></span><input required maxlength="4096" autocomplete="off"><select hidden aria-label="Grupo de destino"></select></label><p role="status"></p><div><button type="button" data-cancelar>Cancelar</button><button type="submit">Aceptar</button></div></form></dialog>'
  const selector=host.querySelector('.espacios-selector select'),lista=host.querySelector('.espacios-lista'),dialogo=host.querySelector('dialog')
  const campo=dialogo.querySelector('input'),destino=dialogo.querySelector('select'),aviso=dialogo.querySelector('[role=status]')
  let operacion
  const nodos=()=>[...g().carpetas,...g().pestanas],buscar=id=>nodos().find(n=>n.id===id),indice=id=>g().pestanas.findIndex(n=>n.id===id)
  const nombre=n=>n?.carpeta?n.nombre:n?.grupoNombre||n?.titulo||'Atlas'
  const clave=n=>claveRuta(n.hash)
  function nombreRama(n){const partes=[nombre(n)];let p=n.padre;while(p){const parent=buscar(p);if(!parent)break;partes.unshift(nombre(parent));p=parent.padre}return partes.join(' / ')}
  function pintar(){
    selector.replaceChildren(...d.grupos.map((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=x.nombre;o.selected=i===d.activo;return o}))
    host.querySelector('[data-accion=crear]').disabled=d.grupos.length>=MAX_ESPACIOS
    host.querySelector('[data-accion=borrar]').disabled=d.grupos.length===1
    host.querySelector('[data-accion=nueva]').disabled=g().pestanas.length>=MAX_PESTANAS
    const pin=host.querySelector('[data-accion=fijar]');pin.setAttribute('aria-pressed',String(t().fijada));pin.title=pin.ariaLabel=t().fijada?'Desfijar pestaña (Alt+Shift+P)':'Fijar pestaña (Alt+Shift+P)'
    const f=host.querySelector('[data-accion=favorito]');f.setAttribute('aria-pressed',String(d.favoritos.some(x=>clave(x)===clave(t()))))
    const orden=[];function recorrer(id){for(const n of nodos().filter(x=>x.padre===id)){if(!n.carpeta)orden.push(n);recorrer(n.id)}}recorrer(null)
    const tabs=[...orden.filter(n=>n.fijada),...orden.filter(n=>!n.fijada)]
    lista.replaceChildren(...tabs.map(p=>{
      const box=document.createElement('div');box.className='espacio-pestana';box.classList.toggle('activa',p===t());box.classList.toggle('fijada',p.fijada)
      const b=document.createElement('button');b.type='button';b.dataset.tab=p.id;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(p===t()));b.setAttribute('aria-controls','pagina');b.title=nombreRama(p);b.innerHTML=p.fijada?icono('pin'):p.padre?icono('rama'):icono(p.hash.startsWith('#/-/visor?')?'web':'documento');const texto=document.createElement('span');texto.textContent=p.titulo;b.append(texto);box.append(b)
      if(!p.fijada){const cerrar=document.createElement('button');cerrar.type='button';cerrar.dataset.cerrar=p.id;cerrar.title='Cerrar '+p.titulo;cerrar.setAttribute('aria-label',cerrar.title);cerrar.innerHTML=icono('cerrar');box.append(cerrar)}
      return box
    }))
    const actual=lista.querySelector('.activa')
    if(actual){const a=actual.getBoundingClientRect(),l=lista.getBoundingClientRect();if(a.left<l.left)lista.scrollLeft-=l.left-a.left;else if(a.right>l.right)lista.scrollLeft+=a.right-l.right}
    const fav=host.querySelector('.esp-favoritos-lista');fav.replaceChildren()
    if(!d.favoritos.length){const p=document.createElement('p');p.textContent='Sin favoritos';fav.append(p)}
    for(const [i,f] of d.favoritos.entries()){const fila=document.createElement('div');fila.className='esp-favorito-fila';const b=document.createElement('button');b.type='button';b.dataset.favorito=i;b.textContent=f.titulo;b.title=f.titulo;const x=document.createElement('button');x.type='button';x.dataset.quitarFavorito=i;x.setAttribute('aria-label','Eliminar favorito '+f.titulo);x.innerHTML=icono('cerrar');fila.append(b,x);fav.append(fila)}
    pintarGestor();guardar()
  }
  function pintarGestor(){
    if(!gestor)return
    gestor.replaceChildren()
    const barra=document.createElement('div');barra.className='gestor-cabecera';const h=document.createElement('span');h.textContent=g().nombre;barra.append(h)
    barra.insertAdjacentHTML('beforeend',boton('carpeta','carpeta','Nuevo grupo')+boton('restaurar','rama','Reabrir última pestaña cerrada (Alt+Shift+R)'));barra.querySelector('[data-accion=restaurar]').disabled=!g().cerradas.length;gestor.append(barra)
    const raiz=document.createElement('ul');raiz.className='gestor-arbol';gestor.append(raiz)
    function filas(padre,ul){
      for(const n of nodos().filter(x=>x.padre===padre)){
        const li=document.createElement('li'),row=document.createElement('div');row.className='gestor-fila';row.classList.toggle('actual',n===t());row.classList.toggle('fijada',!!n.fijada)
        const hijos=nodos().filter(x=>x.padre===n.id)
        if(hijos.length||n.carpeta){const b=document.createElement('button');b.type='button';b.dataset.plegar=n.id;b.className='gestor-desplegar';b.setAttribute('aria-label',(n.plegada?'Expandir ':'Contraer ')+nombre(n));b.setAttribute('aria-expanded',String(!n.plegada));b.innerHTML=icono(n.plegada?'der':'abajo');row.append(b)}
        else{const s=document.createElement('span');s.className='gestor-hueco';row.append(s)}
        const b=document.createElement('button');b.type='button';b.className='gestor-titulo';b.dataset[n.carpeta?'plegar':'tab']=n.id;b.title=nombreRama(n);b.innerHTML=icono(n.carpeta?'carpeta':n.fijada?'pin':n.hash.startsWith('#/-/visor?')?'web':'documento');const s=document.createElement('span');s.textContent=nombre(n);b.append(s);if(n===t())b.setAttribute('aria-current','page');row.append(b)
        const menu=document.createElement('details');menu.className='gestor-menu';menu.innerHTML='<summary class="esp-icono" title="Gestionar" aria-label="Gestionar">'+icono('puntos')+'</summary><div class="esp-menu-lista"></div>';const opciones=menu.lastElementChild
        function opcion(accion,texto){const b=document.createElement('button');b.type='button';b.dataset.gestion=accion;b.dataset.id=n.id;b.textContent=texto;opciones.append(b)}
        opcion('nueva','Nueva pestaña aquí');opcion('subgrupo','Crear subgrupo');opcion('mover','Mover a…');opcion('renombrar',n.carpeta?'Renombrar grupo':'Nombrar rama')
        if(!n.carpeta)opcion('pin',n.fijada?'Desfijar':'Fijar')
        if(n.carpeta||!n.fijada)opcion('cerrar',n.carpeta?'Quitar grupo (conservar pestañas)':'Cerrar pestaña')
        row.append(menu);li.append(row);ul.append(li)
        if(hijos.length&&!n.plegada){const sub=document.createElement('ul');li.append(sub);filas(n.id,sub)}
      }
    }
    filas(null,raiz)
  }
  function aplicar(){pendiente=true;pintar();if(normal()===t().hash)navegar();else location.hash=t().hash}
  function abrir(hash,nombre=titulo(hash),activar=true,comoHijo=false){
    if(!hashValido(hash))return false
    capturar()
    const padre=comoHijo?t().id:t().padre
    const existente=g().pestanas.findIndex(p=>clave(p)===claveRuta(hash)&&(!comoHijo||p.padre===padre))
    if(existente>=0&&activar){if(g().activo!==existente){g().activo=existente;aplicar()}return true}
    const vacia=t().vacia&&!comoHijo&&!t().fijada
    if(vacia&&activar){Object.assign(t(),{hash,titulo:corta(nombre)||titulo(hash),y:0,vacia:false});aplicar();return true}
    if(g().pestanas.length>=MAX_PESTANAS){window.alert('El espacio tiene 100 pestañas. Cierra alguna antes de abrir otra.');return false}
    const p=pestana(hash,corta(nombre)||titulo(hash),padre);g().pestanas.push(p)
    if(comoHijo){const n=buscar(padre);if(n)n.plegada=false;d.panel='pestanas';alPanel?.('pestanas',true)}
    if(activar){g().activo=g().pestanas.length-1;aplicar()}else pintar()
    return true
  }
  function nueva(padre=t().padre){
    capturar();if(g().pestanas.length>=MAX_PESTANAS)return
    g().pestanas.push(pestana('#/','Computación',padre,true));g().activo=g().pestanas.length-1
    if(padre&&buscar(padre))buscar(padre).plegada=false;aplicar()
  }
  function cerrar(id){
    capturar();const i=indice(id),p=g().pestanas[i];if(!p||p.fijada)return
    const actual=t(),padre=p.padre;for(const n of nodos())if(n.padre===id)n.padre=padre
    g().cerradas.unshift({...p});g().cerradas=g().cerradas.slice(0,20)
    g().pestanas.splice(i,1);if(!g().pestanas.length)g().pestanas.push(pestana('#/','Computación',null,true))
    g().activo=p===actual?Math.max(0,Math.min(i-1,g().pestanas.length-1)):g().pestanas.indexOf(actual)
    if(p===actual)aplicar();else pintar()
  }
  function reabrir(){
    if(!g().cerradas.length||g().pestanas.length>=MAX_PESTANAS)return
    capturar();const n=g().cerradas.shift();if(n.padre&&!buscar(n.padre))n.padre=null
    g().pestanas.push(n);g().activo=g().pestanas.length-1;aplicar()
  }
  function fijar(n=t()){n.fijada=!n.fijada;n.vacia=false;pintar()}
  function favorito(){
    const i=d.favoritos.findIndex(x=>clave(x)===clave(t()))
    if(i>=0)d.favoritos.splice(i,1);else if(d.favoritos.length<MAX_FAVORITOS)d.favoritos.push({hash:t().hash,titulo:t().titulo})
    pintar()
  }
  function preguntar(op,tituloDialogo,label,valor='',id=null){
    operacion=op;objetivo=id;dialogo.querySelector('h2').textContent=tituloDialogo;dialogo.querySelector('label span').textContent=label;aviso.textContent=''
    const mover=op==='mover';campo.hidden=mover;campo.required=!mover;destino.hidden=!mover
    if(mover){const excluidos=descendientes(g(),id);destino.replaceChildren();const root=document.createElement('option');root.value='';root.textContent='Raíz del espacio';destino.append(root)
      for(const n of nodos().filter(n=>!excluidos.has(n.id))){const o=document.createElement('option');o.value=n.id;o.textContent=nombreRama(n);destino.append(o)}destino.value=buscar(id)?.padre||''
    }else{campo.value=valor;campo.maxLength=op==='url'?4096:50}
    dialogo.showModal();(mover?destino:campo).focus();if(!mover)campo.select()
  }
  dialogo.querySelector('[data-cancelar]').onclick=()=>dialogo.close()
  dialogo.querySelector('form').onsubmit=e=>{
    e.preventDefault();const valor=campo.value.trim()
    if(operacion==='mover'){const n=buscar(objetivo),p=destino.value||null;if(n&&(!p||!descendientes(g(),n.id).has(p))){n.padre=p;if(p&&buscar(p))buscar(p).plegada=false}dialogo.close();pintar();return}
    if(!valor){aviso.textContent='Introduce un valor.';return}
    if(operacion==='url'){const ruta=rutaExterna(valor);if(!ruta){aviso.textContent='Introduce una URL HTTP o HTTPS válida.';return}dialogo.close();abrir(ruta);return}
    capturar()
    if(operacion==='crear'&&d.grupos.length<MAX_ESPACIOS){d.grupos.push(grupo(valor));d.activo=d.grupos.length-1;dialogo.close();aplicar()}
    else if(operacion==='renombrar'){g().nombre=valor;dialogo.close();pintar()}
    else if(operacion==='carpeta'&&g().carpetas.length<MAX_PESTANAS){const padre=objetivo&&buscar(objetivo)?objetivo:null;g().carpetas.push({id:nuevoId(),nombre:valor,padre,plegada:false,carpeta:true});if(padre)buscar(padre).plegada=false;dialogo.close();pintar()}
    else if(operacion==='rama'){const n=buscar(objetivo);if(n){if(n.carpeta)n.nombre=valor;else n.grupoNombre=valor}dialogo.close();pintar()}
  }
  selector.onchange=()=>{capturar();d.activo=Number(selector.value);aplicar()}
  function seleccionar(id){const i=indice(id);if(i>=0&&i!==g().activo){capturar();g().activo=i;aplicar()}}
  function accion(ev){
    const b=ev.target.closest('button');if(!b)return
    const datos=b.dataset
    if(datos.tab!==undefined){seleccionar(datos.tab);return}
    if(datos.cerrar!==undefined){cerrar(datos.cerrar);return}
    if(datos.plegar){const n=buscar(datos.plegar);if(n){n.plegada=!n.plegada;pintar()}return}
    if(datos.favorito!==undefined){const f=d.favoritos[Number(datos.favorito)];host.querySelector('.esp-favoritos').open=false;if(f)abrir(f.hash,f.titulo);return}
    if(datos.quitarFavorito!==undefined){d.favoritos.splice(Number(datos.quitarFavorito),1);pintar();return}
    if(datos.gestion){const n=buscar(datos.id);if(!n)return;b.closest('details').open=false
      switch(datos.gestion){
        case 'nueva':nueva(n.id);break
        case 'subgrupo':preguntar('carpeta','Nuevo subgrupo','Nombre','',n.id);break
        case 'mover':preguntar('mover','Mover '+nombre(n),'Grupo de destino','',n.id);break
        case 'renombrar':preguntar('rama','Nombre del grupo','Nombre',nombre(n),n.id);break
        case 'pin':fijar(n);break
        case 'cerrar':if(n.carpeta){for(const x of nodos())if(x.padre===n.id)x.padre=n.padre;g().carpetas=g().carpetas.filter(x=>x!==n);pintar()}else cerrar(n.id);break
      }return
    }
    const menu=b.closest('details');if(menu)menu.open=false
    switch(datos.accion){
      case 'nueva':nueva();break
      case 'fijar':fijar();break
      case 'favorito':favorito();break
      case 'restaurar':reabrir();break
      case 'panel':d.panel='pestanas';alPanel?.('pestanas',true);guardar();break
      case 'carpeta':preguntar('carpeta','Nuevo grupo','Nombre');break
      case 'crear':preguntar('crear','Nuevo espacio','Nombre');break
      case 'renombrar':preguntar('renombrar','Renombrar espacio','Nombre',g().nombre);break
      case 'borrar':if(d.grupos.length>1&&confirm('¿Cerrar el espacio «'+g().nombre+'» y sus pestañas? Tus apuntes y favoritos no se eliminan.')){d.grupos.splice(d.activo,1);d.activo=Math.min(d.activo,d.grupos.length-1);aplicar()}break
      case 'url':preguntar('url','Abrir enlace','Dirección web');break
    }
  }
  host.onclick=accion;if(gestor)gestor.onclick=accion
  lista.addEventListener('wheel',e=>{if(lista.scrollWidth>lista.clientWidth&&e.deltaY){e.preventDefault();lista.scrollLeft+=e.deltaY}},{passive:false})
  document.addEventListener('pointerdown',e=>{for(const m of [...host.querySelectorAll('details[open]'),...(gestor?.querySelectorAll('details[open]')||[])])if(!m.contains(e.target))m.open=false})
  addEventListener('keydown',e=>{
    if(dialogo.open||document.querySelector('#paleta')?.open||e.repeat)return
    const k=e.key.toLowerCase(),c=(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey,alt=e.altKey&&!e.ctrlKey&&!e.metaKey
    let f
    if((c&&k==='w')||(alt&&!e.shiftKey&&k==='w'))f=()=>cerrar(t().id)
    else if(alt&&e.shiftKey){if(k==='t')f=()=>nueva();if(k==='p')f=()=>fijar();if(k==='d')f=favorito;if(k==='r')f=reabrir;if(k==='arrowleft')f=()=>seleccionar(g().pestanas[(g().activo-1+g().pestanas.length)%g().pestanas.length].id);if(k==='arrowright')f=()=>seleccionar(g().pestanas[(g().activo+1)%g().pestanas.length].id)}
    if(f){e.preventDefault();e.stopPropagation();f()}
  },true)
  function recuperar(forzar=false){if(restaurarY===null||!preparado)return;const s=scroll();if(!s)return;if(forzar||!document.body.classList.contains('modo-visor')||restaurarY===0||s.scrollHeight-s.clientHeight>=restaurarY-1){s.scrollTop=restaurarY;restaurarY=null}}
  addEventListener('scroll',ev=>{if(!preparado||pendiente||t().hash!==normal())return;const s=scroll();if(ev.target!==document&&ev.target!==s)return;if(restaurarY!==null)return;t().y=s?.scrollTop||0;clearTimeout(temporizador);temporizador=setTimeout(guardar,180)},{passive:true,capture:true})
  addEventListener('atlas:visor-listo',()=>recuperar(true))
  addEventListener('pagehide',capturar)
  pintar()
  alPanel?.(d.panel,false)
  return {
    abrir,
    antes(){
      const hash=normal()
      if(t().hash!==hash){
        const i=clave(t())===claveRuta(hash)?g().activo:g().pestanas.findIndex(p=>clave(p)===claveRuta(hash))
        if(i>=0){const mismo=i===g().activo;g().activo=i;if(mismo&&t().hash!==hash){t().hash=hash;t().titulo=titulo(hash);t().y=0}}
        else if(t().vacia||contexto(t().hash)===contexto(hash)){Object.assign(t(),{hash,titulo:titulo(hash),y:0,vacia:false})}
        else if(g().pestanas.length<MAX_PESTANAS){g().pestanas.push(pestana(hash,titulo(hash),t().padre));g().activo=g().pestanas.length-1}
        else{history.replaceState(null,'',t().hash)}
        if(t().hash!==normal())history.replaceState(null,'',t().hash)
      }
      pendiente=true;return t().y
    },
    despues(y,nombre){t().titulo=corta(nombre)||titulo(t().hash);pintar();const tab=t();restaurarY=y;requestAnimationFrame(()=>{if(tab!==t())return;pendiente=false;preparado=true;recuperar();guardar()})},
    actualizarRuta(hash){if(hashValido(hash)){t().hash=hash;t().titulo=titulo(hash);pintar()}},
    nombre(nombre){t().titulo=corta(nombre)||t().titulo;pintar()},
    panel(modo){d.panel=modo;guardar()}
  }
}
