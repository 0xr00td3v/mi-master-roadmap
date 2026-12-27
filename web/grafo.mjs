// Grafo de fuerzas en canvas (d3-force), al estilo de Quartz y Obsidian:
// arrastrar nodos, zoom con la rueda, desplazar el fondo, resaltar vecinos y abrir con clic.
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, forceX, forceY } from 'd3-force'

const PALETA = ['#3366cc', '#14866d', '#ac6600', '#9c27b0', '#d33', '#00838f', '#6d4c41', '#5c6bc0', '#7cb342', '#c2185b', '#455a64', '#ef6c00']
export const colorDe = (i) => PALETA[i % PALETA.length]
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function grafo(canvas, { nodos, enlaces, centro = null, alAbrir, etiquetas = 'auto', fuerza = 1, inicial, alPasar, local = false }) {
  const ctx = canvas.getContext('2d')
  const css = getComputedStyle(document.documentElement)
  const tinta = css.getPropertyValue('--fg').trim()
  const tenue = css.getPropertyValue('--faint').trim()
  const linea = css.getPropertyValue('--rule').trim()
  const fondo = css.getPropertyValue('--soft').trim()
  const porId = new Map(nodos.map((n) => [n.id, n]))
  const vecinos = new Map(nodos.map((n) => [n.id, new Set()]))
  for (const e of enlaces) {
    vecinos.get(e.source)?.add(e.target)
    vecinos.get(e.target)?.add(e.source)
  }
  let ancho = 0, alto = 0, dpr = 1
  const vista = { k: 1, x: 0, y: 0, ...inicial?.vista }
  let pausa = inicial?.pausa || false
  let opacidad = .85
  for (const n of nodos) {
    n.radioOriginal = n.r
    const anterior = inicial?.posiciones.get(n.id)
    if (anterior) Object.assign(n, anterior)
  }
  let encima = null, arrastrando = null, desplazando = null, movido = false, inicioPuntero = null
  let autoEncuadre = local && !inicial

  const sim = forceSimulation(nodos)
    .force('link', forceLink(enlaces).id((d) => d.id).distance((e) => (local ? 64 : e.tipo === 'req' ? 60 : 80) * fuerza).strength(local ? .5 : .6))
    .force('charge', forceManyBody().strength((local ? -125 : -170) * fuerza))
    .force('center', forceCenter(0, 0).strength(local ? .18 : 1))
    .force('x', forceX(0).strength(n=>local && n.id===centro ? .12 : .04))
    .force('y', forceY(0).strength(n=>local && n.id===centro ? .12 : .04))
    .force('collide', forceCollide((d) => d.r + (local ? 9 : 6)).iterations(local ? 2 : 1))
    .velocityDecay(local ? .36 : .4)
    .on('tick', () => {
      if (autoEncuadre) encuadrarPosiciones()
      dibujar()
    })
  // En el minimapa el tema central también participa en la simulación.
  // Precalentar lo justo para que el dibujo arranque legible, sin congelarlo.
  if (!local && centro && porId.get(centro)) Object.assign(porId.get(centro), { fx: 0, fy: 0 })
  if (local && !quieto()) sim.tick(40)
  if (pausa) sim.stop()
  else if (quieto()) {
    sim.stop().tick(300)
  }

  function encuadrarPosiciones() {
    if (!nodos.length || !ancho || !alto) return
    const izq=Math.min(...nodos.map(n=>n.x-n.r)), der=Math.max(...nodos.map(n=>n.x+n.r))
    const arriba=Math.min(...nodos.map(n=>n.y-n.r)), abajo=Math.max(...nodos.map(n=>n.y+n.r))
    vista.k=local ? Math.max(.08,Math.min(1.7,(ancho-30)/Math.max(1,der-izq),(alto-66)/Math.max(1,abajo-arriba))) :
      Math.max(.2,Math.min(2,ancho/(der-izq+140),alto/(abajo-arriba+90)))
    vista.x=(ancho-(izq+der)*vista.k)/2
    vista.y=(alto-(arriba+abajo)*vista.k)/2
  }

  function medir() {
    const r = canvas.getBoundingClientRect()
    const anteriorAncho=ancho, anteriorAlto=alto
    dpr = Math.min(2,window.devicePixelRatio || 1)
    ancho = r.width
    alto = r.height
    canvas.width = Math.round(ancho * dpr)
    canvas.height = Math.round(alto * dpr)
    if (!vista.iniciada) Object.assign(vista, { x: ancho / 2, y: alto / 2, iniciada: true })
    else if(local && anteriorAncho && anteriorAlto) {
      vista.x+=(ancho-anteriorAncho)/2
      vista.y+=(alto-anteriorAlto)/2
    }
    if (autoEncuadre) encuadrarPosiciones()
    dibujar()
  }
  const mundo = (px, py) => [(px - vista.x) / vista.k, (py - vista.y) / vista.k]
  function nodoEn(px, py) {
    const [x, y] = mundo(px, py)
    let mejor = null, d2 = Infinity
    for (const n of nodos) {
      const d = (n.x - x) ** 2 + (n.y - y) ** 2
      if (d < (n.r + 5) ** 2 && d < d2) (mejor = n), (d2 = d)
    }
    return mejor
  }
  function dibujar() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = fondo
    ctx.fillRect(0, 0, ancho, alto)
    ctx.setTransform(dpr * vista.k, 0, 0, dpr * vista.k, dpr * vista.x, dpr * vista.y)
    const foco = encima || (centro && porId.get(centro))
    const cerca = foco ? vecinos.get(foco.id) : null
    for (const e of enlaces) {
      const s = e.source, t = e.target
      const activo = foco && (s === foco || t === foco)
      ctx.globalAlpha = foco && !activo ? opacidad * (local ? .82 : .22) : opacidad
      ctx.strokeStyle = local ? t.color : activo ? tinta : linea
      ctx.lineWidth = local ? (activo ? 1.7 : 1.25) / vista.k : (e.tipo === 'req' ? 1.3 : 0.9) / Math.sqrt(vista.k)
      ctx.setLineDash(local || e.tipo === 'req' ? [] : [4, 3])
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(t.x, t.y)
      ctx.stroke()
      if (e.tipo === 'req') flecha(s, t)
      if (e.ambos) flecha(t, s)
    }
    ctx.setLineDash([])
    for (const n of nodos) {
      const atenuado = foco && n !== foco && !cerca.has(n.id)
      ctx.globalAlpha = atenuado ? (local ? .85 : .25) : 1
      ctx.beginPath()
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      ctx.fillStyle = n.color
      ctx.fill()
      if (n.id === centro || n === encima) {
        ctx.lineWidth = 2 / vista.k
        ctx.strokeStyle = tinta
        ctx.stroke()
      }
      if (n.marca) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + 3, 0, Math.PI * 2)
        ctx.lineWidth = 1.2 / vista.k
        ctx.strokeStyle = n.marca
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    if (local) { etiquetasLocales(foco, cerca); return }
    const tam = 12 / vista.k
    ctx.font = `${tam}px Georgia, serif`
    ctx.textAlign = 'center'
    for (const n of nodos) {
      const ver = etiquetas !== 'ninguna' && (etiquetas === 'todas' || n.id === centro || n === encima || (cerca && cerca.has(n.id)) || vista.k > 1.6 || n.grande)
      if (!ver) continue
      const atenuado = foco && n !== foco && !cerca.has(n.id)
      ctx.globalAlpha = atenuado ? 0.3 : 1
      ctx.fillStyle = n === foco ? tinta : tenue
      ctx.fillText(n.label, n.x, n.y - n.r - 4 / vista.k)
    }
    ctx.globalAlpha = 1
  }
  // Texto del mapa pequeño: tamaño independiente del zoom, saltos de línea y
  // áreas libres para evitar superposiciones. El nodo bajo el puntero tiene prioridad.
  function etiquetasLocales(foco, cerca) {
    if(etiquetas==='ninguna') return
    ctx.setTransform(dpr,0,0,dpr,0,0)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    const cajas=nodos.map(n=>{
      const x=n.x*vista.k+vista.x,y=n.y*vista.k+vista.y,r=n.r*vista.k+3
      return [x-r,y-r,2*r,2*r]
    })
    const libre=(x,y,w,h)=>!cajas.some(c=>x<c[0]+c[2]&&x+w>c[0]&&y<c[1]+c[3]&&y+h>c[1])
    const candidatos=[...new Set([encima,porId.get(centro),...nodos.filter(n=>n.grande),...nodos.filter(n=>vista.k>1.45&&cerca?.has(n.id))].filter(Boolean))]
    for(const n of candidatos){
      const principal=n===encima||n.id===centro
      ctx.font=`${principal?'bold ':''}12px Georgia, serif`
      const limite=Math.max(50,ancho-22), lineas=[]
      let texto=''
      for(const palabra of n.label.split(/\s+/)){
        const siguiente=texto?texto+' '+palabra:palabra
        if(texto && ctx.measureText(siguiente).width>limite){lineas.push(texto);texto=palabra}
        else texto=siguiente
      }
      if(texto) lineas.push(texto)
      const maxLineas=principal?3:2
      if(lineas.length>maxLineas){
        const final=lineas.splice(maxLineas-1).join(' ')
        let recorte=final
        while(recorte.length>1&&ctx.measureText(recorte+'…').width>limite) recorte=recorte.slice(0,-1)
        lineas.push(recorte+'…')
      }
      if(!lineas.length) continue
      const w=Math.min(limite,Math.max(...lineas.map(l=>ctx.measureText(l).width)))+6,h=lineas.length*15+4
      const sx=n.x*vista.k+vista.x,sy=n.y*vista.k+vista.y,r=n.r*vista.k+6
      if(sx<0||sx>ancho||sy<0||sy>alto) continue
      const x=Math.max(3,Math.min(ancho-w-3,sx-w/2))
      const opciones=[[x,sy-r-h],[x,sy+r],[sx+r,sy-h/2],[sx-r-w,sy-h/2]]
      let lugar=opciones.find(([a,b])=>a>=2&&b>=2&&a+w<=ancho-2&&b+h<=alto-2&&libre(a,b,w,h))
      if(!lugar&&principal) lugar=[x,Math.max(2,Math.min(alto-h-2,sy-r-h))]
      if(!lugar) continue
      const [lx,ly]=lugar
      cajas.push([lx,ly,w,h])
      ctx.globalAlpha=n===foco||principal?1:.9
      ctx.strokeStyle=fondo
      ctx.fillStyle=principal?tinta:n.color
      ctx.lineWidth=3
      ctx.lineJoin='round'
      lineas.forEach((l,i)=>{
        const y=ly+9+i*15
        ctx.strokeText(l,lx+w/2,y,w-6)
        ctx.fillText(l,lx+w/2,y,w-6)
      })
    }
    ctx.globalAlpha=1
    ctx.textBaseline='alphabetic'
  }
  function flecha(s, t) {
    const ang = Math.atan2(t.y - s.y, t.x - s.x)
    const x = t.x - Math.cos(ang) * (t.r + 2), y = t.y - Math.sin(ang) * (t.r + 2)
    const l = 6 / Math.sqrt(vista.k)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x - l * Math.cos(ang - 0.4), y - l * Math.sin(ang - 0.4))
    ctx.lineTo(x - l * Math.cos(ang + 0.4), y - l * Math.sin(ang + 0.4))
    ctx.closePath()
    ctx.fillStyle = ctx.strokeStyle
    ctx.fill()
  }
  const pos = (ev) => {
    const r = canvas.getBoundingClientRect()
    return [ev.clientX - r.left, ev.clientY - r.top]
  }
  canvas.addEventListener('pointerdown', (ev) => {
    const [px, py] = pos(ev)
    const n = nodoEn(px, py)
    movido = false
    inicioPuntero=[px,py]
    autoEncuadre=false
    canvas.setPointerCapture(ev.pointerId)
    if (n) {
      arrastrando = n
      if (!local && !pausa && !quieto()) sim.alphaTarget(0.3).restart()
    } else desplazando = [px - vista.x, py - vista.y]
  })
  canvas.addEventListener('pointermove', (ev) => {
    const [px, py] = pos(ev)
    if ((arrastrando||desplazando) && !movido && inicioPuntero && Math.hypot(px-inicioPuntero[0],py-inicioPuntero[1])<4) return
    if (arrastrando) {
      if(!movido&&local&&!pausa&&!quieto()) sim.alpha(Math.max(sim.alpha(),.55)).alphaTarget(.28).restart()
      const [x, y] = mundo(px, py)
      arrastrando.fx = x
      arrastrando.fy = y
      arrastrando.x = x
      arrastrando.y = y
      arrastrando.vx=arrastrando.vy=0
      movido = true
      dibujar()
    } else if (desplazando) {
      vista.x = px - desplazando[0]
      vista.y = py - desplazando[1]
      movido = true
      dibujar()
    } else {
      const n = nodoEn(px, py)
      if (n !== encima) {
        encima = n
        alPasar?.(n?.id)
        canvas.style.cursor = n ? 'pointer' : 'grab'
        dibujar()
      }
    }
  })
  canvas.addEventListener('pointerup', (ev) => {
    const n = arrastrando
    if (n && (local || n.id !== centro)) {
      n.fx = null
      n.fy = null
    }
    sim.alphaTarget(0)
    if(local&&n&&movido&&!pausa){
      if(quieto()){sim.stop().alpha(.45).tick(70);dibujar()}
      else sim.alpha(Math.max(.35,sim.alpha())).restart()
    }
    arrastrando = null
    desplazando = null
    inicioPuntero=null
    if (!movido) {
      const [px, py] = pos(ev)
      const hit = nodoEn(px, py)
      if (hit) alAbrir?.(hit.id)
    }
  })
  canvas.addEventListener('pointercancel', () => {
    if (arrastrando && (local || arrastrando.id !== centro)) arrastrando.fx = arrastrando.fy = null
    arrastrando = desplazando = inicioPuntero = null
    sim.alphaTarget(0)
  })
  canvas.addEventListener('pointerleave', () => {
    if (!arrastrando && encima) {
      encima = null
      alPasar?.(null)
      dibujar()
    }
  })
  canvas.addEventListener(
    'wheel',
    (ev) => {
      ev.preventDefault()
      autoEncuadre=false
      const [px, py] = pos(ev)
      const f = Math.exp(-ev.deltaY * 0.0015)
      const k = Math.min(6, Math.max(local?.08:.2, vista.k * f))
      vista.x = px - ((px - vista.x) * k) / vista.k
      vista.y = py - ((py - vista.y) * k) / vista.k
      vista.k = k
      dibujar()
    },
    { passive: false },
  )
  const obs = new ResizeObserver(medir)
  obs.observe(canvas)
  medir()
  return {
    estado() {
      return {vista:{...vista}, pausa, posiciones:new Map(nodos.map(({id,x,y})=>[id,{x,y}]))}
    },
    pausar(valor) {
      pausa = valor
      if (pausa) sim.stop()
      else if (!quieto()) sim.alpha(.45).restart()
    },
    ajustar({repulsion, tension, distancia, gravedad, radio, lineas, nombres}) {
      sim.force('charge').strength(-repulsion)
      sim.force('link').strength(tension).distance(distancia)
      sim.force('x').strength(gravedad)
      sim.force('y').strength(gravedad)
      sim.force('center').strength(Math.min(1,gravedad*25))
      for (const n of nodos) n.r = n.radioOriginal * radio
      sim.force('collide').radius(n=>n.r+6)
      opacidad = lineas
      etiquetas = nombres
      if (!pausa && quieto()) sim.stop().alpha(.5).tick(100)
      else if (!pausa) sim.alpha(.45).restart()
      dibujar()
    },
    encuadrar() {
      if(local) autoEncuadre=true
      encuadrarPosiciones()
      dibujar()
    },
    zoom(f) {
      vista.k = Math.min(6, Math.max(0.2, vista.k * f))
      dibujar()
    },
    resaltar(id) {
      encima = porId.get(id) || null
      dibujar()
    },
    destruir() {
      sim.stop()
      obs.disconnect()
    },
  }
}

export function controles(panel, dibujo) {
  if (!dibujo) return
  panel.innerHTML = `<summary>Apariencia y física</summary>
    <form class="red-filtros">
      ${[['repulsion','Repulsión',170,10,600,10],['tension','Fuerza de enlace',.6,.05,1,.05],
      ['distancia','Distancia',80,25,200,5],['gravedad','Centrado',.04,0,.15,.01],
      ['radio','Radio',1,.5,2,.1],['lineas','Opacidad',.85,.05,1,.05]].map(([k,n,v,min,max,paso])=>
        `<label>${n}<input type="range" name="${k}" min="${min}" max="${max}" step="${paso}" value="${v}"></label>`).join('')}
      <label>Etiquetas<select name="nombres"><option value="auto">Automáticas</option><option value="todas">Todas</option><option value="ninguna">Ninguna</option></select></label>
      <button type="button" data-pausa>Pausar</button><button type="button" data-fit>Encuadrar</button>
      <button type="reset">Restablecer</button>
    </form>`
  const form=panel.querySelector('form')
  const pausa=panel.querySelector('[data-pausa]')
  const actualizar=()=> {
    const valores=Object.fromEntries(new FormData(form))
    for (const k in valores) if (k!=='nombres') valores[k]=Number(valores[k])
    dibujo.ajustar(valores)
  }
  let parada=dibujo.estado().pausa
  const pausar = valor => {
    parada=valor
    dibujo.pausar(valor)
    pausa.textContent=valor?'Reanudar':'Pausar'
  }
  if (parada) pausar(true)
  pausa.onclick=()=>pausar(!parada)
  panel.querySelector('[data-fit]').onclick=()=>dibujo.encuadrar()
  form.oninput=actualizar
  form.onreset=()=>queueMicrotask(()=>{pausar(false); actualizar(); dibujo.encuadrar()})
  return actualizar
}
