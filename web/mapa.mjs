// Mapa completo del temario: todos los temas en un árbol radial sobre canvas.
// Zoom con la rueda o los botones, arrastrar para desplazar, pasar el ratón para ver la ruta
// y clic para abrir un tema. La disposición se calcula una vez y no se mueve.

const NODO = { raiz: 9, grupo: 6.5, area: 4.6, subtema: 3.2, nivel: 2.4, concepto: 1.7 }
// Zoom mínimo a partir del cual se escribe la etiqueta de cada tipo de tema
const ETIQUETA = { raiz: 0, grupo: 0, area: 0.42, subtema: 1.1, nivel: 2.2, concepto: 3.6 }
const PASO = 150
// Radio por profundidad: crece más deprisa hacia fuera, donde hay muchos más temas
const radioDe = (d) => PASO * d ** 1.55

export function mapa(canvas, { T, raiz, notas = {}, colorDe, alAbrir, alPasar }) {
  const ctx = canvas.getContext('2d')
  const css = getComputedStyle(document.documentElement)
  const tinta = css.getPropertyValue('--fg').trim() || '#3e4349'
  const fondo = css.getPropertyValue('--fondo').trim()

  /* ---- disposición radial: cada rama recibe un ángulo proporcional a sus hojas ---- */
  const hojas = new Map()
  const contar = (k) => {
    const h = T[k].h
    const n = h.length ? h.reduce((s, c) => s + contar(c), 0) : 1
    hojas.set(k, n)
    return n
  }
  contar(raiz)
  const pos = new Map(), grupoDe = new Map(), orden = []
  const colocar = (k, a0, a1, g) => {
    const t = T[k], a = (a0 + a1) / 2
    // las hojas de listas largas se escalonan en tres anillos para no amontonarse
    const hermanos = t.p ? T[t.p].h : []
    const escalon = !t.h.length && hermanos.length > 5 ? (hermanos.indexOf(k) % 3) * 0.28 * PASO * Math.sqrt(t.d) : 0
    const r = radioDe(t.d) + escalon
    pos.set(k, { x: Math.cos(a) * r, y: Math.sin(a) * r, a })
    grupoDe.set(k, g)
    orden.push(k)
    let ini = a0
    const total = hojas.get(k)
    for (const c of t.h) {
      const fin = ini + (a1 - a0) * hojas.get(c) / total
      colocar(c, ini, fin, t.d === 0 ? T[raiz].h.indexOf(c) : g)
      ini = fin
    }
  }
  colocar(raiz, -Math.PI / 2, Math.PI * 1.5, -1)
  // encuadre inicial: el radio que contiene al 97 % de los temas
  const radios = [...pos.values()].map((p) => Math.hypot(p.x, p.y)).sort((a, b) => a - b)
  const radio = radios[Math.floor(radios.length * 0.97)] + 40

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
  let encima = null, resaltados = new Set(), foco = null, pendiente = false
  const color = (k) => (grupoDe.get(k) < 0 ? tinta : colorDe(grupoDe.get(k)))
  const ajustar = () => {
    vista.k = Math.min(ancho, alto) / (2 * radio)
    vista.x = ancho / 2
    vista.y = alto / 2
  }
  const pantalla = (p) => [p.x * vista.k + vista.x, p.y * vista.k + vista.y]
  const mundo = (sx, sy) => [(sx - vista.x) / vista.k, (sy - vista.y) / vista.k]
  const caminoDe = (k) => { const out = []; for (let x = k; x; x = T[x].p) out.push(x); return out }

  function medir() {
    const r = canvas.parentElement.getBoundingClientRect()
    const primera = !ancho
    ancho = r.width; alto = r.height; dpr = devicePixelRatio || 1
    canvas.width = ancho * dpr; canvas.height = alto * dpr
    canvas.style.width = ancho + 'px'; canvas.style.height = alto + 'px'
    if (primera) ajustar()
    pintar()
  }
  function pintar() {
    if (pendiente) return
    pendiente = true
    requestAnimationFrame(dibujar)
  }

  function dibujar() {
    pendiente = false
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = fondo
    ctx.fillRect(0, 0, ancho, alto)
    const [x0, y0] = mundo(-20, -20), [x1, y1] = mundo(ancho + 20, alto + 20)
    const dentro = (p) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1
    const destacado = new Set(encima ? caminoDe(encima) : [])
    if (foco) for (const x of caminoDe(foco)) destacado.add(x)

    // enlaces padre → hijo
    ctx.lineWidth = 0.6
    ctx.strokeStyle = 'rgba(120,130,135,.22)'
    ctx.beginPath()
    for (const k of orden) {
      const t = T[k]
      if (!t.p) continue
      const a = pos.get(k), b = pos.get(t.p)
      if (!dentro(a) && !dentro(b)) continue
      const [ax, ay] = pantalla(a), [bx, by] = pantalla(b)
      ctx.moveTo(bx, by); ctx.lineTo(ax, ay)
    }
    ctx.stroke()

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

    // nodos
    const escala = Math.min(2.4, Math.max(0.55, Math.sqrt(vista.k * 1.6)))
    const hayBusqueda = resaltados.size > 0
    for (const k of orden) {
      const p = pos.get(k)
      if (!dentro(p)) continue
      const t = T[k], [sx, sy] = pantalla(p)
      const r = NODO[t.k] * escala * (k === encima ? 1.8 : 1)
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
    ctx.globalAlpha = 1

    // etiquetas: por importancia y sin solaparse
    const ocupado = []
    const libre = (x, y, w, h) => !ocupado.some((o) => x < o[0] + o[2] && x + w > o[0] && y < o[1] + o[3] && y + h > o[1])
    const candidatos = []
    for (const k of orden) {
      const t = T[k]
      if (vista.k < ETIQUETA[t.k] && !destacado.has(k) && !resaltados.has(k)) continue
      const p = pos.get(k)
      if (!dentro(p)) continue
      candidatos.push(k)
    }
    candidatos.sort((a, b) => (destacado.has(b) - destacado.has(a)) || (resaltados.has(b) - resaltados.has(a)) || T[a].d - T[b].d)
    let escritas = 0
    for (const k of candidatos) {
      if (escritas > 900) break
      const t = T[k], [sx, sy] = pantalla(pos.get(k))
      const grande = t.d <= 1 ? 15 : t.d === 2 ? 13 : 12
      ctx.font = `${t.d <= 2 ? 'bold ' : ''}${grande}px Georgia, serif`
      const texto = t.k === 'area' ? `${t.a} · ${t.t}` : t.k === 'nivel' ? `${t.n} · ${t.t}` : t.t
      const w = ctx.measureText(texto).width + 6, h = grande + 4
      const derecha = Math.cos(pos.get(k).a) >= 0 || t.d === 0
      const lx = derecha ? sx + 7 : sx - 7 - w, ly = sy - h / 2
      if (!destacado.has(k) && !libre(lx, ly, w, h)) continue
      ocupado.push([lx, ly, w, h])
      ctx.fillStyle = 'rgba(255,255,255,.82)'
      ctx.fillRect(lx, ly, w, h)
      ctx.fillStyle = destacado.has(k) || t.d <= 1 ? color(k) : tinta
      ctx.textBaseline = 'middle'
      ctx.fillText(texto, lx + 3, sy + 0.5)
      escritas++
    }
  }

  /* ---- interacción ---- */
  let arrastre = null, movido = false
  const zoom = (factor, sx = ancho / 2, sy = alto / 2) => {
    const k = Math.min(40, Math.max(0.05, vista.k * factor))
    vista.x = sx - (sx - vista.x) * (k / vista.k)
    vista.y = sy - (sy - vista.y) * (k / vista.k)
    vista.k = k
    pintar()
  }
  canvas.addEventListener('wheel', (ev) => {
    ev.preventDefault()
    const r = canvas.getBoundingClientRect()
    zoom(Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top)
  }, { passive: false })
  canvas.addEventListener('pointerdown', (ev) => {
    arrastre = { x: ev.clientX, y: ev.clientY, vx: vista.x, vy: vista.y }
    movido = false
    canvas.setPointerCapture(ev.pointerId)
  })
  canvas.addEventListener('pointermove', (ev) => {
    const r = canvas.getBoundingClientRect()
    if (arrastre) {
      const dx = ev.clientX - arrastre.x, dy = ev.clientY - arrastre.y
      if (Math.abs(dx) + Math.abs(dy) > 3) movido = true
      vista.x = arrastre.vx + dx; vista.y = arrastre.vy + dy
      canvas.style.cursor = 'grabbing'
      return pintar()
    }
    const [wx, wy] = mundo(ev.clientX - r.left, ev.clientY - r.top)
    const k = buscar(wx, wy, 10 / vista.k)
    if (k !== encima) {
      encima = k
      canvas.style.cursor = k ? 'pointer' : 'grab'
      alPasar?.(k, ev.clientX - r.left, ev.clientY - r.top)
      pintar()
    } else if (k) alPasar?.(k, ev.clientX - r.left, ev.clientY - r.top)
  })
  canvas.addEventListener('pointerup', () => {
    if (arrastre && !movido && encima) alAbrir?.(encima)
    arrastre = null
    canvas.style.cursor = encima ? 'pointer' : 'grab'
  })
  canvas.addEventListener('pointerleave', () => { if (!arrastre && encima) { encima = null; alPasar?.(null); pintar() } })
  canvas.addEventListener('dblclick', (ev) => {
    const r = canvas.getBoundingClientRect()
    zoom(2, ev.clientX - r.left, ev.clientY - r.top)
  })

  const observador = new ResizeObserver(medir)
  observador.observe(canvas.parentElement)
  medir()

  return {
    zoom,
    ajustar: () => { ajustar(); pintar() },
    centrar(k, k2 = Math.max(vista.k, 2.4)) {
      const p = pos.get(k)
      if (!p) return
      foco = k
      vista.k = k2
      vista.x = ancho / 2 - p.x * k2
      vista.y = alto / 2 - p.y * k2
      pintar()
    },
    resaltar(ids) { resaltados = new Set(ids); pintar() },
    destruir() { observador.disconnect() },
  }
}
