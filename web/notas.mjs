import { ciencia } from './ciencia.mjs'
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false, breaks: true, linkify: false })
ciencia(md)
// Los enlaces locales solo pueden apuntar a resultados del índice autorizado.
const externo = url => /^(?:https?:\/\/|mailto:)/i.test(url)
md.validateLink = url => externo(url) || !/^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)
const esc = md.utils.escapeHtml
function destino(env, original) {
  try { return env.archivo?.(decodeURIComponent(original)) } catch { return null }
}
md.renderer.rules.image = (tokens, i, opciones, env) => {
  const src = tokens[i].attrGet('src')
  const alt = esc(tokens[i].content || src)
  const r = !externo(src) && destino(env,src)
  return r?.imagen ? `<img src="${esc(r.href)}" alt="${alt}">` : alt
}
md.renderer.rules.link_open = (tokens, i, opciones, env, renderer) => {
  const t = tokens[i]
  const href = t.attrGet('href')
  if (!externo(href) && !t.meta?.interno) {
    const r = destino(env,href)
    if (r?.href) { t.attrSet('href',r.href); if(r.tipo)t.attrSet('data-tipo',r.tipo) }
    else {
      t.attrs = []
      t.attrSet('title','Destino no disponible o ambiguo')
    }
  }
  t.attrSet('rel', 'noreferrer')
  return renderer.renderToken(tokens, i, opciones)
}

md.inline.ruler.before('link', 'enlace_atlas', (estado, silencio) => {
  if (estado.linkLevel) return false
  const m = /^(!?)\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/.exec(estado.src.slice(estado.pos))
  if (!m) return false
  const nombre = m[2].split('#')[0].split('/').pop().replace(/\.md$/i,'')
  const r = estado.env.archivo?.(m[2])
  const id = !r && estado.env.resolver(nombre)
  if (!id && !r?.href) return false
  if (!silencio) {
    if (m[1] && r?.tipo && !r.imagen) {
      const ficha = estado.push('recurso','span',0)
      ficha.meta = {href:r.href, tipo:r.tipo, nombre,editable:m[2].endsWith('.excalidraw') && /^(notas|recursos)\//.test(m[2])}
    } else if (m[1] && r?.imagen) {
      const img = estado.push('image','img',0)
      img.attrSet('src',m[2])
      img.content = m[3] || nombre
    } else {
      const link = estado.push('link_open', 'a', 1)
      if (m[1] && r?.href) link.attrSet('data-incluir','nota')
      link.meta = {interno:true, original:m[2]}
      link.attrSet('href',r?.href || '#/'+encodeURIComponent(id))
      if(r?.tipo)link.attrSet('data-tipo',r.tipo)
      estado.push('text', '', 0).content = m[3] || nombre
      estado.push('link_close', 'a', -1)
    }
  }
  estado.pos += m[0].length
  return true
})

md.renderer.rules.recurso = (tokens,i) => {
  const {href,tipo,nombre,editable} = tokens[i].meta
  return `<span class="adjunto" data-editable="${!!editable}" data-tipo="${esc(tipo)}"><a href="${esc(href)}">${esc(nombre)}</a></span>`
}

export function cuerpoNota(texto, tema) {
  const titulo = '# ' + tema.t
  const enlace = 'Tema: [[' + (tema.o || tema.t) + ']]'
  let cuerpo = texto.replace(/^\uFEFF/, '').replace(/\r\n?/g,'\n')
    .replace(/^---[ \t]*\n(?:.*\n)*?---[ \t]*(?:\n|$)/, '').replace(/^\n+/, '')
  const lineas = cuerpo.split('\n')
  if (lineas[0].trimEnd() === titulo) lineas.shift()
  while (lineas[0] === '') lineas.shift()
  if (lineas[0]?.trimEnd() === enlace) lineas.shift()
  return lineas.join('\n').replace(/^\n+/, '').trimEnd()
}

export function renderNota(texto, tema, resolver, archivo) {
  if (!texto) return ''
  const cuerpo = cuerpoNota(texto, tema)
  if (!cuerpo) return ''
  const env = { resolver, archivo }
  const tokens = md.parse(cuerpo, env)
  // Ocultar solo huecos de la plantilla antigua completa, sin editar el archivo.
  const encabezados = tokens.flatMap((token, i) =>
    token.type === 'heading_open' && token.tag === 'h2' && token.level === 0 ? [i] : [])
  const plantilla = ['Observar', 'Cuestionar', 'Investigar', 'Experimentar', 'Comprender']
  const anteriores = encabezados.filter(i => plantilla.includes(tokens[i+1].content))
  if (anteriores.length === plantilla.length && anteriores.every((i,j) => tokens[i+1].content === plantilla[j])) {
    for (const i of anteriores.reverse()) {
      if (!tokens[i+3] || (tokens[i+3].type === 'heading_open' && ['h1','h2'].includes(tokens[i+3].tag))) {
        tokens.splice(i,3)
      }
    }
  }
  return md.renderer.render(tokens, md.options, env)
}

// Solo la estructura del Markdown. No se renderizan ni ejecutan bloques de código.
export function tokensNota(cuerpo) {
  return md.parse(cuerpo, {resolver:()=> 'pendiente'})
}
