import katex from 'katex'
import matematicas from 'markdown-it-texmath'
import pies from 'markdown-it-footnote'
import hljs from 'highlight.js/lib/common'

export function ciencia(md) {
  md.use(pies)
  md.use(matematicas, {engine:katex, delimiters:['dollars','brackets'],
    katexOptions:{trust:false,maxExpand:500,maxSize:15,strict:'ignore'}})
  const esc = md.utils.escapeHtml
  md.options.highlight = (codigo, lenguaje) => {
    if (codigo.length > 40000 || !lenguaje || !hljs.getLanguage(lenguaje)) return ''
    try { return hljs.highlight(codigo,{language:lenguaje,ignoreIllegals:true}).value }
    catch { return '' }
  }
  const literal = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens,i,...args) => {
    const t = tokens[i]
    if (t.info.trim() === 'atlas-modelo') {
      return '<figure class="modelo" data-config="'+esc(t.content)+'"><figcaption>Simulación · modelo declarado</figcaption></figure>'
    }
    return literal(tokens,i,...args)
  }
  md.renderer.rules.footnote_anchor_name = (tokens, i) => 'atlas-'+(tokens[i].meta.id+1)
}
