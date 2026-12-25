const url = id => '#/-/nota?id=' + encodeURIComponent(id)
export function resolverArchivo(nombre, actual, indice) {
  const base = 'notas/' + actual.ruta
  const [destino, fragmento] = nombre.split('#')
  const quitar = s => s.replace(/\.md$/i,'')
  const ruta = quitar(destino || base)
  const candidatos = [
    ...indice.notas.map(({id,titulo,aliases,ruta}) => ({id,titulo,aliases, archivo:'notas/' + quitar(ruta)})),
    ...indice.recursos.map(r => ({...r, archivo:quitar(r.ruta)}))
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
    if (x.tipo === 'application/x-excalidraw') {
      const png = indice.recursos.find(r => r.ruta === x.ruta.replace(/(\.excalidraw)(\.md)?$/, '$1.png') && r.fecha >= x.fecha)
      if (png) return { href:'/api/recursos/'+png.id, tipo:png.tipo, imagen:true }
    }
    if (x.tipo) return { href:'/api/recursos/' + x.id, tipo:x.tipo, imagen:x.tipo.startsWith('image/') }
    return { href:url(x.id) + (fragmento ? '&seccion=' + encodeURIComponent(fragmento) : '') }
  }
}
