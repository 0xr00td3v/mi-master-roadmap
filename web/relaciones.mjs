import { tipos } from './vocabulario.mjs'
import { resolverArchivo } from './enlaces.mjs'
import { tokensNota } from './notas.mjs'

export function relaciones(indice) {
  const aristas = [], avisos = [], vistos = new Set()
  for (const nota of indice.notas) {
    const a = nota.id
    let seccion = false
    const tokens = tokensNota(nota.cuerpo)
    for (const [i,t] of tokens.entries()) {
      if (t.type === 'heading_open' && ['h1','h2'].includes(t.tag)) {
        seccion = tokens[i+1]?.content.trim().toLowerCase() === 'relaciones'
      }
      if (t.type !== 'inline' || !t.map) continue
      const linea = t.map[0]+1
      const advertir = mensaje => avisos.push({id:a,linea,mensaje})
      const declaracion = seccion && t.level >= 3 && /^([\w-]+)::\s*\[\[([^\]|]+)(?:\|[^\]]+)?\]\](?:\s+—\s+([\s\S]+))?$/u.exec(t.content.trim())
      if (seccion && /^\S+::/.test(t.content) && !declaracion) {
        advertir('Revisa la sintaxis de la relación')
        continue
      }
      let primera = true
      for (const hijo of t.children) {
        if (hijo.type !== 'link_open') continue
        const explicita = declaracion && primera
        primera = false
        const r = explicita ? declaracion[1] : 'menciona'
        const contexto = explicita ? (declaracion[3]||'').trim() : ''
        if (!Object.hasOwn(tipos,r)) { advertir('Relación desconocida · '+r); continue }
        let nombre = hijo.meta?.original || hijo.attrGet('href')
        if (!nombre || /^(https?:|mailto:|#)/i.test(nombre)) continue
        if (!hijo.meta?.original) {
          try { nombre = decodeURIComponent(nombre) } catch { advertir('Ruta inválida'); continue }
        }
        if (!explicita && t.content.startsWith('Tema: [[')) continue
        const destino = resolverArchivo(nombre,nota,indice)
        if (destino?.ambiguo) { advertir('Destino ambiguo · '+nombre); continue }
        if (destino?.href?.startsWith('/api/')) continue
        if (!destino?.href) {
          if (explicita || !indice.catalogo.includes(nombre)) advertir('Destino pendiente · '+nombre)
          continue
        }
        const b = new URLSearchParams(destino.href.split('?')[1]).get('id')
        if (b === a && !explicita) continue
        const clave = JSON.stringify([a,r,b,contexto])
        if (vistos.has(clave)) {
          if (explicita) advertir('Declaración repetida')
          continue
        }
        vistos.add(clave)
        aristas.push({a,b,r,contexto,linea})
      }
    }
  }
  const requisitos = new Map()
  for (const e of aristas.filter(e=>e.r==='requiere')) {
    if (!requisitos.has(e.a)) requisitos.set(e.a,[])
    requisitos.get(e.a).push(e)
  }
  // Un ciclo solo es pertinente si las condiciones de las aristas son compatibles.
  for (const [a,salidas] of requisitos) for (const e of salidas) {
    const cola = [e.b], visita = new Set()
    while (cola.length) {
      const k = cola.pop()
      if (k === a) {
        avisos.push({id:a,linea:e.linea,mensaje:'Ciclo de requisitos · '+(e.contexto || 'general')})
        break
      }
      if (visita.has(k)) continue
      visita.add(k)
      for (const f of requisitos.get(k)||[]) if (!f.contexto || f.contexto === e.contexto) cola.push(f.b)
    }
  }
  return {aristas,avisos}
}
