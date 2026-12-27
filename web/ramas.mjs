// Identidad visual compartida por el árbol, el mapa y su leyenda.
const ramas = {
  'fundamentos-filosoficos-y-matematicos':['#325fb4','#86b1ff','M19 7V4H5l8 8-8 8h14v-3'],
  'programacion-algoritmos-y-teoria':['#007763','#53d6b0','M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'],
  'fisica-electronica-y-arquitectura':['#985800','#ffc064','M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'],
  'sistemas-redes-y-almacenamiento':['#8232a2','#d696fa','M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4m-6 4v-4h12v4'],
  'ingenieria-de-software-infraestructura-y-datos':['#b43838','#ff8780','M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0'],
  'interaccion-graficos-y-medios':['#006e83','#52d4ed','M3 4h18v12h-5m-8 0H3zM10 9l10 5-5 1 2 6-3 1z'],
  'inteligencia-artificial-y-aprendizaje':['#944928','#f8aa82','M6 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M6 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0M14 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M22 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0M22 19a2 2 0 1 0-4 0 2 2 0 1 0 4 0M6 8l4 3m-4 5 4-3m4-2 4-5m-4 7 4 5'],
  'sistemas-fisicos-y-ciencias-interdisciplinarias':['#5651b6','#aea4ff','M8 3h8m-6 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 14h10'],
  'sociedad-informacion-e-investigacion':['#54740e','#b3d873','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
  'ciberseguridad':['#b12065','#fa80bc','M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6'],
  'tecnologia-y-personas':['#486274','#aac4da','M13 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0M2 21v-2a7 6 0 0 1 14 0v2M17 4q6 3 0 7m1 3q4 1 4 7']
}
// Seis ejes de navegación; las subramas heredan su identidad por afinidad.
Object.assign(ramas, {
  'atlas-fundamentos':ramas['fundamentos-filosoficos-y-matematicos'],
  'atlas-disciplinas':ramas['sistemas-redes-y-almacenamiento'],
  'atlas-transversales':ramas['inteligencia-artificial-y-aprendizaje'],
  'atlas-aplicaciones':ramas['interaccion-graficos-y-medios'],
  'atlas-tecnologias':ramas['fisica-electronica-y-arquitectura'],
  'atlas-investigacion':ramas['sociedad-informacion-e-investigacion'],
  'atlas-cs':ramas['programacion-algoritmos-y-teoria'],
  'atlas-ce':ramas['fisica-electronica-y-arquitectura'],
  'atlas-se':ramas['ingenieria-de-software-infraestructura-y-datos'],
  'atlas-is':ramas['sistemas-redes-y-almacenamiento'],
  'atlas-it':ramas['interaccion-graficos-y-medios'],
  'atlas-ds':ramas['fundamentos-filosoficos-y-matematicos'],
  'atlas-csec':ramas['ciberseguridad'],
  'atlas-ia':ramas['inteligencia-artificial-y-aprendizaje'],
  'atlas-realidad':ramas['sistemas-fisicos-y-ciencias-interdisciplinarias'],
  'atlas-filosofia':ramas['sociedad-informacion-e-investigacion'],
  'atlas-logica':ramas['fundamentos-filosoficos-y-matematicos'],
  'atlas-matematicas':ramas['fundamentos-filosoficos-y-matematicos'],
  'atlas-informacion':ramas['ingenieria-de-software-infraestructura-y-datos'],
  'atlas-computacion-formal':ramas['programacion-algoritmos-y-teoria'],
  'atlas-ingenieria-sistemas':ramas['sistemas-redes-y-almacenamiento'],
  'atlas-interaccion':ramas['interaccion-graficos-y-medios'],
  'atlas-interdisciplinaria':ramas['sistemas-fisicos-y-ciencias-interdisciplinarias'],
  'atlas-sociedad':ramas['tecnologia-y-personas']
})
export const colorRama=(id,oscuro)=>ramas[id]?.[oscuro?1:0]||'#738699'
export function iconoRama(id) {
  const rama=ramas[id]
  if(!rama) return '▸'
  return `<svg aria-hidden="true" viewBox="0 0 24 24" style="--dia:${rama[0]};--noche:${rama[1]}"><path d="${rama[2]}"/></svg>`
}
export const lupa='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>'

// Carpeta, libro abierto, capas y ficha del concepto.
const trazos = {
  area:'M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z',
  subtema:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  nivel:'M2 8l10-5 10 5-10 5Z M2 12l10 5 10-5 M2 16l10 5 10-5',
  concepto:'M5 3h9l5 5v13H5Z M14 3v6h5 M9 13h6 M9 17h4'
}
export function iconoSubrama(tipo) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${trazos[tipo] || trazos.concepto}"/></svg>`
}
