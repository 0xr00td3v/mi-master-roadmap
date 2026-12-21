import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false, breaks: true, linkify: false })
md.validateLink = url => /^(?:https?:\/\/|mailto:)/i.test(url)
// No solicitar recursos incrustados al abrir un apunte privado.
md.renderer.rules.image = (tokens, i) => md.utils.escapeHtml(tokens[i].content || tokens[i].attrGet('src'))
md.renderer.rules.link_open = (tokens, i, opciones, env, renderer) => {
  tokens[i].attrSet('rel', 'noreferrer')
  return renderer.renderToken(tokens, i, opciones)
}

// Resolver enlaces del índice y de notas/<id>.md sin tocar el código literal.
md.inline.ruler.before('link', 'enlace_atlas', (estado, silencio) => {
  if (estado.linkLevel || !estado.src.startsWith('[[',estado.pos)) return false
  const m = /^\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/.exec(estado.src.slice(estado.pos))
  if (!m) return false
  const nombre = m[1].split('#')[0].split('/').pop().replace(/\.md$/i,'')
  const id = estado.env.resolver(nombre)
  if (!id) return false
  if (!silencio) {
    estado.push('link_open', 'a', 1).attrSet('href','#/'+encodeURIComponent(id))
    estado.push('text', '', 0).content = m[2] || nombre
    estado.push('link_close', 'a', -1)
  }
  estado.pos += m[0].length
  return true
})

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

export function renderNota(texto, tema, resolver) {
  if (!texto) return ''
  const cuerpo = cuerpoNota(texto, tema)
  if (!cuerpo) return ''
  const env = { resolver }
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
