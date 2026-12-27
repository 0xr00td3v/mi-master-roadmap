// Índice local. No incluye textos de notas ni realiza peticiones.
const alias = {
  cpu: 'procesador|unidad central de procesamiento|microprocesador',
  gpu: 'tarjeta grafica|unidad de procesamiento grafico',
  'memoria-de-acceso-aleatorio': 'ram|memoria ram',
  'memoria-cache': 'cache memory|cache',
  'unidad-de-estado-solido': 'ssd|disco solido',
  'sistema-operativo': 'so|os',
  'maquina-virtual': 'vm',
  'sistema-de-archivos': 'filesystem|fs',
  'modelo-de-lenguaje-grande': 'llm|large language model|gran modelo de lenguaje',
  'procesamiento-del-lenguaje-natural': 'pln|nlp',
  'inteligencia-artificial-y-razonamiento': 'ia|ai|artificial intelligence',
  'aprendizaje-automatico': 'ml|aprendizaje de maquina',
  'aprendizaje-profundo-y-modelos-generativos': 'dl|deep learning',
  'aprendizaje-por-refuerzo': 'rl|reinforcement learning',
  'redes-neuronales': 'nn|neural networks',
  'arbol-binario-de-busqueda': 'bst',
  'busqueda-en-anchura': 'bfs|busqueda en amplitud',
  'busqueda-en-profundidad': 'dfs',
  'estructuras-de-datos-y-algoritmos': 'dsa',
  'bases-de-datos-y-motores-de-almacenamiento': 'bd|bbdd|databases',
  'vision-por-computador': 'computer vision|vision artificial',
  'ciencias-de-la-computacion': 'computing|computacion|atlas',
  'atlas-cs': 'cs|computer science|ciencias de la computacion',
  'atlas-ce': 'ce|computer engineering|ingenieria de computadores',
  'atlas-se': 'se|software engineering|ingenieria de software',
  'atlas-is': 'is|information systems|sistemas de informacion',
  'atlas-it': 'it|information technology|tecnologias de la informacion',
  'atlas-ds': 'ds|data science|ciencia de datos',
  'atlas-csec': 'csec|cybersecurity|ciberseguridad',
  'atlas-ingenieria-sistemas': 'ingenieria de sistemas|systems engineering|ingenieria de sistemas y computacion',
}
const normal = x => String(x ?? '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim()
const plano = x => normal(x).replace(/[-_‐‑–]+/g, ' ').replace(/\s+/g, ' ')
const campos = new Set('id area nivel tipo autor universidad institucion doi publicacion fuente pdf idioma ano'.split(' '))
const bibliograficos = new Set('autor universidad institucion doi publicacion fuente idioma ano'.split(' '))

function parsear(texto) {
  const positivos = [], negativos = [], filtros = []
  for (const m of normal(texto).slice(0, 256).matchAll(/(-?)(?:([a-z]+):)?(?:"([^"]+)"|(\S+))/g)) {
    const campo = m[2], valor = m[3] || m[4]
    if (campos.has(campo)) filtros.push([campo, valor, !!m[1]])
    else (m[1] ? negativos : positivos).push(plano(campo ? campo + ':' + valor : valor))
  }
  return { positivos, negativos, filtros }
}

// Una inserción, eliminación, sustitución o transposición adyacente.
function parecido(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length !== b.length) return a.slice(i + Number(a.length > b.length)) === b.slice(i + Number(b.length > a.length))
  return a.slice(i+1) === b.slice(i+1) ||
    (a[i] === b[i+1] && b[i] === a[i+1] && a.slice(i+2) === b.slice(i+2))
}

export function crearBusqueda(D) {
  const registros = [], palabras = new Map(), F = D.fuentes
  const areas = Object.fromEntries(Object.values(D.temas).filter(t => t.k === 'area').map(t => [t.a, plano(t.t+' '+t.en)]))
  for (const [id, t] of Object.entries(D.temas)) {
    let p = t
    while (p?.p && !p.n) p = D.temas[p.p]
    const nombres = [t.t,t.en,...(Object.hasOwn(alias,id) ? alias[id] : '').split('|')].filter(Boolean).map(plano)
    const texto = nombres.join(' ') + ' ' + plano(id) + (t.k === 'area' ? ' '+t.a : '')
    const contexto = t.contexto ? plano(t.contexto+' '+areas[t.a]) : ''
    const r = { id, nombres, tipo:t.k, area:t.a, nivel:String(p?.n || ''), texto, contexto, pdf:t.pdf }
    registros.push(r)
    for (const w of new Set(nombres.join(' ').split(' '))) {
      if (w.length < 4) continue
      if (!palabras.has(w)) palabras.set(w, [])
      palabras.get(w).push(r)
    }
  }
  for (const [id, f] of Object.entries(F)) {
    const nombres = [f.t, f.titulo].filter(Boolean).map(plano)
    const autor = plano(f.autores?.join(' ')), institucion = plano([f.institucion, f.t.split(' · ')[0], f.u].join(' '))
    const publicacion = plano([f.t, f.titulo, f.curso, f.edicion, f.parte, f.anio].join(' '))
    const texto = plano([publicacion, autor, institucion, f.doi, f.u].join(' '))
    registros.push({ id, nombres, texto, tipo:normal(f.k), esFuente:true, autor, institucion,
      universidad:institucion, publicacion, ano:String(f.anio || ''), idioma:normal(f.l),
      doi:normal(f.doi), fuente:texto })
  }
  const pdfCoincide = (id, valor) => valor === '*' || (/^\d+$/.test(valor) ? id === valor : plano(F[id].t).includes(plano(valor)))
  function coincide(r, campo, valor) {
    if (campo === 'area') return !!r.area && (r.area === valor.padStart(2,'0') || areas[r.area]?.includes(plano(valor)))
    if (campo === 'nivel') return !!r.nivel && (r.nivel === valor || normal(D.niveles[r.nivel]) === valor)
    if (campo === 'pdf') return !!r.pdf?.some(([id]) => pdfCoincide(id,valor))
    if (campo === 'tipo') return r.tipo === valor || (r.esFuente && valor === 'fuente')
    if (campo === 'id') return r.id === valor
    if (campo === 'fuente' && /^\d+$/.test(valor)) return r.esFuente && r.id === valor
    if (campo === 'doi') return r.doi?.includes(valor.replace(/^https?:\/\/doi.org\//,''))
    return bibliograficos.has(campo) && r[campo]?.includes(plano(valor))
  }
  return consulta => {
    const { positivos, negativos, filtros } = parsear(consulta)
    if (!positivos.length && !negativos.length && !filtros.length) return []
    const exacto = positivos.join(' '), filas = [], original = normal(consulta)
    const sigla = /^[a-z]{1,3}$/.test(exacto) ? new RegExp('(?:^|[^a-z0-9])'+exacto+'(?:$|[^a-z0-9])') : null
    const permite = r => !negativos.some(w => r.texto.includes(w)) &&
      filtros.every(([campo,v,no]) => !!coincide(r,campo,v) !== no)
    for (const r of registros) {
      if (positivos.length && !positivos.every(w => r.texto.includes(w) || (r.contexto && r.contexto.includes(w)))) continue
      if (sigla && !sigla.test(r.texto)) continue
      if (!permite(r)) continue
      const puntos = !exacto ? 0 : r.id === original ? 10 :
        r.nombres.includes(exacto) ? 9 : r.contexto && exacto.startsWith(r.nombres[0]+' ') ? 8 :
        r.nombres.some(s => s.startsWith(exacto)) ? 7 : r.texto.includes(exacto) ? 6 : 4
      filas.push({ r, puntos:puntos - (r.esFuente ? 1 : 0) })
    }
    if (!filas.length && positivos.length === 1 && exacto.length >= 5 && !exacto.includes(' ')) {
      const vistos = new Set()
      for (const [w, lista] of palabras) {
        if (!parecido(exacto,w)) continue
        for (const r of lista) if (!vistos.has(r) && permite(r)) {
          vistos.add(r)
          filas.push({ r, puntos:r.nombres.includes(w) ? 2 : 1, aproximado:true })
        }
      }
    }
    const documentos = filtros.filter(([campo,,no]) => campo === 'pdf' && !no)
    if (documentos.length) for (const fila of filas) {
      fila.r = { ...fila.r, pdf:fila.r.pdf.filter(([id]) => documentos.some(([,v]) => pdfCoincide(id,v))) }
    }
    return filas.sort((a,b) => b.puntos-a.puntos)
  }
}
