const $=id=>document.getElementById(id)
const estado=$('estado'), guardar=$('guardar'), opciones=$('opciones'), vista=$('vista')
const url=new URL(location.href)
const {id,version,seleccion}=Object.fromEntries(url.searchParams)
const tema=url.searchParams.get('tema')
const lectura=url.searchParams.has('lectura')
const oscuro=!lectura && ['noche','oled'].includes(tema)
if(oscuro) document.documentElement.dataset.tema=tema
const fondo=oscuro?(tema==='oled'?'#000':'#171a20'):'#fff'
const tinta=oscuro?'#e1e5ec':'#202122'
const nombres={dibujo:'Dibujo · Excalidraw',formula:'Fórmula · MathLive',grafica:'Funciones · Plotly',
  geometria:'Geometría · JSXGraph',tres:'Superficie · Three.js',datos:'Datos · Plotly',
  mermaid:'Diagrama · Mermaid',simbolo:'Cálculo · SymPy',python:'Python · Pyodide',
  circuito:'Circuito · CircuitJS',modelo:'Modelo lineal'}
const error=e=>estado.textContent=String(e.message||e)
async function api(campos) {
  const r=await fetch('/api/laboratorio',{method:'POST',headers:{'X-Atlas':'local','Content-Type':'application/json'},
    body:JSON.stringify({id,version,...campos})})
  if (!r.ok) throw Error(r.status===409?'El vault cambió. Conserva tu trabajo y vuelve a abrir el apunte.':
    r.status===413?'El recurso supera 12 MiB.':'No se pudo completar la operación. Revisa el formato y los permisos.')
  return r.json()
}
function cargar(src) {
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    Object.assign(script,{src,onload:resolve,onerror:()=>reject(Error('No se pudo cargar '+src))})
    document.head.append(script)
  })
}
function estilos(href) {
  document.head.append(Object.assign(document.createElement('link'),{rel:'stylesheet',href}))
}
function crear(tag,props={},padre) {
  const e=Object.assign(document.createElement(tag),props)
  if(padre) padre.append(e)
  else vista.before(e)
  return e
}
function deslizador(texto,valor) {
  const fila=crear('nav')
  const label=crear('label',{textContent:texto+' '},fila)
  const input=crear('input',{type:'range',min:0.1,max:6,step:0.1,value:valor},label)
  const out=crear('output',{textContent:input.value},fila)
  input.addEventListener('input',()=>out.textContent=input.value)
  return input
}
async function abrir(tipo,valor) {
  if(tipo==='dibujo') {
    window.EXCALIDRAW_ASSET_PATH='/lab/'
    estilos('pizarra.css')
    return (await import('./pizarra.js')).iniciar(vista,valor,oscuro)
  }
  if(tipo==='formula') {
    const {MathfieldElement}=await import('./mathlive.js')
    MathfieldElement.fontsDirectory='/lab/fonts'
    MathfieldElement.soundsDirectory=null
    const campo=new MathfieldElement()
    vista.before(campo)
    campo.value=valor.trim()
    campo.mathVirtualKeyboardPolicy='manual'
    campo.focus()
    return ()=>campo.value
  }
  if(tipo==='geometria') {
    estilos('jsx.css')
    await cargar('jsx.js')
    vista.classList.add('jxgbox')
    const board=JXG.JSXGraph.initBoard('vista',{boundingbox:[-6,5,6,-5],axis:true,showNavigation:!lectura,showCopyright:false})
    const coords=valor?JSON.parse(valor):[[-3,-2],[0,3],[3,-2]]
    if(!Array.isArray(coords)||coords.length!==3||!coords.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))) throw Error('Coordenadas inválidas')
    const puntos=coords.map(p=>board.create('point',p))
    board.create('polygon',puntos)
    return ()=>JSON.stringify(puntos.map(p=>[p.X(),p.Y()]))
  }
  if(tipo==='tres') {
    const k=deslizador('z = sin(k √(x² + y²)) · k',valor||2)
    ;(await import('./espacio.js')).superficie(vista,k,oscuro)
    return ()=>k.value
  }
  if(tipo==='circuito') {
    const params=new URLSearchParams({whiteBackground:!oscuro,hideMenu:lectura,hideSidebar:lectura,editable:!lectura})
    const frame=crear('iframe',{src:'circuit/index.html?'+params,title:'CircuitJS'},vista)
    for(let i=0;i<150;i++){
      await new Promise(r=>setTimeout(r,100))
      const app=frame.contentWindow.CircuitJS1
      if(app){
        if(valor) await app.importCircuit(valor,false)
        return ()=>app.exportCircuit()
      }
    }
    throw Error('CircuitJS no respondió')
  }
  if(tipo==='grafica'||tipo==='datos') {
    await cargar('plotly.js')
    let leer,traza
    if(tipo==='datos') {
      const csv=crear('textarea',{value:valor,placeholder:'Un par x,y por línea',ariaLabel:'Datos x,y'})
      leer=()=>{
        if(!csv.value.trim()) return ''
        const filas=csv.value.trim().split(/\r?\n/).map(s=>s.split(','))
        if(filas.some(f=>f.length!==2||f.some(n=>!n.trim()||!Number.isFinite(+n)))) throw Error('Usa pares numéricos x,y')
        traza={x:filas.map(f=>+f[0]),y:filas.map(f=>+f[1])}
        return csv.value
      }
      csv.oninput=actualizar
    } else {
      const cfg=valor?JSON.parse(valor):{}
      const a=deslizador('Amplitud',cfg.a||1)
      const f=crear('select',{ariaLabel:'Función'},a.closest('nav'))
      for(const key of ['sin','cos','atan','abs']) f.add(new Option(key+'(x)',key))
      f.value=cfg.f||'sin'
      leer=()=>{
        const x=Array.from({length:401},(_,i)=>i/20-10)
        traza={x,y:x.map(t=>a.value*Math[f.value](t))}
        return JSON.stringify({a:a.value,f:f.value})
      }
      f.onchange=a.oninput=actualizar
    }
    function actualizar(){
      try {
        if(!leer()) return Plotly.purge(vista)
        Plotly.react(vista,[traza],{margin:{t:25},paper_bgcolor:fondo,plot_bgcolor:fondo,font:{color:tinta},xaxis:{gridcolor:oscuro?'#393e47':'#eee'},yaxis:{gridcolor:oscuro?'#393e47':'#eee'}},{responsive:true,displaylogo:false,displayModeBar:!lectura})
        estado.textContent='Vista interactiva · arrastra para ampliar'
      } catch(e){error(e)}
    }
    actualizar()
    return leer
  }
  const campo=crear('textarea',{placeholder:tipo==='simbolo'?'Expresión en x · + − * / ^ sin cos exp log sqrt':'',value:valor,ariaLabel:nombres[tipo],rows:10})
  if(tipo==='modelo'){
    campo.rows=18
    campo.placeholder='JSON con modelo lineal-v1, pendiente, intercepto, desde, hasta y pasos'
    return ()=>JSON.stringify(JSON.parse(campo.value))
  }
  const fila=crear('nav')
  const boton=crear('button',{textContent:tipo==='mermaid'?'Representar':'Ejecutar'},fila)
  if(tipo==='mermaid'){
    await cargar('mermaid.js')
    mermaid.initialize({startOnLoad:false,securityLevel:'strict',htmlLabels:false,theme:oscuro?'dark':'default'})
    boton.onclick=async()=>{
      try {
        const {svg}=await mermaid.render('diagrama',campo.value)
        vista.replaceChildren(new Image())
        vista.firstChild.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
      }catch(e){if(lectura) throw e; error(e)}
    }
    if(valor) await boton.onclick()
  }else{
    fila.append('Ejecuta únicamente código de confianza. Límite de 60 segundos.')
    const salida=crear('pre',{},vista)
    vista.style.overflow='auto'
    let worker,timer
    function parar(){
      worker.terminate()
      worker=null
      clearTimeout(timer)
      boton.textContent='Ejecutar'
    }
    boton.onclick=()=>{
      if(worker){parar(); salida.textContent='Interrumpido';return}
      worker=new Worker('python.js')
      salida.textContent='Calculando…'
      boton.textContent='Detener'
      timer=setTimeout(()=>{parar();salida.textContent='Tiempo agotado'},60000)
      worker.onmessage=e=>{salida.textContent=String(e.data)||'Terminado';parar()}
      worker.onerror=e=>{salida.textContent=e.message;parar()}
      worker.postMessage({tipo,valor:campo.value})
    }
  }
  return ()=>campo.value
}
function descartar(){return guardar.disabled||confirm('¿Descartar los cambios sin guardar?')}
$('cerrar').onclick=()=>{if(descartar()) parent.postMessage('cerrar',location.origin)}
async function inicio(){
  const {items,escenas}=await api({accion:'listar'})
  const lista=new Map()
  function agregar(k,label,datos){lista.set(k,datos);opciones.add(new Option(label,k))}
  for(const [tipo,label] of Object.entries(nombres)) agregar(tipo,'Nuevo · '+label,{tipo,valor:''})
  items.forEach((item,i)=>agregar(String(i),'Editar '+(i+1)+' · '+nombres[item.tipo],{...item,pos:i}))
  Object.keys(escenas).forEach((escena,i)=>agregar(escena,'Editar · Dibujo '+(i+1),{escena,tipo:'dibujo'}))
  if(seleccion?.startsWith('bloque-')){
    const coincidencias=items.flatMap((item,i)=>item.clave===seleccion?[i]:[])
    const n=Number(url.searchParams.get('orden'))
    if(coincidencias[n]!=null) lista.set(seleccion,lista.get(String(coincidencias[n])))
  }
  opciones.value=lista.has(seleccion)?String(lista.get(seleccion).pos??seleccion):'dibujo'
  if(seleccion && !lista.has(seleccion)) {
    opciones.selectedIndex=-1
    estado.textContent='No se identificó el bloque. Elige un recurso del menú.'
  }
  const original=opciones.value
  opciones.onchange=()=>{
    if(!descartar()){opciones.value=original;return}
    url.searchParams.set('seleccion',opciones.value)
    location.replace(url)
  }
  if(!original) return
  let {tipo,pos,valor,escena}=lista.get(original)
  if(escena) {
    const r=await fetch('/api/recursos/'+escena)
    if(!r.ok) throw Error('Dibujo no disponible')
    valor=await r.text()
  }
  estado.textContent=escena?'El archivo puede estar enlazado desde varios apuntes.':pos==null?'Se añadirá al final del apunte.':'Se actualizará el bloque seleccionado.'
  const leer=await abrir(tipo,valor)
  const copia=crear('button',{textContent:'Descargar borrador',hidden:true},document.querySelector('header'))
  copia.onclick=()=>{
    try{
      const uri=URL.createObjectURL(new Blob([leer()],{type:'application/octet-stream'}))
      const enlace=document.createElement('a')
      enlace.href=uri
      enlace.download=tipo==='dibujo'?'borrador.excalidraw':'borrador-'+tipo+'.txt'
      enlace.click()
      setTimeout(()=>URL.revokeObjectURL(uri),30000)
    }catch(e){error(e)}
  }
  guardar.disabled=false
  guardar.onclick=async()=>{
    guardar.disabled=opciones.disabled=$('cerrar').disabled=true
    try{
      await api({accion:'guardar',tipo,pos,escena,valor:leer()})
      parent.postMessage('guardado',location.origin)
    }catch(e){error(e);copia.hidden=false;guardar.disabled=opciones.disabled=$('cerrar').disabled=false}
  }
}
if(lectura){
  document.body.classList.add('lectura')
  window.representar=async(tipo,valor)=>{
    if(tipo==='dibujo'){
      window.EXCALIDRAW_ASSET_PATH='/lab/'
      return (await import('./pizarra.js')).pintar(valor)
    }
    if(tipo==='simbolo'){
      vista.textContent=valor
      vista.className='expresion'
      return
    }
    if(!['geometria','tres','grafica','datos','circuito','mermaid'].includes(tipo)) throw Error()
    await abrir(tipo,valor)
  }
}else inicio().catch(error)
