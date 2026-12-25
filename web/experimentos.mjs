import LZString from 'lz-string'

const elemento = (tipo, texto) => {
  const el = document.createElement(tipo)
  if (texto != null) el.textContent = texto
  return el
}

export function simular(config) {
  const {modelo,pendiente,intercepto,desde,hasta,pasos} = config
  if (modelo !== 'lineal-v1') throw Error('Modelo desconocido')
  if (![pendiente,intercepto,desde,hasta].every(n=>Number.isFinite(n) && Math.abs(n)<=1e6)
      || hasta-desde < 1e-6 || !Number.isInteger(pasos) || pasos<2 || pasos>500)
    throw Error('Comprueba el intervalo y los parámetros. Usa de 2 a 500 pasos.')
  return Array.from({length:pasos+1},(_,i)=>{
    const x = desde+(hasta-desde)*i/pasos
    return [x,pendiente*x+intercepto]
  })
}

function tabla(filas) {
  const tabla = elemento('table')
  for (const [i,fila] of filas.entries()) {
    const tr = tabla.insertRow()
    for (const valor of fila) tr.append(elemento(i ? 'td' : 'th',valor))
  }
  return tabla
}

function ensayo(figura) {
  const config = JSON.parse(figura.dataset.config)
  simular(config)
  const campos = new Map()
  const panel = elemento('div')
  const salida = elemento('div')
  salida.setAttribute('aria-live','polite')
  function dibujar() {
    salida.replaceChildren()
    for (const [clave,input] of campos) config[clave] = input.valueAsNumber
    try {
      const filas = simular(config)
      const ejes = ['x','y'].map(k=>config[k] ? k+' ('+String(config[k]).slice(0,32)+')' : k)
      const canvas = elemento('canvas')
      canvas.width=800
      canvas.height=360
      canvas.setAttribute('aria-label','Predicción del modelo lineal. Valores en la tabla.')
      const c = canvas.getContext('2d')
      const ys = filas.map(f=>f[1])
      const min = Math.min(...ys), max = Math.max(...ys)
      c.strokeStyle = c.fillStyle = getComputedStyle(figura).color
      c.lineWidth=2
      c.font='18px Georgia'
      c.fillText(ejes[1],10,22)
      c.fillText(ejes[0],390,345)
      c.fillText(max.toPrecision(4),3,50)
      if (min !== max) c.fillText(min.toPrecision(4),3,294)
      c.fillText(String(config.desde),115,325)
      c.textAlign='right'
      c.fillText(String(config.hasta),775,325)
      c.moveTo(115,30); c.lineTo(115,300); c.lineTo(775,300); c.stroke()
      c.beginPath()
      c.strokeStyle=getComputedStyle(figura).getPropertyValue('--enlace').trim()
      c.lineWidth=3
      filas.forEach(([,y],i)=>c.lineTo(115+i*660/config.pasos, max===min?170:290-245*(y-min)/(max-min)))
      c.stroke()
      const detalles = elemento('details')
      detalles.append(elemento('summary','Datos simulados y configuración para reproducir'),tabla([ejes,...filas]),elemento('pre',JSON.stringify(config,null,2)))
      salida.append(canvas,detalles)
    } catch (e) { salida.textContent=e.message }
  }
  for (const [clave,titulo] of Object.entries({pendiente:'Pendiente',intercepto:'Intercepto',desde:'Desde',hasta:'Hasta',pasos:'Pasos'})) {
    const label = elemento('label',titulo+' ')
    const input = elemento('input')
    input.type='number'
    input.step=clave==='pasos'?'1':'any'
    input.value=config[clave]
    input.oninput=dibujar
    campos.set(clave,input)
    label.append(input)
    panel.append(label)
  }
  figura.append(elemento('p','Predicción · y = pendiente × x + intercepto'), panel,salida)
  dibujar()
}

export function escena(texto) {
  const bloque = /```(compressed-json|json)\s+([\s\S]*?)```/.exec(texto)
  let json = bloque ? bloque[2] : texto
  if (bloque?.[1]==='compressed-json') {
    if (json.length>500000) throw Error('Escena comprimida demasiado grande')
    json=LZString.decompressFromBase64(json.replace(/\s/g,''))
  }
  const datos=JSON.parse(json)
  const trazos=datos.elements.filter(e=>!e.isDeleted)
  if (!trazos.length || trazos.length>3000 || trazos.some(e=>![e.x,e.y,e.width,e.height].every(Number.isFinite)))
    throw Error('Escena vacía, inválida o demasiado extensa')
  return trazos
}

function dibujo(texto) {
  const elementos=escena(texto)
  const canvas=elemento('canvas')
  const c=canvas.getContext('2d')
  const x=Math.min(...elementos.map(e=>e.x)), y=Math.min(...elementos.map(e=>e.y))
  const ancho=Math.max(...elementos.map(e=>e.x+e.width))-x+48
  const alto=Math.max(...elementos.map(e=>e.y+e.height))-y+48
  const escala=Math.min(2,1800/ancho,1500/alto)
  canvas.width=Math.max(1,ancho*escala)
  canvas.height=Math.max(1,alto*escala)
  c.fillStyle='#fff'
  c.fillRect(0,0,canvas.width,canvas.height)
  c.scale(escala,escala)
  c.translate(24-x,24-y)
  let omitidos=0
  for (const e of elementos) {
    const w=e.width,h=e.height
    c.save()
    c.translate(e.x+w/2,e.y+h/2)
    c.rotate(e.angle||0)
    c.translate(-w/2,-h/2)
    c.globalAlpha=(e.opacity??100)/100
    c.strokeStyle=e.strokeColor||'#222'
    c.fillStyle=e.backgroundColor||'transparent'
    c.lineWidth=e.strokeWidth||1
    if (e.strokeStyle==='dashed') c.setLineDash([8,6])
    c.beginPath()
    if (e.type==='text') {
      c.fillStyle=c.strokeStyle
      c.font=(e.fontSize||18)+'px sans-serif'
      c.textBaseline='top'
      String(e.text).split('\n').forEach((s,i)=>c.fillText(s,0,i*(e.fontSize||18)*(e.lineHeight||1.2)))
    } else if (e.type==='rectangle') c.rect(0,0,w,h)
    else if (e.type==='ellipse') c.ellipse(w/2,h/2,w/2,h/2,0,0,Math.PI*2)
    else if (e.type==='diamond') {
      c.moveTo(w/2,0); c.lineTo(w,h/2); c.lineTo(w/2,h); c.lineTo(0,h/2); c.closePath()
    } else if (['line','arrow','freedraw'].includes(e.type)) {
      for (const [px,py] of e.points) c.lineTo(px,py)
      if (e.type==='arrow' && e.points.length>1) {
        const [a,b]=e.points.at(-2), [u,v]=e.points.at(-1)
        const angulo=Math.atan2(v-b,u-a)
        for (const delta of [-0.45,0.45]) {
          c.moveTo(u,v)
          c.lineTo(u-12*Math.cos(angulo+delta),v-12*Math.sin(angulo+delta))
        }
      }
    } else omitidos++
    if (['rectangle','ellipse','diamond'].includes(e.type)) c.fill()
    c.stroke()
    c.restore()
  }
  const detalle=elemento('details')
  detalle.open=true
  detalle.append(elemento('summary','Vista simplificada de Excalidraw'+(omitidos?' · elementos omitidos: '+omitidos:'')),canvas)
  canvas.setAttribute('aria-label','Dibujo de Excalidraw')
  canvas.onclick=()=>canvas.classList.toggle('ampliada')
  return detalle
}

export async function activar(panel,signal) {
  for (const a of panel.querySelectorAll('.nota .footnote-ref a,.nota a.footnote-backref')) {
    a.onclick=e=>{ e.preventDefault(); document.getElementById(a.hash.slice(1))?.scrollIntoView() }
  }
  for (const figura of panel.querySelectorAll('.modelo')) {
    try { ensayo(figura) }
    catch { figura.append(elemento('p','Configuración no válida. Revisa el modelo y los parámetros.')) }
  }
  for (const ficha of panel.querySelectorAll('.adjunto')) {
    const tipo=ficha.dataset.tipo
    if (!['application/x-excalidraw','text/csv','application/json'].includes(tipo)) continue
    try {
      const r=await fetch(ficha.querySelector('a').href+'?vista=1',{signal,cache:'no-store'})
      if (!r.ok) throw Error()
      const vista=tipo==='application/x-excalidraw'?dibujo(await r.text()):tabla(await r.json())
      if (!signal.aborted) ficha.after(vista)
    } catch {
      if (!signal.aborted) ficha.after(elemento('small',' · Vista no disponible. Revisa el archivo original.'))
    }
  }
}
