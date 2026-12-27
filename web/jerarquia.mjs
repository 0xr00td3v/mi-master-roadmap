// Proyección del árbol editorial. No cambia IDs, temas, referencias ni relaciones.
export const padreDe = (T, k) => T[k]?.p ?? null

export function ejeDe(T, raiz, k) {
  if (typeof k !== 'string' || !Object.hasOwn(T, k) || k === raiz) return null
  while (T[k].p && T[k].p !== raiz) k = T[k].p
  return T[k].p === raiz ? k : null
}

// Limita la profundidad relativa, manteniendo el orden canónico de cada rama.
export function proyectar(T, raiz, profundidad = 2) {
  if (!Object.hasOwn(T, raiz)) throw new Error('Tema de navegación desconocido')
  if (profundidad !== Infinity && (!Number.isInteger(profundidad) || profundidad < 0))
    throw new Error('Profundidad inválida')
  const temas = Object.create(null)
  function visitar(k, d, p) {
    const original = T[k]
    const h = d < profundidad ? original.h.slice() : []
    temas[k] = {...original, k: d === 0 ? 'raiz' : original.k, p, d, h}
    for (const hijo of h) visitar(hijo, d + 1, k)
  }
  visitar(raiz, 0, null)
  return temas
}

const PASO = 150
const radioDe = d => PASO * (d === 1 ? 1.45 : d ** 1.55)

// El primer anillo y sus ramas inmediatas tienen arcos iguales. Más abajo, solo
// dentro de una rama, se distribuye el ángulo según el número de hojas visibles.
export function disponerJerarquia(T, raiz) {
  const hojas = new Map(), posiciones = new Map(), grupos = new Map(), orden = []
  function contar(k) {
    const h = T[k].h
    const n = h.length ? h.reduce((s, c) => s + contar(c), 0) : 1
    hojas.set(k, n)
    return n
  }
  contar(raiz)
  const n = T[raiz].h.length || 1
  const inicio = -Math.PI / 2 - Math.PI / n
  function colocar(k, a0, a1, g) {
    const t = T[k], a = (a0 + a1) / 2
    const hermanos = t.p ? T[t.p].h : []
    const escalon = t.d >= 3 && !t.h.length && hermanos.length > 5
      ? (hermanos.indexOf(k) % 3) * .28 * PASO * Math.sqrt(t.d) : 0
    const r = radioDe(t.d) + escalon
    posiciones.set(k, {x: Math.cos(a) * r, y: Math.sin(a) * r, a})
    grupos.set(k, g)
    orden.push(k)
    const h = t.h
    if (!h.length) return
    const iguales = t.d <= 1
    const total = iguales ? h.length : hojas.get(k)
    const margen = t.d === 1 ? Math.min(.06, (a1-a0)*.05) : 0
    const arco = a1-a0-2*margen
    let ini = a0+margen
    h.forEach((c,i) => {
      const fin = ini + arco * (iguales ? 1 : hojas.get(c)) / total
      colocar(c, ini, fin, t.d === 0 ? i : g)
      ini = fin
    })
  }
  colocar(raiz, inicio, inicio + 2 * Math.PI, -1)
  return {posiciones, grupos, orden}
}
