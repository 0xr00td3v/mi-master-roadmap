import {crearModelo,ESTADOS,EVIDENCIAS,esUnidad,pct,disponer} from './aprendizaje-modelo.mjs'
import {montarFlujo,colorNodo} from './flujo-rutas.mjs'
import {colorRama} from './ramas.mjs'
import {historialDe,botonesHistorial,controlesHistorial} from './historial-nodos.mjs'

const fmt=n=>n.toLocaleString('es-ES')
const leyendaMapa='<div class="apr-leyenda"><span><i class="req"></i> Requisito</span><span><i class="base"></i> Base recomendada</span><span><i class="rec"></i> Continuidad</span></div>'
const ruta=(vista='global',otros={})=>'#/-/aprendizaje?'+new URLSearchParams({vista,...otros})
const temaUrl=k=>'#/'+encodeURIComponent(k)
const fecha=s=>new Date(s).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'})
const opt=(v,t,sel,esc)=>'<option value="'+esc(v)+'"'+(String(v)===String(sel)?' selected':'')+'>'+esc(t)+'</option>'
export function servicioProgreso(local){
  let datos={dominio:{},historial:[]}
  async function pedir(cambio){
    if(!local)return datos
    const r=await fetch('/api/progreso',{cache:'no-store',headers:{'X-Atlas':'local',...(cambio?{'Content-Type':'application/json'}:{})},
      ...(cambio?{method:'POST',body:JSON.stringify(cambio)}:{})})
    if(!r.ok)throw Error('No se pudo '+(cambio?'guardar':'leer')+' el progreso local.')
    datos=await r.json()
    return datos
  }
  return {local,leer:()=>pedir(),guardar:c=>pedir(c),actual:()=>datos}
}
function barra(v){return '<div class="avance-barra" aria-hidden="true"><span style="width:'+Math.max(0,Math.min(100,v??0))+'%"></span></div>'}
function tarjetaEstado(v,valor){return '<span class="apr-valor">'+pct(v)+'</span>'+barra(v)+(valor?'<small>'+valor+'</small>':'')}
function avisar(host,m){host.textContent=m}
function enlacesFuentes(ids,D,esc){
  return [...new Set(ids.map(String))].filter(i=>D.fuentes[i]).map(i=>'<li><a target="_blank" rel="noreferrer" href="'+esc(D.fuentes[i].u)+'">'+esc(D.fuentes[i].titulo||D.fuentes[i].t)+'</a></li>').join('')
}
function referencias(k,D){
  const T=D.temas,t=T[k];let a=k
  while(a&&T[a].k!=='area')a=T[a].p
  return [...(t.lecturas||[]),...(t.fuentes_clasificacion||[]),...(a?T[a].m?.materiales||[]:[])].slice(0,10)
}
function formulario(host,k,D,servicio,esc,alGuardar=()=>{}){
  const registro=servicio.actual().dominio[k],t=D.temas[k]
  if(!servicio.local){host.innerHTML='<p class="apr-aviso">Abre la enciclopedia con <code>python3 atlas.py web</code> para registrar tu dominio.</p>';return}
  if(!esUnidad(t)){host.innerHTML='<p class="apr-aviso">El avance de esta rama se calcula con sus subtemas.</p>';return}
  host.innerHTML='<form class="dominio-form"><label>¿Hasta dónde has estudiado?<select name="estado">'+ESTADOS.map((n,i)=>opt(i,n,registro?.estado??0,esc)).join('')+'</select></label>'+
    '<details class="dominio-evidencia"><summary>Evidencia <span></span></summary><div class="dominio-evidencia-campos">'+
    '<label>Tipo<select name="tipo">'+Object.entries(EVIDENCIAS).map(([v,t])=>opt(v,t,registro?.tipo||'autoevaluacion',esc)).join('')+'</select></label>'+
    '<label>Referencia o evidencia <input name="evidencia" maxlength="320" placeholder="Ej. apunte o ejercicio" value="'+esc(registro?.evidencia||'')+'"></label></div></details>'+
    '<div class="acciones-dom"><button type="submit">Guardar dominio</button><span role="status">'+(registro?.fecha?'Registrado '+esc(fecha(registro.fecha)):'')+'</span></div></form>'
  const form=host.querySelector('form'),status=form.querySelector('[role=status]'),submit=form.querySelector('button')
  const detalle=form.querySelector('.dominio-evidencia'),campo=form.elements.evidencia
  const actualizarEvidencia=()=>{
    const obligatoria=Number(form.elements.estado.value)>=2
    campo.required=obligatoria
    detalle.querySelector('summary span').textContent=obligatoria?'(obligatoria)':'(opcional)'
    if(obligatoria||campo.value.trim())detalle.open=true
  }
  form.elements.estado.onchange=actualizarEvidencia
  campo.addEventListener('invalid',()=>{detalle.open=true})
  actualizarEvidencia()
  form.onsubmit=async ev=>{
    ev.preventDefault()
    const estado=Number(form.elements.estado.value),tipo=form.elements.tipo.value,evidencia=form.elements.evidencia.value.trim()
    submit.disabled=true;avisar(status,'Guardando…')
    try{
      await servicio.guardar({tema:k,estado,tipo,evidencia})
      if(!host.isConnected)return
      avisar(status,'Dominio guardado.')
      alGuardar()
    }catch(e){avisar(status,e.message)}
    finally{submit.disabled=false}
  }
}
export function controlTema(host,k,D,servicio,esc){
  if(!host)return
  const t=D.temas[k], unidad=esUnidad(t), destino=ruta('mapa',{tema:k})
  const actualizar=()=>{
    const registros=servicio.actual().dominio,r=registros[k],v=crearModelo(D,registros).dominio(k)
    host.querySelector('.tema-aprendizaje-titulo span').textContent=unidad?(r?ESTADOS[r.estado]:v>0?'Avance derivado':'Sin evaluar'):'Avance de la rama'
    host.querySelector('.tema-aprendizaje-valor').textContent=pct(v)
    host.querySelector('.tema-avance').innerHTML=barra(v)
  }
  const pintar=()=>{
    if(!host.isConnected)return
    host.innerHTML='<h3>Mi aprendizaje</h3>'+
      (servicio.local?'<div class="tema-aprendizaje-titulo"><span></span><strong class="tema-aprendizaje-valor"></strong></div><div class="tema-avance"></div>':'<p class="apr-aviso">Progreso disponible en la versión local.</p>')+
      '<a class="tema-ruta" href="'+destino+'">Ver ruta de aprendizaje <span aria-hidden="true">→</span></a>'+
      (servicio.local&&unidad?'<details class="tema-dom"><summary>Actualizar dominio</summary><div class="tema-dom-form"></div></details><span class="tema-guardado" role="status"></span>':'')
    if(servicio.local)actualizar()
    const f=host.querySelector('.tema-dom-form')
    if(f)formulario(f,k,D,servicio,esc,()=>{
      actualizar()
      const detalle=host.querySelector('.tema-dom')
      detalle.open=false
      detalle.querySelector('summary').focus({preventScroll:true})
      host.querySelector('.tema-guardado').textContent='Dominio guardado.'
    })
  }
  if(servicio.local){
    host.innerHTML='<h3>Mi aprendizaje</h3><p class="apr-aviso" role="status">Cargando progreso…</p><a class="tema-ruta" href="'+destino+'">Ver ruta de aprendizaje</a>'
    servicio.leer().then(pintar).catch(e=>{if(host.isConnected)host.querySelector('[role=status]').textContent=e.message})
  }else pintar()
}

function hexagono(host,m,local,esc){
  const CX=260,CY=192,R=117,p=(i,v)=>[CX+R*v/100*Math.sin(i*Math.PI/3),CY-R*v/100*Math.cos(i*Math.PI/3)]
  const labels=[['Fundamentos'],['Disciplinas'],['Campos','transversales'],['Aplicaciones'],['Tecnologías','y plataformas'],['Investigación']]
  const puntos=vs=>vs.map((v,i)=>p(i,v).join(',')).join(' ')
  const valores=m.ejes.map(e=>e.valor??0)
  host.innerHTML='<svg class="hex-dominio" viewBox="0 0 520 384" role="img" aria-label="Diagrama hexagonal de dominio de los seis ejes">'+
    [20,40,60,80,100].map(v=>'<polygon points="'+puntos(Array(6).fill(v))+'" class="hex-guia"/>').join('')+
    m.ejes.map((e,i)=>{const [x,y]=p(i,100);return '<line class="hex-guia" x1="'+CX+'" y1="'+CY+'" x2="'+x+'" y2="'+y+'"/>'}).join('')+
    [20,40,60,80,100].map(v=>'<text class="hex-escala" x="'+(CX+4)+'" y="'+(CY-R*v/100-2)+'">'+v+'%</text>').join('')+
    '<polygon class="hex-forma" points="'+puntos(Array(6).fill(0))+'"/>'+
    m.ejes.map((e,i)=>{const [x,y]=p(i,132),[px,py]=p(i,0);return '<circle class="hex-punto" data-i="'+i+'" cx="'+px+'" cy="'+py+'" r="4" fill="'+colorRama(e.id,true)+'"/>'+
      '<g class="hex-eje" tabindex="0" role="button" data-eje="'+esc(e.id)+'" aria-label="'+esc(e.nombre)+' '+(local?pct(e.valor):'sin registro')+'">'+
      labels[i].map((l,j)=>'<text x="'+x+'" y="'+(y+(j-(labels[i].length-1)/2)*15-5)+'">'+esc(l)+'</text>').join('')+
      '<text class="hex-porcentaje" x="'+x+'" y="'+(y+(labels[i].length-1)*7.5+12)+'">'+(local?pct(e.valor):'—')+'</text></g>'}).join('')+
    '</svg><div class="hex-lista">'+m.ejes.map(e=>'<a href="'+ruta('mapa',{tema:e.id})+'"><span><i style="--eje:'+colorRama(e.id,true)+'"></i>'+esc(e.nombre)+'</span><strong>'+(local?pct(e.valor):'—')+'</strong></a>').join('')+'</div>'
  const svg=host.querySelector('svg'),forma=svg.querySelector('.hex-forma')
  const marcar=(t)=>{forma.setAttribute('points',puntos(valores.map(v=>v*t)));svg.querySelectorAll('.hex-punto').forEach((c,i)=>{const [x,y]=p(i,valores[i]*t);c.setAttribute('cx',x);c.setAttribute('cy',y)})}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)marcar(1)
  else{const ini=performance.now();function paso(now){if(!svg.isConnected)return;const v=Math.min(1,(now-ini)/650);marcar(1-(1-v)**3);if(v<1)requestAnimationFrame(paso)}requestAnimationFrame(paso)}
  svg.querySelectorAll('[data-eje]').forEach(e=>{const abrir=()=>location.hash=ruta('mapa',{tema:e.dataset.eje});e.onclick=abrir;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();abrir()}}})
}
export function aprendizaje(pagina,D,servicio,esc){
  const q=new URLSearchParams(location.hash.split('?')[1]),T=D.temas
  const vistas={global:'Ruta global',campos:'Rutas por campo',recorridos:'Recorridos temáticos',mapa:'Mapa de aprendizaje',progreso:'Progreso',repaso:'Repaso'}
  const vista=Object.hasOwn(vistas,q.get('vista')||'')?q.get('vista'):'global'
  const seleccionado=q.get('tema'),etapa=D.rutas.etapas.find(e=>e.id===q.get('etapa'))
  const k=seleccionado!==null&&Object.hasOwn(T,seleccionado)?seleccionado:null
  const sugeridas=q.get('bases')!=='0',ampliaciones=q.get('ampliaciones')==='1',dependencias=q.get('diagrama')==='dependencias'
  const historial=historialDe('aprendizaje')
  let flujo,muerto=false,idSeleccionado=null,error=''
  pagina.innerHTML='<section class="aprendizaje"><header class="apr-cabecera"><h1>Aprendizaje</h1><nav aria-label="Aprendizaje" class="apr-tabs">'+Object.entries(vistas).map(([id,t])=>'<a '+(id===vista?'aria-current="page" ':'')+'href="'+ruta(id,id==='mapa'&&k?{tema:k}: {})+'">'+t+'</a>').join('')+'</nav></header><div id="apr-contenido"></div><p id="apr-error" role="status"></p></section>'
  const panel=pagina.querySelector('#apr-contenido'),estado=pagina.querySelector('#apr-error')
  panel.classList.toggle('apr-vista-mapa',['global','mapa','recorridos'].includes(vista))
  const tiene=()=>servicio.local&&!error
  const muestra=v=>tiene()?pct(v):'—'
  let m=crearModelo(D,servicio.actual().dominio)
  function recalcular(){m=crearModelo(D,servicio.actual().dominio)}
  function fichaTema(id,host,externo=false,core=false){
    const t=T[id],v=m.dominio(id),req=m.requisitos(id,false),sug=m.requisitos(id,true).filter(b=>!req.includes(b))
    const lista=(ids)=>ids.map(b=>'<li><a href="'+temaUrl(b)+'">'+esc(T[b].t)+'</a> <small>'+muestra(m.dominio(b))+'</small></li>').join('')
    const fuentes=enlacesFuentes(referencias(id,D),D,esc)
    const directas=m.directas(id).map(e=>{
      const f=D.fuentes[e.origen],origen=f?'<a target="_blank" rel="noreferrer" href="'+esc(f.u)+'">'+esc(f.titulo||f.t)+'</a>':esc(({editorial:'Decisión editorial',itinerario:'Base del temario',progresión:'Progresión de niveles'})[e.origen]||'Relación del catálogo')
      return '<li><a href="'+temaUrl(e.b)+'">'+esc(T[e.b].t)+'</a> · '+esc(({requiere:'Requisito',recomienda:'Recomendación',continua:'Continuidad'})[e.r])+'<br><small>'+origen+'</small></li>'
    }).join('')
    host.innerHTML='<h2>'+esc(t.t)+'</h2><p class="en">'+esc(t.en)+'</p><div class="apr-metrica">'+tarjetaEstado(tiene()?v:null,'Dominio'+(externo?' · base de la ruta':''))+'</div>'+
      (core?'<p class="apr-aviso">Núcleo básico/intermedio: '+muestra(m.nucleo([id]))+'</p>':'')+
      '<div class="apr-links"><a href="'+temaUrl(id)+'">Abrir tema</a>'+(t.h.length&&id!==k?'<a href="'+ruta('mapa',{tema:id})+'">Explorar su ruta</a>':'')+'</div>'+
      (esUnidad(t)?'<div class="apr-form-host"></div>':'')+
      (req.length?'<details open><summary>Requisitos registrados · '+m.pendientes(id).length+' pendientes</summary><ul>'+lista(req)+'</ul></details>':'')+
      (sug.length?'<details><summary>Bases recomendadas y continuidad · '+sug.length+'</summary><ul>'+lista(sug)+'</ul></details>':'')+
      (directas?'<details><summary>Origen de las dependencias</summary><ul>'+directas+'</ul></details>':'')+
      (fuentes?'<details><summary>Fuentes y materiales</summary><ul>'+fuentes+'</ul></details>':'')
    host.scrollTop=0
    const form=host.querySelector('.apr-form-host')
    if(form)formulario(form,id,D,servicio,esc,()=>{recalcular();pintar(id)})
  }
  function fichaEtapa(e,host){
    const lista=ids=>'<ul class="apr-area-lista">'+ids.map(a=>'<li><a href="'+ruta('mapa',{tema:a})+'">'+esc(T[a].t)+'</a><small>'+muestra(m.dominio(a))+'</small></li>').join('')+'</ul>'
    const fuentes=enlacesFuentes(e.fuentes,D,esc)
    host.innerHTML='<h2>'+esc(e.titulo)+'</h2><div class="apr-metrica">'+tarjetaEstado(tiene()?m.nucleo(e.esenciales):null,'Núcleo · niveles 1 y 2')+'</div><a class="boton apr-abrir-etapa" href="'+ruta('mapa',{etapa:e.id})+'">Abrir mapa de esta etapa →</a>'+
      '<details open class="apr-etapa-seccion"><summary>Áreas esenciales <small>'+e.esenciales.length+'</small></summary>'+lista(e.esenciales)+'</details>'+
      (e.ampliaciones.length?'<details class="apr-etapa-seccion"><summary>Ampliaciones <small>'+e.ampliaciones.length+'</small></summary>'+lista(e.ampliaciones)+'</details>':'')+
      (fuentes?'<details class="apr-etapa-seccion"><summary>Fuentes de la etapa</summary><ul>'+fuentes+'</ul></details>':'')
    host.scrollTop=0
  }
  function marcoMapa(etiqueta,detalle,leyenda=''){
    return '<div class="apr-mapa-barra"><div class="apr-historial-nodos">'+botonesHistorial+'</div>'+leyenda+
      '<div class="apr-vista-selector" aria-label="Vista del mapa"><button type="button" data-panel="mapa" aria-pressed="true">Mapa</button><button type="button" data-panel="detalle" aria-pressed="false">Detalles</button></div></div>'+
      '<div class="apr-mapa-layout"><div class="apr-lienzo"><div class="apr-flujo-cuadrado" aria-label="'+etiqueta+'"></div></div><aside class="apr-detalle" aria-label="'+detalle+'" tabindex="0"></aside></div>'
  }
  function activarSelector(inicialDetalle=true){
    const layout=panel.querySelector('.apr-mapa-layout')
    const botones=panel.querySelectorAll('[data-panel]')
    const activar=detalle=>{
      layout.classList.toggle('apr-mostrar-detalle',detalle)
      for(const b of botones)b.setAttribute('aria-pressed',String(detalle===(b.dataset.panel==='detalle')))
    }
    for(const b of botones)b.onclick=()=>activar(b.dataset.panel==='detalle')
    activar(inicialDetalle&&panel.clientWidth>660)
    return ()=>activar(true)
  }
  function mapaGlobal(){
    const separacion=215,raiz='ruta-global-raiz'
    const etapas=m.etapas.map((e,i)=>{const v=tiene()?m.nucleo(e.esenciales):null;return {id:e.id,position:{x:i*separacion,y:115},draggable:false,
        data:{titulo:e.titulo,tipo:'Etapa '+String(i+1).padStart(2,'0'),items:e.esenciales.map(id=>({id,titulo:T[id].t})),valor:v,color:colorNodo(v),jerarquia:true}}})
    const nodes=[{id:raiz,position:{x:(etapas.length-1)*separacion/2,y:0},draggable:false,selectable:false,data:{titulo:'Computación',raiz:true,jerarquia:true,color:colorNodo(null)}},...etapas]
    return {nodes,edges:etapas.map(e=>({source:raiz,target:e.id,tipo:'jerarquia'})),jerarquia:true}
  }
  function mapaJerarquico(){
    const raiz=k||'ruta-etapa-raiz',ids=etapa?[...etapa.esenciales,...(ampliaciones?etapa.ampliaciones:[])]:T[k].h
    const rama=(id,i)=>({id,position:{x:i*215,y:115},draggable:false,data:{titulo:T[id].t,
      tipo:T[id].k==='area'?'Área '+(T[id].orden_area||T[id].a):'',jerarquia:true,items:T[id].h.map(h=>({id:h,titulo:T[h].t}))}})
    const root={id:raiz,position:{x:Math.max(0,ids.length-1)*215/2,y:0},draggable:false,selectable:!!k,
      data:{titulo:k?T[k].t:etapa.titulo,raiz:!k,cabecera:true,jerarquia:true}}
    return {nodes:[root,...ids.map(rama)],edges:ids.map(id=>({source:raiz,target:id,tipo:'jerarquia'})),jerarquia:true}
  }
  function mapaEspecifico(){
    if(!k&&!etapa)return mapaGlobal()
    let ids,arcos,externos
    if(etapa){
      const propias=[...etapa.esenciales,...(ampliaciones?etapa.ampliaciones:[])],set=new Set(propias)
      externos=[]
      for(const id of propias)for(const b of m.requisitos(id,sugeridas))if(!set.has(b)){set.add(b);externos.push(b)}
      ids=[...set];arcos=m.aristas(ids,sugeridas).map(e=>({source:e.b,target:e.a,tipo:e.r,origen:e.origen}))
    }else({ids,arcos,externos}=m.mapaCampo(k,sugeridas))
    const posiciones=disponer(ids,arcos)
    const nodes=ids.map(id=>{const t=T[id],ex=externos.includes(id),core=etapa?.esenciales.includes(id),v=tiene()?(core?m.nucleo([id]):m.dominio(id)):null
      return {id,position:posiciones.get(id),data:{titulo:t.t,tipo:ex?'Base externa':t.k==='area'?'Área '+(t.orden_area||t.a):t.k==='nivel'?'Nivel '+t.n:t.k==='subtema'?'Subtema':'Concepto',valor:v,
        estado:esUnidad(t)?(servicio.actual().dominio[id]?ESTADOS[servicio.actual().dominio[id].estado]:v>0?'Avance derivado':'Sin evaluación'):core?'Núcleo 1–2':'Avance',color:colorNodo(v,ex)}}})
    return {nodes,edges:arcos,externos}
  }
  function mapa(esGlobal,preseleccion){
    const global=esGlobal||(!k&&!etapa),modelo=global?mapaGlobal():dependencias?mapaEspecifico():mapaJerarquico()
    const titulo=global?'Ruta global sistemática':etapa?etapa.titulo:T[k].t
    panel.innerHTML='<div class="apr-encabezado"><div><h2>'+esc(titulo)+'</h2><p class="apr-aviso">'+(global?'8 etapas · niveles 1 y 2 · ampliaciones optativas':dependencias?'Requisitos, bases recomendadas y continuidad':'Jerarquía del temario · selecciona una rama para ver sus detalles')+'</p>'+(global?'<a href="#/-/guia-itinerario">Guía de estudio</a>':'')+'</div>'+
      (global?'<div class="apr-global-valor">'+tarjetaEstado(tiene()?m.avanceGlobal:null,'Núcleo global')+'</div>':'<a href="'+ruta('campos')+'">Cambiar campo</a>')+'</div>'+
      (!global?'<div class="apr-opciones"><label>Diagrama <select id="apr-diagrama">'+opt('jerarquia','Jerarquía',dependencias?'dependencias':'jerarquia',esc)+opt('dependencias','Dependencias',dependencias?'dependencias':'jerarquia',esc)+'</select></label>'+
        (dependencias?'<label><input type="checkbox" id="apr-bases" '+(sugeridas?'checked':'')+'> Bases recomendadas</label>':'')+(etapa?.ampliaciones.length?'<label><input id="apr-ampliaciones" type="checkbox" '+(ampliaciones?'checked':'')+'> Incluir ampliaciones</label>':'')+'</div>':'')+
      marcoMapa('Mapa de ruta con React Flow','Detalles de la ruta',modelo.jerarquia?'<div class="apr-leyenda"><span><i class="jer"></i> '+(global?'Etapas y áreas esenciales':'Jerarquía temática')+'</span></div>':leyendaMapa)
    const abrirDetalle=activarSelector(!global)
    const detalle=panel.querySelector('.apr-detalle'),host=panel.querySelector('.apr-flujo-cuadrado')
    if(!modelo.nodes.length){host.innerHTML='<p class="apr-aviso">Esta rama aún no contiene áreas principales. El temario conserva su ubicación.</p>';return}
    const actualizarHistorial=controlesHistorial(panel,historial,valor=>{
      const [hash,id]=JSON.parse(valor)
      if(hash===location.hash)elegir(id,false)
      else location.hash=hash
    })
    const elegir=(id,registrar=true)=>{
      if(!modelo.nodes.some(n=>n.id===id&&!n.data.raiz))return
      idSeleccionado=id
      if(registrar)historial.registrar(JSON.stringify([location.hash,id]))
      actualizarHistorial()
      flujo?.seleccionar(id)
      if(global){const e=m.etapas.find(x=>x.id===id);if(e)fichaEtapa(e,detalle)}
      else if(T[id])fichaTema(id,detalle,modelo.externos?.includes(id),etapa?.esenciales.includes(id))
    }
    const previo=JSON.parse(historial.actual()||'null')
    const inicial=preseleccion||(previo?.[0]===location.hash?previo[1]:null)
    elegir(modelo.nodes.some(n=>n.id===inicial&&!n.data.raiz)?inicial:global?m.etapas[0].id:k&&modelo.nodes.some(n=>n.id===k)?k:modelo.nodes.find(n=>!n.data.raiz).id)
    flujo=montarFlujo(host,modelo,id=>{if(modelo.nodes.some(n=>n.id===id&&!n.data.raiz)){elegir(id);abrirDetalle()}},idSeleccionado)
    const cambiar=()=>location.hash=ruta('mapa',{...(k?{tema:k}:{etapa:etapa.id}),diagrama:panel.querySelector('#apr-diagrama').value,bases:(panel.querySelector('#apr-bases')?.checked??sugeridas)?'1':'0',ampliaciones:panel.querySelector('#apr-ampliaciones')?.checked?'1':'0'})
    if(!global)for(const control of panel.querySelectorAll('#apr-diagrama,#apr-bases,#apr-ampliaciones'))control.onchange=cambiar
  }
  function campos(){
    const ejes=T[D.raiz].h
    panel.innerHTML='<div class="apr-encabezado"><div><h2>Rutas por campo</h2></div></div><div class="apr-campo-filtros"><label>Buscar campo o área <input id="apr-buscar" type="search" placeholder="Matemáticas, redes, IA…"></label><label>Categoría <select id="apr-eje">'+opt('','Todas','',esc)+ejes.map(e=>opt(e,T[e].t,'',esc)).join('')+'</select></label></div><div class="apr-campos" aria-live="polite"></div>'
    const lista=panel.querySelector('.apr-campos'),busca=panel.querySelector('#apr-buscar'),elegir=panel.querySelector('#apr-eje')
    const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    const rutaCampo=id=>ruta('mapa',{tema:id})
    const cantidad=id=>fmt(m.areas(id).length)+' área'+(m.areas(id).length===1?'':'s')
    const fila=id=>'<a class="apr-campo-fila" href="'+rutaCampo(id)+'"><span>'+esc((T[id].orden_area||T[id].a)+' · '+T[id].t)+'</span><strong>'+muestra(m.dominio(id))+'</strong>'+barra(tiene()?m.dominio(id):null)+'</a>'
    const filtrar=()=>{
      const s=norm(busca.value.trim()),seleccion=elegir.value,match=id=>norm(T[id].t+' '+T[id].en).includes(s)
      if(!s&&!seleccion){
        lista.classList.add('apr-campos-inicio')
        lista.innerHTML=ejes.map(e=>'<button type="button" class="apr-categoria" data-categoria="'+esc(e)+'"><span class="apr-categoria-titulo"><i style="--eje:'+colorRama(e,true)+'"></i>'+esc(T[e].t)+'</span><span class="apr-categoria-meta"><small>'+cantidad(e)+'</small><strong>'+muestra(m.dominio(e))+'</strong></span>'+barra(tiene()?m.dominio(e):null)+'<span class="apr-categoria-grupos">'+T[e].h.map(g=>'<span>'+esc(T[g].t)+'</span>').join('')+'</span><span class="apr-categoria-accion">Explorar campo →</span></button>').join('')
        for(const b of lista.querySelectorAll('[data-categoria]'))b.onclick=()=>{elegir.value=b.dataset.categoria;filtrar()}
        return
      }
      lista.classList.remove('apr-campos-inicio')
      const rama=(id,heredado=false)=>{
        const coincide=heredado||!s||match(id)
        if(T[id].k==='area')return coincide?fila(id):''
        const hijos=T[id].h.map(h=>rama(h,coincide)).join('')
        if(!coincide&&!hijos)return ''
        return '<details class="apr-grupo" '+(s?'open':'')+'><summary><span class="apr-grupo-nombre">'+esc(T[id].t)+'</span><span class="apr-grupo-valor">'+muestra(m.dominio(id))+'</span><a class="apr-grupo-ruta" href="'+rutaCampo(id)+'" aria-label="Ruta de '+esc(T[id].t)+'">Ruta →</a></summary><div class="apr-grupo-hijos">'+hijos+'</div></details>'
      }
      const grupos=ejes.filter(e=>!seleccion||seleccion===e).map(e=>{
        const hijos=T[e].h.map(g=>rama(g,match(e))).join('')
        return hijos?'<section class="apr-campo-categoria"><header><h3><i style="--eje:'+colorRama(e,true)+'"></i>'+esc(T[e].t)+'</h3><a href="'+rutaCampo(e)+'">Mapa del campo →</a></header>'+hijos+'</section>':''
      }).join('')
      lista.innerHTML=(seleccion?'<button type="button" class="apr-campos-volver">← Todas las categorías</button>':'')+(grupos||'<p>Sin coincidencias.</p>')
      const volver=lista.querySelector('.apr-campos-volver')
      if(volver)volver.onclick=()=>{elegir.value='';busca.value='';filtrar()}
    }
    busca.oninput=elegir.onchange=filtrar;filtrar()
  }
  function recorridos(preseleccion){
    const rutas=D.rutas.recorridos||[],r=rutas.find(x=>x.id===q.get('recorrido'))||rutas[0]
    if(!r){panel.innerHTML='<p>No hay recorridos temáticos.</p>';return}
    const nodes=r.pasos.map((id,i)=>{
      const v=tiene()?m.dominio(id):null
      return {id,position:{x:(i%4===0||i%4===3)?0:278,y:Math.floor(i/2)*142},data:{titulo:T[id].t,tipo:'Paso '+String(i+1).padStart(2,'0'),valor:v,color:colorNodo(v)}}
    })
    const modelo={nodes,edges:r.pasos.slice(1).map((id,i)=>({source:r.pasos[i],target:id,tipo:'recorrido'}))}
    panel.innerHTML='<div class="apr-encabezado"><div><h2>'+esc(r.titulo)+'</h2><p class="apr-aviso">Recorrido editorial entre campos; no establece requisitos obligatorios.</p></div></div>'+
      (rutas.length>1?'<nav class="apr-links">'+rutas.map(x=>'<a href="'+ruta('recorridos',{recorrido:x.id})+'">'+esc(x.titulo)+'</a>').join('')+'</nav>':'')+
      marcoMapa('Mapa del recorrido temático','Detalles del paso')
    const abrirDetalle=activarSelector()
    const detalle=panel.querySelector('.apr-detalle'),host=panel.querySelector('.apr-flujo-cuadrado')
    const actualizar=controlesHistorial(panel,historial,valor=>{
      const [hash,id]=JSON.parse(valor)
      if(hash===location.hash)elegir(id,false);else location.hash=hash
    })
    const elegir=(id,registrar=true)=>{
      if(!r.pasos.includes(id))return
      idSeleccionado=id
      if(registrar)historial.registrar(JSON.stringify([location.hash,id]))
      actualizar();flujo?.seleccionar(id);fichaTema(id,detalle)
      detalle.insertAdjacentHTML('beforeend','<details><summary>Secuencia del recorrido</summary><ol>'+r.pasos.map(p=>'<li><a href="'+temaUrl(p)+'">'+esc(T[p].t)+'</a> <small>'+muestra(m.dominio(p))+'</small></li>').join('')+'</ol></details><details><summary>Fuentes del recorrido</summary><ul>'+enlacesFuentes(r.fuentes,D,esc)+'</ul></details>')
      detalle.scrollTop=0
    }
    const previo=JSON.parse(historial.actual()||'null')
    const ini=preseleccion||(previo?.[0]===location.hash?previo[1]:null)
    elegir(r.pasos.includes(ini)?ini:r.pasos[0])
    flujo=montarFlujo(host,modelo,id=>{elegir(id);abrirDetalle()},idSeleccionado)
  }
  function progreso(){
    const registros=Object.values(servicio.actual().dominio),activos=registros.filter(r=>r.estado>0),consolidados=activos.filter(r=>r.estado>=4).length
    panel.innerHTML='<div class="apr-encabezado"><div><h2>Dominio del conocimiento</h2><p class="apr-aviso">Autoevaluación personal, no certificación. Las ramas promedian sus subtemas.</p></div></div>'+
      '<div class="apr-resumen"><div>'+tarjetaEstado(tiene()?m.avanceGlobal:null,'Núcleo global')+'</div><div><strong>'+fmt(activos.length)+'</strong><small>Temas registrados</small></div><div><strong>'+fmt(consolidados)+'</strong><small>Consolidados o dominados</small></div></div>'+
      '<div class="apr-progreso-layout"><div class="apr-tarjeta"><h3>Seis ejes de Computación</h3><div id="apr-hex"></div></div><div class="apr-tarjeta"><h3>Progreso por etapa</h3>'+m.etapas.map(e=>'<a class="apr-etapa-progreso" href="'+ruta('mapa',{etapa:e.id})+'"><span>'+esc(e.titulo)+'</span><strong>'+muestra(m.nucleo(e.esenciales))+'</strong>'+barra(tiene()?m.nucleo(e.esenciales):null)+'</a>').join('')+'</div></div>'+
      '<h3>Actividad reciente</h3>'+(!servicio.actual().historial.length?'<p class="apr-aviso">Aún no hay registros de aprendizaje.</p>':'<ul class="apr-historial">'+servicio.actual().historial.slice(0,15).map(r=>'<li><a href="'+temaUrl(r.tema)+'">'+esc(T[r.tema]?.t||r.tema)+'</a><span>'+esc(ESTADOS[r.estado])+'</span><small>'+esc(fecha(r.fecha))+'</small></li>').join('')+'</ul>')
    hexagono(panel.querySelector('#apr-hex'),m,tiene(),esc)
  }
  function repaso(){
    const rows=Object.values(servicio.actual().dominio).filter(r=>r.repaso&&r.estado>0&&T[r.tema]).sort((a,b)=>Date.parse(a.repaso)-Date.parse(b.repaso))
    const vencidos=rows.filter(r=>Date.parse(r.repaso)<=Date.now())
    panel.innerHTML='<div class="apr-encabezado"><div><h2>Repaso</h2><p class="apr-aviso">Calendario orientativo: 1, 3, 7, 14 y 30 días según el dominio registrado.</p></div><strong>'+vencidos.length+' pendientes</strong></div>'+
      (rows.length?'<ul class="apr-repasos">'+rows.map(r=>'<li><div><a href="'+temaUrl(r.tema)+'">'+esc(T[r.tema].t)+'</a><small>'+esc(ESTADOS[r.estado])+' · '+esc(fecha(r.repaso))+(Date.parse(r.repaso)<=Date.now()?' · Por repasar':'')+'</small></div><button data-repaso="'+esc(r.tema)+'">Registrar repaso</button></li>').join('')+'</ul><div class="apr-repaso-form"></div>':'<p class="apr-aviso">Registra un dominio para iniciar tu calendario de repaso.</p>')
    panel.querySelectorAll('[data-repaso]').forEach(b=>b.onclick=()=>{const f=panel.querySelector('.apr-repaso-form');f.innerHTML='<h3>'+esc(T[b.dataset.repaso].t)+'</h3><div></div>';formulario(f.lastElementChild,b.dataset.repaso,D,servicio,esc,()=>{recalcular();pintar()})})
  }
  function pintar(pre=null){
    if(muerto||!panel.isConnected)return
    flujo?.destruir();flujo=null
    if(vista==='campos')campos()
    else if(vista==='recorridos')recorridos(pre)
    else if(vista==='progreso')progreso()
    else if(vista==='repaso')repaso()
    else mapa(vista==='global',pre)
    estado.textContent=error||(!servicio.local?'Modo público: abre el servidor local para registrar tu progreso.':'')
  }
  if(servicio.local){
    panel.innerHTML='<p class="apr-aviso">Cargando progreso…</p>'
    servicio.leer().then(()=>{if(!muerto){recalcular();pintar(idSeleccionado)}}).catch(e=>{error=e.message;pintar(idSeleccionado)})
  }else pintar()
  return {destruir(){muerto=true;flujo?.destruir()}}
}
