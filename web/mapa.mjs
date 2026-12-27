// Mapa jerárquico de una proyección del temario, sobre un lienzo radial.
// Zoom con la rueda o los botones, arrastrar para desplazar, pasar el ratón para ver la ruta
// y clic para abrir un tema. La disposición se calcula una vez y no se mueve.

import { disponerJerarquia } from './jerarquia.mjs'

const NODO = { raiz: 9, grupo: 6.5, area: 4.6, subtema: 3.2, nivel: 2.4, concepto: 1.7 }
// Zoom mínimo a partir del cual se escribe la etiqueta de cada tipo de tema
const ETIQUETA = { raiz: 0, grupo: 0, area: 0.42, subtema: 1.1, nivel: 2.2, concepto: 3.6 }
export function mapa(canvas, { T, raiz, notas = {}, colorDe, colorNodo, alAbrir, alPasar }) {
  const ctx = canvas.getContext('2d')
  const css = getComputedStyle(document.documentElement)
  const tinta = css.getPropertyValue('--fg').trim() || '#3e4349'
  const fondo = css.getPropertyValue('--fondo').trim()

  const {posiciones:pos, grupos:grupoDe, orden} = disponerJerarquia(T, raiz)
  const compacto = orden.length <= 260
  const radios = [...pos.values()].map(p=>Math.hypot(p.x,p.y)).sort((a,b)=>a-b)
  // La vista inicial incluye todos los nodos proyectados, incluso el más lejano.
  const radio = Math.max(170, radios.at(-1) + (compacto ? 110 : 60))

  /* ---- rejilla espacial para encontrar el tema bajo el puntero ---- */
  const CELDA = 24, rejilla = new Map()
  const celda = (x, y) => `${Math.floor(x / CELDA)},${Math.floor(y / CELDA)}`
  for (const k of orden) {
    const p = pos.get(k), c = celda(p.x, p.y)
    if (!rejilla.has(c)) rejilla.set(c, [])
    rejilla.get(c).push(k)
  }
  function buscar(wx, wy, r) {
    let mejor = null, d = r * r
    const c0 = Math.floor((wx - r) / CELDA), c1 = Math.floor((wx + r) / CELDA)
    const f0 = Math.floor((wy - r) / CELDA), f1 = Math.floor((wy + r) / CELDA)
    for (let i = c0; i <= c1; i++) for (let j = f0; j <= f1; j++) {
      for (const k of rejilla.get(`${i},${j}`) || []) {
        const p = pos.get(k), dd = (p.x - wx) ** 2 + (p.y - wy) ** 2
        if (dd < d) { d = dd; mejor = k }
      }
    }
    return mejor
  }

  /* ---- vista ---- */
  let ancho = 0, alto = 0, dpr = 1
  const vista = { k: 1, x: 0, y: 0 }
  let encima = null, resaltados = new Set(), foco = null, pendiente = false, encuadreInicial = true
  const color = k => colorNodo?.(k) || (grupoDe.get(k) < 0 ? tinta : colorDe(grupoDe.get(k)))
  const ajustar = () => {
    vista.k = Math.min(ancho, alto) / (2 * radio)
    vista.x = ancho / 2
    vista.y = alto / 2
  }
  const pantalla = (p) => [p.x * vista.k + vista.x, p.y * vista.k + vista.y]
  const mundo = (sx, sy) => [(sx - vista.x) / vista.k, (sy - vista.y) / vista.k]
  const caminoDe = (k) => { const out = []; for (let x = k; x; x = T[x].p) out.push(x); return out }

  function medir() {
    const r = canvas.parentElement
    const primera = !ancho
    if(!primera && (r.clientWidth!==ancho || r.clientHeight!==alto)){
      detener()
      vista.x+=(r.clientWidth-ancho)/2
      vista.y+=(r.clientHeight-alto)/2
    }
    ancho = r.clientWidth; alto = r.clientHeight; dpr = Math.min(2,devicePixelRatio || 1)
    canvas.width = ancho * dpr; canvas.height = alto * dpr
    canvas.style.width = ancho + 'px'; canvas.style.height = alto + 'px'
    if (primera || encuadreInicial) ajustar()
    pintar()
  }
  function pintar() {
    if (pendiente) return
    pendiente = requestAnimationFrame(dibujar)
  }

  // Una miniatura reutilizable evita rasterizar miles de ramas en cada fotograma.
  const panoramica=document.createElement('canvas')
  panoramica.width=panoramica.height=compacto?1:2304
  const extension=radios.at(-1)+40
  const escalaBase=panoramica.width/(extension*2)
  const base=panoramica.getContext('2d')
  if(!compacto){
    base.translate(panoramica.width/2,panoramica.height/2)
    base.scale(escalaBase,escalaBase)
    for(const externas of [false,true]){
      base.beginPath()
      for(const k of orden){
        const t=T[k]
        if(!t.p || (t.d>4)!==externas) continue
        const a=pos.get(t.p), b=pos.get(k)
        base.moveTo(a.x,a.y)
        base.lineTo(b.x,b.y)
      }
      base.strokeStyle=externas?'rgba(119,132,149,.065)':'rgba(119,132,149,.22)'
      base.lineWidth=.8/escalaBase
      base.stroke()
    }
    for(const k of orden){
      const p=pos.get(k)
      base.fillStyle=color(k)
      base.beginPath()
      base.arc(p.x,p.y,NODO[T[k].k]*.72/escalaBase,0,2*Math.PI)
      base.fill()
    }
  }
  const principales=orden.filter(k=>T[k].d<=2)

  function dibujar() {
    pendiente = false
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = fondo
    ctx.fillRect(0, 0, ancho, alto)
    const [x0, y0] = mundo(-20, -20), [x1, y1] = mundo(ancho + 20, alto + 20)
    const dentro = (p) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1
    const destacado = new Set(encima ? caminoDe(encima) : [])
    if (foco) for (const x of caminoDe(foco)) destacado.add(x)

    const general=!compacto && vista.k<.46
    const hayBusqueda=resaltados.size>0
    const visibles=general ? new Set([...principales,...destacado,...resaltados,...Object.keys(notas).filter(k=>pos.has(k))]) : orden
    if(general){
      const r=extension*vista.k
      ctx.globalAlpha=hayBusqueda ? .22 : 1
      ctx.drawImage(panoramica,vista.x-r,vista.y-r,2*r,2*r)
      ctx.globalAlpha=1
    }else if(compacto){
      // La pertenencia se lee por el color de su categoría, no por una fuerza física.
      for(const k of orden){
        const t=T[k]
        if(!t.p) continue
        const a=pos.get(k), b=pos.get(t.p)
        if(!dentro(a) && !dentro(b)) continue
        ctx.strokeStyle=color(k)
        ctx.globalAlpha=t.d===1?.75:.42
        ctx.lineWidth=t.d===1?1.7:1.05
        ctx.beginPath()
        ctx.moveTo(b.x*vista.k+vista.x,b.y*vista.k+vista.y)
        ctx.lineTo(a.x*vista.k+vista.x,a.y*vista.k+vista.y)
        ctx.stroke()
      }
      ctx.globalAlpha=1
    }else{
      ctx.lineWidth=.65
      ctx.strokeStyle='rgba(120,130,135,.30)'
      ctx.beginPath()
      for(const k of orden){
        const t=T[k]
        if(!t.p) continue
        const a=pos.get(k), b=pos.get(t.p)
        if(!dentro(a) && !dentro(b)) continue
        ctx.moveTo(b.x*vista.k+vista.x,b.y*vista.k+vista.y)
        ctx.lineTo(a.x*vista.k+vista.x,a.y*vista.k+vista.y)
      }
      ctx.stroke()
    }

    // ruta destacada y ramas del tema bajo el puntero
    if (destacado.size) {
      ctx.lineWidth = 2
      for (const k of destacado) {
        const t = T[k]
        if (!t.p) continue
        ctx.strokeStyle = color(k)
        const [ax, ay] = pantalla(pos.get(k)), [bx, by] = pantalla(pos.get(t.p))
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ax, ay); ctx.stroke()
      }
      if (encima) {
        ctx.lineWidth = 1.2
        ctx.strokeStyle = color(encima)
        const [ax, ay] = pantalla(pos.get(encima))
        ctx.beginPath()
        for (const c of T[encima].h) { const [cx, cy] = pantalla(pos.get(c)); ctx.moveTo(ax, ay); ctx.lineTo(cx, cy) }
        ctx.stroke()
      }
    }

    // Agrupar puntos por color reduce llamadas al lienzo durante el recorrido.
    const lotes=new Map()
    // nodos
    const escala = Math.min(2.4, Math.max(0.55, Math.sqrt(vista.k * 1.6)))
    for (const k of visibles) {
      const p = pos.get(k)
      if (!dentro(p)) continue
      const t = T[k], [sx, sy] = pantalla(p)
      const r = NODO[t.k] * escala * (k === encima ? 1.8 : 1)
      if(!notas[k] && !resaltados.has(k) && !destacado.has(k)) {
        if(general && t.d>1) continue
        const tono=color(k)
        if(!lotes.has(tono)) lotes.set(tono,new Path2D())
        const lote=lotes.get(tono)
        lote.moveTo(sx+r,sy)
        lote.arc(sx,sy,r,0,Math.PI*2)
        continue
      }
      ctx.globalAlpha = hayBusqueda && !resaltados.has(k) && !destacado.has(k) ? 0.18 : 1
      ctx.fillStyle = color(k)
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, 6.2832); ctx.fill()
      if (notas[k]) {
        ctx.lineWidth = 1.5
        ctx.strokeStyle = notas[k].estado === 'comprendido' ? '#2b7a3d' : '#9a6a3c'
        ctx.beginPath(); ctx.arc(sx, sy, r + 2.5, 0, 6.2832); ctx.stroke()
      }
      if (resaltados.has(k)) {
        ctx.lineWidth = 2; ctx.strokeStyle = tinta
        ctx.beginPath(); ctx.arc(sx, sy, r + 3, 0, 6.2832); ctx.stroke()
      }
    }
    ctx.globalAlpha=hayBusqueda ? .22 : 1
    for(const [tono,lote] of lotes){ctx.fillStyle=tono;ctx.fill(lote)}
    ctx.globalAlpha = 1

    // etiquetas: por importancia y sin solaparse
    const ocupado = []
    // En los primeros niveles las etiquetas tampoco deben ocultar otros nodos.
    if (compacto) for (const k of visibles) {
      const [x,y] = pantalla(pos.get(k)), r = NODO[T[k].k] * escala + 1
      ocupado.push([x-r,y-r,2*r,2*r])
    }
    const libre = (x, y, w, h) => !ocupado.some((o) => x < o[0] + o[2] && x + w > o[0] && y < o[1] + o[3] && y + h > o[1])
    const candidatos = []
    for (const k of visibles) {
      const t = T[k]
      if ((movimiento || arrastre) && t.d>2 && !destacado.has(k)) continue
      if (!compacto && vista.k < ETIQUETA[t.k] && !destacado.has(k) && !resaltados.has(k)) continue
      const p = pos.get(k)
      if (!dentro(p)) continue
      candidatos.push(k)
    }
    candidatos.sort((a, b) => Number(b===foco)-Number(a===foco) || Number(b===encima)-Number(a===encima) || (destacado.has(b) - destacado.has(a)) || (resaltados.has(b) - resaltados.has(a)) || T[a].d - T[b].d)
    let escritas = 0
    for (const k of candidatos) {
      if (escritas > 900) break
      const t = T[k], [sx, sy] = pantalla(pos.get(k))
      const grande = k===foco || k===encima ? 16 : t.d <= 1 ? (ancho<550?12:15) : t.d === 2 ? 13 : 12
      ctx.font = `${t.d <= 2 ? 'bold ' : ''}${grande}px Georgia, serif`
      const texto = t.k === 'area' ? `${t.orden_area || t.a} · ${t.t}` : t.k === 'nivel' ? `${t.n} · ${t.t}` : t.t
      const w = Math.min(ancho - 12,ctx.measureText(texto).width + 6), h = grande + 4
      const derecha = Math.cos(pos.get(k).a) >= 0 || t.d === 0
      const centrado=t.d===0 || (compacto && t.d===1)
      const nodoR=NODO[t.k]*escala+4
      const lado=derecha?sx+nodoR:sx-nodoR-w
      const arriba=sy-nodoR-h, abajo=sy+nodoR
      const centro=sx-w/2
      const radialArriba=Math.sin(pos.get(k).a)<0
      const vertical=compacto && Math.abs(Math.sin(pos.get(k).a))>.85
      const lugares=centrado ? [[centro,arriba],[centro,abajo],[lado,sy-h/2]]
        : vertical ? [[centro,radialArriba?arriba:abajo],[lado,sy-h/2],[centro,radialArriba?abajo:arriba]]
        : [[lado,sy-h/2],[centro,arriba],[centro,abajo]]
      if(compacto) lugares.push([lado,arriba],[lado,abajo],[derecha?sx-nodoR-w:sx+nodoR,sy-h/2],[centro,arriba-h],[centro,abajo+h])
      let elegido=null
      for(const [x,y] of lugares){
        const lx=Math.max(6,Math.min(ancho-w-6,x))
        if(y>=2 && y+h<=alto-2 && libre(lx,y,w,h)){elegido=[lx,y];break}
      }
      if(!elegido) continue
      const [lx,ly]=elegido, textoY=ly+h/2
      ocupado.push([lx,ly,w,h])
      if (compacto && Math.abs(textoY-sy)>h+nodoR) {
        ctx.strokeStyle=color(k)
        ctx.globalAlpha=.55
        ctx.lineWidth=1
        ctx.beginPath()
        ctx.moveTo(sx,sy+(textoY>sy?nodoR:-nodoR))
        ctx.lineTo(Math.max(lx+4,Math.min(lx+w-4,sx)),textoY>sy?ly:ly+h)
        ctx.stroke()
        ctx.globalAlpha=1
      }
      ctx.lineJoin='round'
      ctx.lineWidth=4
      ctx.strokeStyle=fondo
      ctx.fillStyle=destacado.has(k)||t.d<=1?color(k):tinta
      ctx.textBaseline='middle'
      ctx.strokeText(texto,lx+3,textoY+.5,w-6)
      ctx.fillText(texto,lx+3,textoY+.5,w-6)
      escritas++
    }
  }

  /* Cámara: zoom anclado al cursor, inercia y recorridos interrumpibles. */
  const reducido=matchMedia('(prefers-reduced-motion: reduce)')
  let arrastre=null, animacion=0, destinoZoom=null, movimiento=false
  function detener(){
    cancelAnimationFrame(animacion)
    movimiento=false
    destinoZoom=null
  }
  function animar(ms,paso){
    const inicio=performance.now()
    movimiento=true
    encima=null
    alPasar?.(null)
    function avanzar(ahora){
      const t=reducido.matches?1:Math.min(1,Math.max(0,(ahora-inicio)/ms))
      paso(t)
      if(t===1) detener()
      else animacion=requestAnimationFrame(avanzar)
      pintar()
    }
    avanzar(inicio)
  }
  function viajar(x,y,k){
    encuadreInicial=false
    detener()
    const [ox,oy]=mundo(ancho/2,alto/2)
    const origen=vista.k
    const distancia=Math.hypot(x-ox,y-oy)*Math.min(origen,k)/Math.max(1,Math.min(ancho,alto))
    const arco=Math.min(3.5,Math.log1p(distancia))
    animar(560+180*arco,t=>{
      const u=t*t*(3-2*t)
      // Alejar al atravesar ramas lejanas para conservar el contexto.
      vista.k=origen*(k/origen)**u*Math.exp(-4*arco*u*(1-u))
      vista.x=ancho/2-(ox+(x-ox)*u)*vista.k
      vista.y=alto/2-(oy+(y-oy)*u)*vista.k
    })
  }
  const zoom=(factor,sx=ancho/2,sy=alto/2)=>{
    encuadreInicial=false
    const fin=Math.min(40,Math.max(.018,(destinoZoom??vista.k)*factor))
    detener()
    destinoZoom=fin
    const inicio=vista.k
    const [x,y]=mundo(sx,sy)
    animar(260,t=>{
      vista.k=inicio*(fin/inicio)**(1-(1-t)**4)
      vista.x=sx-x*vista.k
      vista.y=sy-y*vista.k
    })
  }
  canvas.addEventListener('wheel',ev=>{
    ev.preventDefault()
    const r=canvas.getBoundingClientRect()
    const delta=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?alto:1)
    zoom(Math.exp(-Math.max(-1,Math.min(1,delta*.002))),ev.clientX-r.left,ev.clientY-r.top)
  },{passive:false})
  function objetivo(ev){
    const r=canvas.getBoundingClientRect()
    const [x,y]=mundo(ev.clientX-r.left,ev.clientY-r.top)
    return buscar(x,y,10/vista.k)
  }
  canvas.addEventListener('pointerdown',ev=>{
    if(!ev.isPrimary || ev.button!==0) return
    detener()
    arrastre={x:ev.clientX,y:ev.clientY,px:ev.clientX,py:ev.clientY,ox:vista.x,oy:vista.y,
      vx:0,vy:0,tiempo:ev.timeStamp,movido:false}
    canvas.setPointerCapture(ev.pointerId)
  })
  canvas.addEventListener('pointermove',ev=>{
    if(!ev.isPrimary) return
    const a=arrastre
    if(a){
      const dx=ev.clientX-a.x,dy=ev.clientY-a.y
      if(!a.movido && Math.hypot(dx,dy)<4) return
      a.movido=true
      encuadreInicial=false
      const dt=Math.max(4,ev.timeStamp-a.tiempo)
      const mezcla=1-Math.exp(-dt/35)
      a.vx+=((ev.clientX-a.px)/dt-a.vx)*mezcla
      a.vy+=((ev.clientY-a.py)/dt-a.vy)*mezcla
      a.tiempo=ev.timeStamp
      a.px=ev.clientX
      a.py=ev.clientY
      vista.x=a.ox+dx
      vista.y=a.oy+dy
      encima=null
      alPasar?.(null)
      canvas.style.cursor='grabbing'
      return pintar()
    }
    if(movimiento) return
    const r=canvas.getBoundingClientRect(), k=objetivo(ev)
    if(k!==encima){
      encima=k
      canvas.style.cursor=k?'pointer':'grab'
      pintar()
    }
    alPasar?.(k,ev.clientX-r.left,ev.clientY-r.top)
  })
  canvas.addEventListener('pointerup',ev=>{
    if(!ev.isPrimary || !arrastre) return
    const a=arrastre
    arrastre=null
    canvas.style.cursor='grab'
    if(!a.movido){
      const k=objetivo(ev)
      if(k) alAbrir?.(k)
    }else if(!reducido.matches && ev.timeStamp-a.tiempo<90){
      const {x,y}=vista
      const intensidad=Math.min(1,2/Math.hypot(a.vx,a.vy))*Math.exp(-(ev.timeStamp-a.tiempo)/60)
      animar(720,t=>{
        const avance=150*intensidad*(1-Math.exp(-4.8*t))
        vista.x=x+a.vx*avance
        vista.y=y+a.vy*avance
      })
    }else pintar()
  })
  canvas.addEventListener('pointercancel',()=>{arrastre=null;canvas.style.cursor='grab'})
  canvas.addEventListener('pointerleave',()=>{if(!arrastre && encima){ encima=null; alPasar?.(null); pintar() }})
  canvas.addEventListener('dblclick',ev=>{
    const r=canvas.getBoundingClientRect()
    zoom(2,ev.clientX-r.left,ev.clientY-r.top)
  })
  const observador=new ResizeObserver(medir)
  observador.observe(canvas.parentElement)
  medir()
  return {
    zoom,
    ajustar(){
      foco=null
      resaltados.clear()
      viajar(0,0,Math.min(ancho,alto)/(2*radio))
      encuadreInicial=true
    },
    centrar(k){
      const p=pos.get(k)
      if(!p) return
      foco=k
      viajar(p.x,p.y,[.55,.85,1.2,1.9,3,5][Math.min(5,T[k].d)])
    },
    seleccionar(k){ detener();foco=pos.has(k)?k:null;resaltados.clear();pintar() },
    resaltar(ids){ detener();foco=null;resaltados=new Set(ids.filter(k=>pos.has(k)));pintar() },
    destruir(){ detener();cancelAnimationFrame(pendiente);observador.disconnect() }
  }
}
