// Una copia nunca sustituye una anotación existente.
export function combinar(db, copia, temas) {
  const objeto = x => !!x && typeof x === 'object' && !Array.isArray(x)
  const tiene = (o,k) => Object.prototype.hasOwnProperty.call(o,k)
  const conocido = k => typeof k==='string' && tiene(temas,k) && k!=='__proto__'
  if(!objeto(copia) || !objeto(copia.notas) || !Array.isArray(copia.favoritos))
    throw Error('Formato de copia desconocido')
  const notas = {...db.notas}
  let omitidas=0, nuevas=0
  for(const [id,n] of Object.entries(copia.notas)){
    if(!conocido(id) || tiene(notas,id)){ omitidas++; continue }
    if(!objeto(n) || typeof n.texto!=='string' || !Number.isInteger(n.grado) ||
        n.grado<0 || n.grado>7 || (n.grado>1&&!n.texto.trim()) ||
        (n.fecha!==undefined && (!Number.isSafeInteger(n.fecha)||n.fecha<0||n.fecha>8640000000000000)))
      throw Error('Nota inválida')
    notas[id]={texto:n.texto,grado:n.grado,fecha:n.fecha}
    nuevas++
  }
  const favoritos=[...new Set([...db.favoritos,...copia.favoritos.filter(conocido)])]
  return {datos:{...db,notas,favoritos},nuevas,omitidas}
}
