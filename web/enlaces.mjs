const url = id => '#/-/nota?id=' + encodeURIComponent(id)
export function resolverArchivo(nombre, actual, indice) {
  const base = 'notas/' + actual.ruta
  const [destino, fragmento] = nombre.split('#')
  const quitar = s => s.replace(/\.md$/i,'')
  const ruta = quitar(destino || base)
  const candidatos = [
    ...indice.notas.map(n => ({...n, archivo:'notas/' + quitar(n.ruta)})),
    ...indice.recursos.map(r => ({...r, archivo:r.ruta}))
  ]
  const relativo = base.split('/').slice(0,-1)
  for (const parte of ruta.split('/')) {
    if (parte === '..') relativo.pop()
    else if (parte !== '.') relativo.push(parte)
  }
  for (const filtro of [
    x => x.archivo === relativo.join('/'),
    x => x.archivo === ruta || x.id === ruta,
    x => x.archivo === "notas/" + ruta,
    x => x.archivo.split('/').pop() === ruta,
    x => x.titulo === ruta || x.aliases?.includes(ruta)
  ]) {
    const encontrados = candidatos.filter(filtro)
    if (encontrados.length > 1) return { ambiguo:true }
    const x = encontrados[0]
    if (!x) continue
    if (x.tipo) return { href:'/api/recursos/' + x.id, imagen:x.tipo.startsWith('image/') }
    return { href:url(x.id) + (fragmento ? '&seccion=' + encodeURIComponent(fragmento) : '') }
  }
}
