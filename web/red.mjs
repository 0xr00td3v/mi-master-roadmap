// Los índices se construyen al abrir el explorador por primera vez.
const tiposOrden = new Set(['requiere', 'recomienda', 'continua'])
const historia = new Set(['deriva', 'autor'])
export function indexar(T, aristas) {
  const vecinos = new Map(), niveles = new Map()
  function conectar(a, r, b, origen) {
    if (!vecinos.has(a)) vecinos.set(a, [])
    if (!vecinos.has(b)) vecinos.set(b, [])
    vecinos.get(a).push({ a, r, b, origen, inversa: false })
    vecinos.get(b).push({ a: b, r, b: a, origen, inversa: true })
  }
  for (const fila of aristas) conectar(...fila)
  for (const [k, t] of Object.entries(T)) {
    if (t.p) conectar(k, 'pertenece', t.p, 'árbol')
    for (const grupo of t.clasificaciones_relacionadas || []) conectar(k,'pertenece',grupo,'clasificación compartida')
    let x = k
    while (x && !T[x].n) x = T[x].p
    if (x) niveles.set(k, String(T[x].n))
  }
  return { vecinos, niveles, T }
}

function base(e, sugeridas) {
  return e.r === 'requiere' || (sugeridas && tiposOrden.has(e.r))
}

// La validación de la compilación garantiza un DAG. Cada requisito aparece una vez.
export function ordenar({ vecinos }, tema, sugeridas) {
  const pasos = [], vistos = new Set(), pila = [[tema, false]]
  while (pila.length) {
    const [k, fin] = pila.pop()
    if (fin) pasos.push(k)
    else if (!vistos.has(k)) {
      vistos.add(k)
      pila.push([k, true])
      for (const e of [...(vecinos.get(k) || [])].reverse()) {
        if (!e.inversa && base(e, sugeridas)) pila.push([e.b, false])
      }
    }
  }
  return pasos
}

export function explorar({ T, vecinos, niveles }, { tema, vista, profundidad, area, nivel, sugeridas }) {
  const global = vista === 'global'
  function admite(e) {
    if (global) return !e.inversa && T[e.a]?.k === 'area' && T[e.b]?.k === 'area'
    if (vista === 'bases') return !e.inversa && base(e, sugeridas)
    if (vista === 'usos') return e.r === 'aplica' ? !e.inversa : e.inversa && base(e, sugeridas)
    if (vista === 'historia') return historia.has(e.r)
    if (vista === 'cruces') return e.origen === 'clasificación compartida' || (T[e.b]?.a && T[e.a]?.a && T[e.b].a !== T[e.a].a)
    return true
  }
  const cola = global ? Object.keys(T).filter(k => T[k].k === 'area') : [tema]
  const dist = new Map(cola.map(k => [k, 0])), vistos = new Set(), filas = []
  for (const k of cola) {
    const salto = dist.get(k) + 1
    if (salto > (global ? 1 : profundidad)) continue
    for (const e of vecinos.get(k) || []) {
      if (!admite(e)) continue
      const clave = (e.inversa ? [e.b, e.r, k] : [k, e.r, e.b]).join('|')
      if (vistos.has(clave)) continue
      vistos.add(clave)
      // Solo expandir temas. Una referencia compartida no implica relación.
      if (T[e.b] && !dist.has(e.b)) {
        cola.push(e.b)
        dist.set(e.b, salto)
      }
      if (area && T[e.b]?.a !== area && !(global && T[k].a === area)) continue
      if (!global && nivel && niveles.get(e.b) !== nivel) continue
      filas.push({ ...e, salto })
    }
  }
  return filas
}
