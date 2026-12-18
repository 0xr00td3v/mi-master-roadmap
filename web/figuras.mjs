import dagre from '@dagrejs/dagre'
import { esc, url, math } from './lectura.mjs'
import { icon, ideas, pages, ideaKey, profile, states } from './base.mjs'

const fmt = (n) => Number(n.toFixed(2)).toLocaleString('es-ES')
const path = (d, stroke = 'currentColor', width = 1, other = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" ${other}/>`
const label = (x, y, text, cls = '', align = 'middle') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${align}">${esc(text)}</text>`
const curve = (func, x1, x2, X, Y) =>
  Array.from({ length: 161 }, (_, i) => {
    const x = x1 + ((x2 - x1) * i) / 160
    return (i ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(func(x)).toFixed(2)
  }).join('')

function tangent(a, w) {
  const h = 256,
    X = (x) => w * 0.47 + (x * w) / 5.9,
    Y = (y) => h - 54 - y * 41
  const x = X(a),
    y = Y(a * a)
  let lines = '',
    ticks = ''
  for (let i = -5; i <= 6; i++) lines += path(`M${X(i / 2)},0V${h}`, 'var(--grid)')
  for (let i = -2; i <= 9; i++) lines += path(`M0,${Y(i / 2)}H${w}`, 'var(--grid)')
  for (const i of [-2, -1, 0, 1, 2]) ticks += label(X(i) - (i === 0 ? 12 : 0), Y(0) + 17, i, 'tick')
  for (const i of [1, 2, 3, 4]) ticks += label(X(0) - 10, Y(i) + 4, i, 'tick', 'end')
  const axis = path(
    `M0,${Y(0)}H${w - 3}m-6,-3l6,3 -6,3 M${X(0)},${h}V4m-3,6l3,-6 3,6`,
    'var(--axis)',
    1.2,
  )
  const tangent = path(
    curve((z) => 2 * a * z - a * a, -3, 3.4, X, Y),
    'var(--ink)',
    1.8,
    'stroke-dasharray="7 5"',
  )
  const guide = path(
    `M${x},${Y(0)}V${y}H${X(0)}`,
    'var(--blue)',
    1.1,
    'stroke-dasharray="3 4" opacity=".68"',
  )
  const dot = `<circle cx="${x}" cy="${y}" r="5.6" stroke="var(--bg)" stroke-width="2" fill="var(--blue)"/>`
  const sign = a >= 0 ? 1 : -1
  const tag = label(
    x + sign * 15,
    y + 18,
    `P (${fmt(a)}, ${fmt(a * a)})`,
    'point',
    sign === 1 ? 'start' : 'end',
  )
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Parábola y tangente con pendiente ${fmt(a * 2)}">${lines}${axis}${ticks}${guide}${tangent}${path(
    curve((z) => z * z, -2.4, 2.4, X, Y),
    'var(--blue)',
    2.8,
  )}${dot}${tag}${label(w - 14, Y(0) - 10, 'x', 'axis')}${label(X(0) + 15, 18, 'y', 'axis')}</svg>`
}
function pendulum(len, w) {
  const T = 2 * Math.PI * Math.sqrt(len / 9.81),
    X = (t) => 24 + (t * (w - 45)) / 8,
    Y = (v) => 115 - v * 74
  let drawing = path(`M24 10V201M24 115H${w - 10}`, 'var(--axis)')
  for (let i = 1; i <= 8; i++) {
    drawing += path(`M${X(i)} 12V201`, 'var(--grid)') + label(X(i), 222, i, 'tick')
  }
  return `<svg viewBox="0 0 ${w} 240" role="img" aria-label="Oscilación ideal de periodo ${fmt(T)} segundos">${drawing}${path(
    curve((t) => Math.cos((2 * Math.PI * t) / T), 0, 8, X, Y),
    'var(--blue)',
    2.5,
  )}${label(15, 19, 'θ', 'axis')}${label(w - 21, 100, 't (s)', 'axis')}</svg>`
}
function limit(e, w) {
  const X = (x) => w / 2 + ((x - 1) * (w - 54)) / 4,
    Y = (y) => 128 - (y - 2) * 51
  const area = (x, y, width, height, color) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}" opacity=".12"/>`
  const lines = [-1, 0, 1, 2, 3]
    .map((i) => path(`M${X(i)},0V232`, 'var(--grid)') + label(X(i), 248, i, 'tick'))
    .join('')
  const bands =
    area(0, Y(2 + e), w, 102 * e, 'var(--blue)') +
    area(X(1 - e), 4, X(1 + e) - X(1 - e), 226, 'var(--ink)')
  const cross = path(`M0,128H${w} M${X(1)} 0V232`, 'var(--axis)', 1, 'stroke-dasharray="4 4"')
  const axes = path(`M${X(0)} 0V232M0 230H${w}`, 'var(--axis)')
  return `<svg viewBox="0 0 ${w} 255" aria-label="Recta y bandas de tolerancia con hueco en (1,2)" role="img">
    ${lines}${bands}${cross}${axes}${path(
      curve((x) => x + 1, -1, 3, X, Y),
      'var(--blue)',
      2.5,
    )}
    <circle cx="${X(1)}" cy="128" r="6" stroke="var(--blue)" stroke-width="2.5" fill="var(--bg)"/>
    ${label(X(1) + 12, 148, '(1, 2)', 'point', 'start')}
    ${label(5, Y(2 + e) - 5, '2 + ε', 'tick', 'start')}${label(5, Y(2 - e) + 14, '2 − ε', 'tick', 'start')}</svg>`
}

export function plot(node) {
  const isT = node.dataset.plot === 'tangente',
    isL = node.dataset.plot === 'limite'
  node.classList.add('example')
  node.innerHTML = `<div class="legend"><span><b></b>${math(isT ? 'f(x)=x^2' : isL ? 'f(x)=x+1,\\quad x\\ne 1' : '\\theta(t)\\approx\\theta_0\\cos(\\sqrt{g/L}\\,t)')}</span>${isT ? '<span><b class="dashed"></b>Recta tangente</span>' : ''}<button class="icon" aria-label="Restablecer gráfica" title="Restablecer gráfica">${icon('RotateCcw', 16)}</button></div>
  <div class="chart"></div>
  <div class="control"><span></span><input type="range" aria-label="${isT ? 'Posición del punto' : isL ? 'Tolerancia de salida' : 'Longitud en metros'}" min="${isT ? -2 : 0.1}" max="${isT ? 2 : isL ? 1.9 : 4}" step="0.05" value="1"><output></output></div>`
  const input = node.querySelector('input'),
    chart = node.querySelector('.chart')
  function draw() {
    const a = +input.value,
      w = Math.max(360, Math.round(chart.clientWidth))
    chart.innerHTML = isT ? tangent(a, w) : isL ? limit(a, w) : pendulum(a, w)
    input.style.setProperty('--amount', (100 * (a - input.min)) / (input.max - input.min) + '%')
    node.querySelector('.control span').innerHTML =
      math((isT ? 'a' : isL ? '\\varepsilon' : 'L') + '=' + fmt(a).replace(',', '{,}')) +
      (isT || isL ? '' : ' m')
    node.querySelector('output').innerHTML = isT
      ? 'Pendiente ' + math("f'(a)=" + fmt(2 * a).replace(',', '{,}'))
      : isL
        ? 'Radio δ = ' + fmt(a)
        : 'Periodo ' + fmt(2 * Math.PI * Math.sqrt(a / 9.81)) + ' s'
  }
  input.oninput = draw
  node.querySelector('button').onclick = () => {
    input.value = 1
    draw()
  }
  draw()
  const observer = new ResizeObserver(draw)
  observer.observe(chart)
  return () => observer.disconnect()
}

// Vista reducida del ejemplo. El grafo ampliado conserva todas las aristas.
const branch = {
  derivada: ['limite'],
  limite: ['distancia', 'funcion', 'cuantificador'],
  distancia: ['numero'],
  funcion: ['relacion'],
  cuantificador: ['logica'],
  numero: ['conjunto'],
  relacion: ['conjunto'],
  logica: [],
  conjunto: ['objeto'],
  objeto: [],
}

export function model(root, mode = 'base', mini = false) {
  const nodes = new Map(),
    edges = []
  function visit(k, depth) {
    if (nodes.has(k)) return
    const v = ideas[k]
    nodes.set(k, { name: v.nombre, href: ideaKey(k) })
    const guided = mini && root === 'derivada'
    if (mini && !guided && depth >= 2) return
    const targets = guided ? branch[k] : v[mode]
    for (const t of targets) {
      if (!v[mode].includes(t) || (mini && !guided && nodes.size >= 9 && !nodes.has(t))) continue
      edges.push([k, t])
      visit(t, depth + 1)
    }
  }
  if (mode === 'global') {
    for (const [k, v] of Object.entries(ideas)) {
      nodes.set(k, { name: v.nombre, href: ideaKey(k) })
      for (const t of v.base) edges.push([k, t])
    }
  } else if (mode === 'areas') {
    for (const [k, v] of Object.entries(pages))
      if (v.kind === 'area') {
        nodes.set(k, { name: v.title, href: k })
        for (const t of v.requires) edges.push([k, t])
      }
  } else visit(root, 0)
  return { nodes, edges, root }
}

function wrap(name, limit) {
  const lines = ['']
  for (const word of name.split(' ')) {
    if (lines.at(-1) && lines.at(-1).length + word.length >= limit) lines.push('')
    lines[lines.length - 1] = (lines.at(-1) + ' ' + word).trim()
  }
  return lines
}
export function diagram({ nodes, edges, root }, mini = false) {
  const g = new dagre.graphlib.Graph()
  g.setGraph({ rankdir: 'TB', nodesep: mini ? 7 : 28, ranksep: mini ? 23 : 47, marginx: 3, marginy: 3 })
  g.setDefaultEdgeLabel(() => ({}))
  for (const [k, v] of nodes) {
    const lines = wrap(v.name, mini ? 14 : 26)
    const len = Math.max(...lines.map((l) => l.length))
    g.setNode(k, {
      ...v,
      lines,
      width: Math.max(mini ? 62 : 108, len * (mini ? 6 : 8) + (mini ? 16 : 38)),
      height: (mini ? 15 : 23) * lines.length + (mini ? 13 : 20),
    })
  }
  for (const [a, b] of edges) if (g.hasNode(a) && g.hasNode(b)) g.setEdge(a, b)
  dagre.layout(g)
  const { width, height } = g.graph()
  let out = ''
  for (const edge of g.edges()) {
    const pts = g.edge(edge).points,
      end = pts.at(-1)
    const d = pts.slice(1).reduce(
      (d, p, i) => {
        const a = pts[i],
          mid = (p.y + a.y) / 2
        return d + `C${a.x} ${mid},${p.x} ${mid},${p.x} ${p.y}`
      },
      'M' + pts[0].x + ' ' + pts[0].y,
    )
    out +=
      '<g class="edge" data-from="' +
      esc(edge.v) +
      '" data-to="' +
      esc(edge.w) +
      '">' +
      path(d, 'var(--edge)', mini ? 1 : 1.5) +
      path(`M${end.x - 3} ${end.y - 5}l3 4 3 -4`, 'var(--edge)', 1.25) +
      '</g>'
  }
  for (const k of g.nodes()) {
    const n = g.node(k),
      selected = k === root,
      state = profile.states[n.href]
    const attrs = n.href ? `href="${esc(url(n.href))}"` : ''
    const tag = n.href ? 'a' : 'g'
    out += `<${tag} ${attrs} data-node="${esc(k)}" class="vertex ${selected ? 'origin' : ''}"><g transform="translate(${n.x},${n.y})"><title>${esc(n.name + (state ? ' · ' + states[state] : ''))}</title>
    <rect x="${-n.width / 2}" y="${-n.height / 2}" width="${n.width}" height="${n.height}" rx="${mini ? 5 : 7}"/>
    ${n.lines.map((l, i) => label(0, (i - (n.lines.length - 1) / 2) * (mini ? 15 : 23) + (mini ? 4 : 5), l)).join('')}
    ${state ? `<circle class="${state}" cx="${n.width / 2 - 3}" cy="${-n.height / 2 + 3}" r="4"/>` : ''}</g></${tag}>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="network ${mini ? 'mini' : ''}" viewBox="0 0 ${width} ${height}" aria-label="Mapa de conceptos" role="group">${out}</svg>`
}

export function traceEdges(svg) {
  function focus(node) {
    const k = node?.dataset.node
    const neighbors = new Set([k])
    svg.querySelectorAll('.edge').forEach((edge) => {
      const { from, to } = edge.dataset
      const selected = k === from || k === to
      edge.classList.toggle('active', selected)
      if (selected) {
        neighbors.add(from)
        neighbors.add(to)
      }
    })
    svg
      .querySelectorAll('.vertex')
      .forEach((v) => v.classList.toggle('faded', !!k && !neighbors.has(v.dataset.node)))
    svg.classList.toggle('highlighting', !!k)
  }
  const over = (e) => focus(e.target.closest('.vertex'))
  svg.onmouseover = over
  svg.onfocusin = over
  svg.onmouseleave = svg.onfocusout = () => focus(null)
}

export function zoomable(frame, root) {
  const svg = frame.querySelector('svg.network')
  traceEdges(svg)
  const box = svg.viewBox.baseVal
  let scale,
    x,
    y,
    drag,
    moved = false
  const paint = () => {
    svg.style.transform = `translate(${x}px,${y}px) scale(${scale})`
  }
  function fit(focus = false) {
    const w = frame.clientWidth,
      h = frame.clientHeight
    scale = Math.min(1.35, (w - 30) / box.width, (h - 30) / box.height)
    x = (w - scale * box.width) / 2
    y = (h - scale * box.height) / 2
    const el = svg.querySelector('.origin g') || svg.querySelector('.vertex g')
    if (focus && el) {
      scale = 1
      const matrix = el.transform.baseVal[0].matrix
      x = w / 2 - matrix.e
      y = h / 3 - matrix.f
    }
    paint()
  }
  function zoom(factor, px = frame.clientWidth / 2, py = frame.clientHeight / 2) {
    const next = Math.max(0.02, Math.min(4, scale * factor)),
      k = next / scale
    x = px - (px - x) * k
    y = py - (py - y) * k
    scale = next
    paint()
  }
  svg.style.width = box.width + 'px'
  svg.style.height = box.height + 'px'
  frame.onpointerdown = (e) => {
    moved = false
    drag = [e.clientX, e.clientY, x, y]
  }
  frame.onpointermove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag[0],
      dy = e.clientY - drag[1]
    if (Math.hypot(dx, dy) > 4) {
      moved = true
      frame.setPointerCapture(e.pointerId)
    }
    if (moved) {
      x = drag[2] + dx
      y = drag[3] + dy
      paint()
    }
  }
  frame.onpointerup = frame.onpointercancel = () => (drag = null)
  frame.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    },
    true,
  )
  frame.onwheel = (e) => {
    e.preventDefault()
    const rect = frame.getBoundingClientRect()
    zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - rect.left, e.clientY - rect.top)
  }
  frame.parentElement.querySelectorAll('[data-zoom]').forEach(
    (b) =>
      (b.onclick = () => {
        const z = b.dataset.zoom
        if (z === 'fit' || z === 'focus') fit(z === 'focus')
        else zoom(Number(z))
      }),
  )
  fit(root && box.width > frame.clientWidth * 2)
}

// Los diagramas del curso usan flechas y etiquetas sencillas. El resto se conserva como código.
export function sketch(code) {
  const lines = code.trim().split('\n'),
    nodes = new Map(),
    edges = []
  const header = lines.shift().trim()
  if (header === 'mindmap') {
    const stack = []
    for (const line of lines.filter((l) => l.trim())) {
      const indent = line.search(/\S/),
        key = String(nodes.size)
      while (stack.length && stack.at(-1).indent >= indent) stack.pop()
      if (stack.length) edges.push([stack.at(-1).key, key])
      stack.push({ key, indent })
      nodes.set(key, { name: line.trim().replace(/^root\(\((.+)\)\)$/, '$1') })
    }
  } else if (/^(flowchart|graph) (LR|TD|TB)$/.test(header)) {
    for (const line of lines.filter((l) => l.trim())) {
      const row = line.trim().split(/\s*-->\s*/)
      let prev
      for (const el of row) {
        const m = el.match(/^(\w+)(?:[\[{](.+)[\]}])?$/)
        if (!m) return ''
        if (m[2] || !nodes.has(m[1])) nodes.set(m[1], { name: m[2] || m[1] })
        if (prev) edges.push([prev, m[1]])
        prev = m[1]
      }
    }
  }
  return nodes.size && nodes.size <= 80 ? diagram({ nodes, edges, root: nodes.keys().next().value }) : ''
}
