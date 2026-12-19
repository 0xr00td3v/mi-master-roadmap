import { parse } from '@quartz-community/remark-obsidian/legacy'
import katex from 'katex'

export const esc = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '&': '&amp;' })[c],
  )
export const norm = (x) =>
  String(x || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
export const slug = (x) =>
  norm(x)
    .replace(/[^\p{L}\d]+/gu, '-')
    .replace(/^-|-$/g, '')
export const url = (k) => '#/' + k.split('/').map(encodeURIComponent).join('/')
export const plain = (n) => n.value ?? (n.children || []).map(plain).join('')
export const math = (tex, displayMode = false) =>
  katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    trust: false,
    maxSize: 12,
    maxExpand: 500,
    strict: 'ignore',
  })
const specials = new Map(
  Object.entries({
    Hoy: 'estudio',
    Catálogo: 'biblioteca',
    'Rutas.base': 'rutas',
    'Biblioteca.base': 'biblioteca',
    'Mis fuentes': 'apuntes',
    'Progreso.base': 'estudio',
    'Bitácora de laboratorio': 'apuntes',
  }),
)

export function reader(data) {
  const { pages, ideas, names, assets } = data
  const byIdea = new Map(Object.values(ideas).map((i) => [norm(i.nombre), 'idea-' + i.id]))
  const paths = new Map(Object.entries(pages).map(([k, p]) => [p.path, k]))
  const known = new Map(Object.entries(names))
  const wiki = (target, heading = '', from = '') => {
    const name = target.replace(/\.md$/i, '')
    if (name === 'Atlas por capas') return heading ? byIdea.get(norm(heading)) : 'conceptos'
    const key = name ? known.get(name) || paths.get(target) || specials.get(name) : from
    if (!key) return null
    return key + (heading ? '/' + slug(heading) : '')
  }

  function render(
    source,
    from,
    { inspect = false, onExternal = () => {}, onRef = () => {}, onMissing = () => {} } = {},
  ) {
    const ids = new Set()
    const tree = parse(source, { frontmatter: false, tags: false })
    function internal(key, label) {
      if (!key) return label
      onRef(key)
      return '<a href="' + esc(url(key)) + '">' + label + '</a>'
    }
    function visit(n) {
      const inner = () => (n.children || []).map(visit).join('')
      const tag = (t, attr = '') => '<' + t + attr + '>' + inner() + '</' + t + '>'
      switch (n.type) {
        case 'text':
          return esc(n.value).replace(/ \^([to]\d+)$/, '<span id="$1" class="block-id"> · $1</span>')
        case 'html':
          return esc(n.value)
        case 'heading': {
          let id = slug(plain(n)) || 'seccion'
          while (ids.has(id)) id += '-2'
          ids.add(id)
          return tag('h' + Math.max(2, n.depth), ' id="' + esc(id) + '"')
        }
        case 'paragraph':
          if (n.children.length === 1 && n.children[0].type === 'comment') return inner()
          return tag('p')
        case 'comment': {
          const m = n.value.trim().match(/^web:grafica (tangente|pendulo|limite)$/)
          return m ? '<div data-plot="' + m[1] + '"></div>' : ''
        }
        case 'list':
          return tag(n.ordered ? 'ol' : 'ul', n.ordered ? ' start="' + Number(n.start || 1) + '"' : '')
        case 'listItem':
          return (
            '<li>' +
            (typeof n.checked === 'boolean' ? (n.checked ? '☑ ' : '☐ ') : '') +
            inner() +
            '</li>'
          )
        case 'break':
          return '<br>'
        case 'strong':
          return tag('strong')
        case 'emphasis':
          return tag('em')
        case 'highlight':
          return tag('mark')
        case 'delete':
          return tag('del')
        case 'thematicBreak':
          return '<hr>'
        case 'inlineCode':
          return '<code>' + esc(n.value) + '</code>'
        case 'code':
          if (n.lang === 'mermaid' || n.lang === 'mindmap')
            return '<div class="diagram"><pre>' + esc(n.value) + '</pre></div>'
          if (n.lang === 'python' && /\b(ejercicio|ejecutable)\b/.test(n.meta || '')) {
            const [codigo, pruebas = ''] = n.value.split(/^# --- pruebas\s*$/m)
            const tipo = /ejercicio/.test(n.meta) ? 'ejercicio' : 'ejecutable'
            return (
              '<div class="py ' + tipo + '" data-pruebas="' + esc(pruebas.trim()) + '">' +
              '<textarea spellcheck="false" aria-label="Código Python" rows="' + Math.min(18, codigo.trim().split('\n').length + 2) + '">' +
              esc(codigo.trim()) + '</textarea><div class="py-barra"><button type="button" class="boton primario py-run">' +
              (tipo === 'ejercicio' ? 'Comprobar' : 'Ejecutar') + '</button><button type="button" class="boton py-reset">Restablecer</button>' +
              '<span class="py-estado contador"></span></div><pre class="py-salida" aria-live="polite" hidden></pre></div>'
            )
          }
          return '<pre><code>' + esc(n.value) + '</code></pre>'
        case 'math':
        case 'inlineMath':
          if (inspect)
            katex.renderToString(n.value, {
              strict: 'ignore',
              trust: false,
              maxExpand: 500,
              maxSize: 12,
            })
          return math(n.value, n.type === 'math')
        case 'link': {
          if (/^https?:[/][/]/i.test(n.url)) onExternal(n.url, plain(n))
          if (/^https?:\/\//i.test(n.url))
            return '<a href="' + esc(n.url) + '" rel="noreferrer" target="_blank">' + inner() + '</a>'
          if (n.url.endsWith('Capas.html')) return internal('conceptos', inner())
          let address
          try {
            address = decodeURIComponent(n.url)
          } catch {
            return inner()
          }
          const [path, heading] = address.split('#')
          return internal(wiki(path.split('/').pop(), heading, from), inner())
        }
        case 'wikilink': {
          const label = esc(n.alias || n.path || n.heading)
          if (Object.hasOwn(assets, n.path)) {
            return (
              '<a class="attachment" data-file="' +
              esc(n.path) +
              '" href="' +
              url('archivo/' + n.path) +
              '">' +
              label +
              '</a>'
            )
          }
          const key = wiki(n.path, n.heading, from)
          if (
            !key &&
            [
              'validacion-biblioteca',
              'Arquitectura',
              'Trazabilidad',
              'Informe de investigación',
              'Informe de validación',
              'Recorridos simulados',
              'Limitaciones y mejoras',
            ].includes(n.path)
          )
            return (
              '<a href="https://github.com/0xr00td3v/mi-master-roadmap/blob/main/sistema/' +
              encodeURIComponent(n.path) +
              '.md" target="_blank" rel="noreferrer">' +
              label +
              '</a>'
            )
          if (!key) onMissing(n.path, n.heading)
          return internal(key, label)
        }
        case 'blockquote':
          return tag('blockquote')
        case 'callout': {
          const title = visit(n.children[0])
          const content = n.children.slice(1).map(visit).join('')
          const kind = ' class="callout callout-' + esc(n.calloutType || 'note') + '"'
          if (n.collapsed !== null)
            return (
              '<details' +
              kind +
              (n.collapsed ? '' : ' open') +
              '><summary>' +
              title +
              '</summary>' +
              content +
              '</details>'
            )
          return '<blockquote' + kind + '><strong>' + title + '</strong>' + content + '</blockquote>'
        }
        case 'table': {
          const rows = n.children.map(
            (row, i) =>
              '<tr>' +
              row.children
                .map(
                  (cell) => '<' + (i ? 'td' : 'th') + '>' + visit(cell) + '</' + (i ? 'td' : 'th') + '>',
                )
                .join('') +
              '</tr>',
          )
          return (
            '<div class="table-wrap"><table><thead>' +
            rows.shift() +
            '</thead><tbody>' +
            rows.join('') +
            '</tbody></table></div>'
          )
        }
        default:
          return inner()
      }
    }
    return visit(tree)
  }
  return { render, wiki }
}
