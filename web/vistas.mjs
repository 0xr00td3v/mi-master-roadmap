import { journal, evidenceBox, statusLine } from './programa.mjs'
import { registerPath, meter, passed, start, localGraph, options, collections } from './estudiar.mjs'
import { esc, url, norm } from './lectura.mjs'
import {
  icon,
  action,
  shortcut,
  link,
  kind,
  pages,
  ideas,
  keys,
  data,
  names,
  render,
  profile,
  states,
  dot,
  where,
  first,
  guide,
  labs,
  title,
  known,
  abc,
  tracks,
  ideaKey,
} from './base.mjs'
import { model, diagram } from './figuras.mjs'

export const tools = () => `<section class="tools"><h3>Herramientas</h3>
  ${shortcut('estudio', 'GraduationCap', 'Mi espacio')}
  ${shortcut('laboratorios', 'FlaskConical', 'Laboratorios')}
  ${shortcut('mapas', 'Map', 'Mapas mentales')}
  ${shortcut('apuntes', 'BookMarked', 'Mis apuntes')}
  <button class="shortcut" data-action="print">${icon('Printer', 16)}Imprimir artículo</button>
</section>`
const lastPages = () =>
  profile.recent
    .slice(1, 5)
    .map((k) => link(k, title(k)))
    .join('')
export const side = () =>
  `<div class="side"><h3>Atlas</h3>${shortcut('portada', 'Home', 'Hoy')}${shortcut('programa', 'Route', 'Programa')}<h3>Explorar</h3>${shortcut('conceptos', 'LibraryBig', 'Enciclopedia')}${shortcut('rutas', 'Route', 'Rutas de estudio')}${shortcut('biblioteca', 'BookOpen', 'Biblioteca')}${shortcut('grafo/derivada', 'Waypoints', 'Grafo de ideas')}${tools()}</div>`
const joinKeys = (ids) => ids.map((id) => link(id, title(id))).join(' <span class="sep">·</span> ')
const section = (title, body) => `<section class="sidebox"><h3>${esc(title)}</h3>${body}</section>`
const conceptLink = (k) => link(ideaKey(k), ideas[k].nombre)
const btnLink = (key, name, symbol) =>
  `<a class="text-link" href="${url(key)}">${esc(name)} ${icon(symbol, 15)}</a>`
export function statusBox(k) {
  return `<div class="status-box">${dot(k)}<select id="progress" aria-label="Marca de lectura (no mide dominio)"><option value="">Sin leer</option>
  ${Object.entries(states)
    .map(([s, v]) => `<option value="${s}" ${profile.states[k] === s ? 'selected' : ''}>${v}</option>`)
    .join('')}</select></div>`
}
function ancestry(k) {
  const result = []
  const seen = new Set()
  while (known(k) && !seen.has(k)) {
    seen.add(k)
    result.unshift(k)
    k = pages[k].parent
  }
  return result
}
export function trailFor(key) {
  const ids = [],
    seen = new Set()
  function add(k) {
    if (seen.has(k)) return
    seen.add(k)
    ideas[k].base.forEach(add)
    ids.push(k)
  }
  add(key)
  return ids.map(ideaKey)
}
for (const key of Object.keys(ideas)) {
  registerPath('bases-' + key, 'Fundamentos de ' + ideas[key].nombre, trailFor(key))
}
function steps(ids, here = '') {
  return `<ol class="steps">${ids.map((k) => `<li class="${k === here ? 'current' : ''} ${passed(k) ? 'completed' : ''}">${link(k, title(k))}</li>`).join('')}</ol>
    <div class="muted tiny">${meter(ids)}</div>`
}
function compactMap(key) {
  return `<section class="mapbox"><h3>¿Qué necesito antes? <a class="icon" href="${url('grafo/' + key)}" aria-label="Ampliar el árbol de prerrequisitos" title="Ampliar">${icon('Maximize2', 16)}</a></h3>
    <div class="minimap">${diagram(model(key, 'base', true), true)}</div>
    ${btnLink('grafo/' + key, 'Ver grafo completo', 'ArrowUpRight')}</section>`
}
function related(k, p) {
  const key = p.idea,
    sections = []
  if (key) {
    sections.push(compactMap(key))
    const track = tracks.find(([, ids]) => ids.includes(key))
    const ids = track ? track[1].map(ideaKey) : trailFor(key)
    sections.push(
      section(
        'Ruta de estudio',
        `<div class="route-title">${esc(track ? track[0] : 'Bases de ' + ideas[key].nombre)}</div>${steps(ids, ideaKey(key))}${btnLink('plan/' + key, 'Ver todos los fundamentos', 'ArrowRight')}`,
      ),
    )
  }
  if (p.kind === 'practica') {
    const sessions = where('practica').filter(
      (i) => pages[i].code.startsWith('F') === p.code.startsWith('F'),
    )
    sections.push(section('Itinerario', steps(sessions, k)))
  }
  if (p.kind === 'ruta' && p.steps.length) sections.push(section('Pasos de la ruta', steps(p.steps, k)))
  if (p.requires?.length) sections.push(section('Áreas previas', joinKeys(p.requires)))
  if (p.children?.length)
    sections.push(section('En esta sección', p.children.map((i) => link(i)).join('')))
  if (!sections.length)
    sections.push(
      section(
        'Para seguir',
        shortcut(first, 'GraduationCap', 'Primera sesión') +
          shortcut('conceptos', 'LibraryBig', 'Todas las áreas') +
          shortcut('rutas', 'Route', 'Rutas de estudio') +
          shortcut(names['Observatorio arXiv'], 'FileText', 'Investigar en arXiv'),
      ),
    )
  if (profile.recent.length > 1) sections.push(section('Lecturas recientes', lastPages()))
  // En los conceptos basta un solo diagrama: el árbol de prerrequisitos. El grafo radial
  // mezclaba relaciones de tipos distintos y páginas que no son conceptos.
  return (key ? '' : localGraph(k)) + sections.join('')
}
function breadcrumb(p) {
  const card = data.fichas?.[p.ficha]
  if (p.kind === 'idea' && card?.area && pages[card.area])
    return [link('conceptos', 'Enciclopedia'), link(card.area)]
  if (p.kind === 'idea') {
    const i = tracks.findIndex(([, ids]) => ids.includes(p.idea))
    const areas = [
      'calculo-y-analisis',
      'logica-y-demostracion',
      'matematicas-elementales',
      'fisica-para-computacion',
      'arquitectura-de-computadores',
      'gestion-de-datos',
      'inteligencia-artificial',
      'metodo-cientifico-y-empirico',
    ]
    if (i >= 0)
      return [
        link(i < 3 ? 'fundamentos-formales' : 'conceptos', i < 3 ? 'Matemáticas' : 'Enciclopedia'),
        link(areas[i], tracks[i][0]),
      ]
    return [link('conceptos', 'Enciclopedia'), link('grafo/' + p.idea, 'Conceptos')]
  }
  if (p.kind === 'ruta') return [link('rutas', 'Rutas'), ...ancestry(p.parent).map((k) => link(k))]
  if (p.kind === 'biblioteca') return [link('biblioteca', 'Biblioteca'), esc(p.sourceType)]
  return [link('conceptos', 'Enciclopedia'), ...ancestry(p.parent).map((k) => link(k)), esc(kind(p))]
}

function readings(p) {
  const list = data.fichas?.[p.ficha]?.lecturas || []
  if (!list.length) return ''
  const item = (r) => {
    const m = r.match(/^(https:\/\/\S+)\s*(.*)$/)
    if (!m) return `<li>${esc(r)}</li>`
    return `<li><a href="${esc(m[1])}" target="_blank" rel="noreferrer">${esc(new URL(m[1]).hostname)}${m[2] ? ' · ' + esc(m[2]) : ''}</a></li>`
  }
  return `<h2 id="lecturas">Lecturas</h2><ol class="lecturas-ancla">${list.map(item).join('')}</ol>`
}
function ideaBody(k, p) {
  const v = ideas[p.idea]
  const refs = Object.values(ideas).filter(
    (other) => other.base.includes(p.idea) || other.debajo.includes(p.idea),
  )
  const applications = keys.filter((key) => pages[key].kind === 'unidad' && pages[key].idea === p.idea)
  const lists = [
    ['Fundamentos', v.base],
    ['Mecanismos y representaciones', v.debajo],
    ['Apoyo opcional', v.ayuda],
    ['Ideas que la utilizan', refs.map((i) => i.id)],
  ]
  return `${p.text ? render(p.text, k) : `<p><strong>${esc(v.problema)}</strong></p><p>${esc(v.mecanismo)}</p>`}
  ${readings(p)}
  <h2 id="capas">Conceptos relacionados</h2>
  ${p.text && v.problema ? `<p><strong>${esc(v.problema)}</strong>${v.mecanismo && !p.text.includes(v.mecanismo) ? ' ' + esc(v.mecanismo) : ''}</p>` : ''}
  ${lists
    .filter(([, ids]) => ids.length)
    .map(([name, ids]) => `<p><strong>${name}</strong> · ${ids.map(conceptLink).join(', ')}</p>`)
    .join('')}
  <p>${btnLink('plan/' + v.id, 'Estudiar desde los fundamentos', 'Route')}</p>
  <h2 id="defensa">Prueba sin apuntes</h2><p>${esc(v.prueba)}</p>
  ${action('practice', 'PenLine', 'Escribir mi explicación', 'btn', true)}
  <details><summary>Contrastar mi respuesta</summary><p>${esc(v.contraste)}</p></details>
  ${applications.length ? `<h2 id="aplicaciones">Aplicaciones</h2><p>${joinKeys(applications)}</p>` : ''}
  <p><a href="${esc(v.wiki)}" target="_blank" rel="noreferrer">Buscar en Wikipedia ↗</a></p>`
}

export function article(k) {
  const p = pages[k]
  const incoming = data.incoming[k] || []
  const content = p.kind === 'idea' ? ideaBody(k, p) : render(p.text, k)
  const saved = profile.saved[k]
  const root = profile.recent[1]
  const back = root
    ? `<a href="${url(root)}" data-action="volver" class="back">${icon('ArrowLeft', 15)} Volver a ${esc(title(root))}</a>`
    : ''
  return `<aside class="left"><div class="side sticky">
    <h3>${icon('List', 18)}Contenido</h3><nav id="toc" aria-label="Contenido del artículo"></nav>
    ${tools()}<div class="first">${shortcut(guide, 'BookOpen', 'Empieza aquí')}</div>
  </div></aside>
  <article id="article">
    ${back ? `<div id="return">${back}</div>` : ''}
    <div class="crumb">${breadcrumb(p).join(icon('ChevronRight', 13))}</div>
    <div class="headline"><h1>${esc(p.title)}</h1><div>
    ${action('bookmark', 'Bookmark', saved ? 'Quitar de favoritos' : 'Añadir a favoritos', saved ? 'icon saved' : 'icon')}
    ${action('copy', 'Link2', 'Copiar enlace')}
    </div></div>
    ${statusLine(k)}<div class="smallnav">${action('toc', 'List', 'Contenido', 'btn', true)}
      ${p.idea ? btnLink('grafo/' + p.idea, 'Mapa conceptual', 'Network') : btnLink('estudio', 'Mi espacio', 'GraduationCap')}</div>
    <div id="prose" class="prose">
      ${content}
      ${incoming.length ? `<details class="references"><summary>Enlaces entrantes (${incoming.length})</summary>${joinKeys(incoming)}</details>` : ''}
    </div>
    <section id="estudiar" class="estudiar"><h2>Estudiar y fuentes</h2>${evidenceBox(k)}${options(k)}</section>
    <div class="article-end">${action('notebook', 'NotebookPen', 'Escribir en mi cuaderno', 'btn', true)}</div>
    <footer>${esc(p.path)} · ${link('licencias', 'Créditos')}</footer>
  </article>
  <aside class="right"><div class="side sticky">${related(k, p)}</div></aside>`
}

export function wide(title, content, crumb = 'Enciclopedia', target = 'conceptos') {
  return `<aside class="left">${side()}</aside><article class="wide"><div class="crumb">${link(target, crumb)}${icon('ChevronRight', 13)}${target === 'rutas' ? 'Fundamentos' : 'Atlas'}</div><div class="headline"><h1>${esc(title)}</h1></div>${content}</article>`
}
const rowList = (ids) =>
  `<ul class="rows">${ids.map((k) => `<li>${dot(k)}${link(k, title(k))}<small>${esc(pages[k]?.code || pages[k]?.access || kind(pages[k] || {}))}</small></li>`).join('')}</ul>`
const input = (hint) =>
  `<label class="filter">${icon('Search')}<input type="search" id="filter" placeholder="${hint}" aria-label="${hint}"></label>`
export function indexView() {
  return wide(
    'Enciclopedia',
    `<div class="intro">${btnLink(first, 'Primera sesión en papel', 'ArrowRight')} ${btnLink(names['Campus'], 'Guía del campus', 'ArrowUpRight')}</div>
    <div class="barra">${link('programa', 'Programa principal', 'btn')} ${link('rutas', 'Rutas')} ${link('biblioteca', 'Biblioteca')} ${link('laboratorios', 'Laboratorios')} ${link('grafo/derivada', 'Grafo')} ${link(names['Observatorio arXiv'], 'Investigación')}</div>
    <h2>Áreas de estudio</h2><div class="areas">
    ${data.roots
      .map(
        (k) => `<details><summary>${esc(title(k))} <small>${pages[k].children.length}</small></summary>
      ${link(k, 'Ver la disciplina completa')}${rowList(pages[k].children)}</details>`,
      )
      .join('')}</div>
    <h2 id="indice">Conceptos de la A a la Z</h2>
    ${input('Filtrar conceptos o definiciones')}<div class="columns">
    ${[...where('idea'), ...where('definicion')]
      .sort(abc)
      .map(
        (k) =>
          `<div data-search="${esc(norm([title(k), ...(pages[k].aliases || [])].join(' ')))}">${dot(k)}${link(k)}</div>`,
      )
      .join('')}</div>
    <p id="nohits" hidden>Sin coincidencias. Prueba con el buscador general.</p>`,
  )
}
function routeTree(k) {
  const p = pages[k]
  const subs = p.steps.filter((i) => pages[i]?.kind === 'ruta')
  return `<div class="tree-row">${dot(k)}${link(k)} ${meter([k])}</div>${subs.length ? `<div class="branch">${subs.map(routeTree).join('')}</div>` : ''}`
}
export function routesView() {
  return wide(
    'Rutas de estudio',
    `<p class="intro">${btnLink(guide, 'Antes de programar · Siete sesiones en papel', 'ArrowRight')}${btnLink('rutas/desde-donde-partes', 'Cómo elegir una ruta', 'BookOpen')}</p>
    <div class="barra">Fundamentos en papel ${start('papel')} ${meter(where('practica').filter((k) => pages[k].code.startsWith('F')))}</div><div class="barra">Retos de laboratorio ${start('taller')} ${meter(where('practica').filter((k) => !pages[k].code.startsWith('F')))}</div>
    <h2>Recorridos por conceptos</h2>
    <div class="areas">${tracks.map(([t, ids], i) => `<details><summary>${esc(t)} ${meter(ids.map(ideaKey))}</summary>${start('serie-' + i)}${steps(ids.map(ideaKey))}</details>`).join('')}</div>
    <h2>Itinerario completo</h2>${data.routes.map(routeTree).join('')}`,
  )
}
export function planView(key) {
  const ids = trailFor(key)
  return wide(
    'Fundamentos de ' + ideas[key].nombre,
    `<p>Recorre las bases de esta idea en orden. Abre cada paso y marca tu nivel después de intentar la prueba. Las bases compartidas aparecen una sola vez.</p>${btnLink('grafo/' + key, 'Ver dependencias', 'Network')}
    ${start('bases-' + key)}<div class="plan">${steps(ids, '')}</div><p>${btnLink(ids.find((k) => profile.states[k] !== 'dominado') || ideaKey(key), 'Continuar', 'ArrowRight')}</p>`,
    'Rutas',
    'rutas',
  )
}
export function library() {
  const books = where('biblioteca').sort(abc)
  return wide(
    'Biblioteca',
    `<div class="intro">${btnLink(names['Selección'], 'Libros, PDF y herramientas', 'ArrowRight')}${btnLink(names['Universidades'], 'Cursos universitarios', 'GraduationCap')}${btnLink(names['Observatorio arXiv'], 'Observatorio arXiv', 'ArrowUpRight')}</div>
    <h2>Cuadernos y ejercicios en PDF</h2>
    <div class="files">${Object.keys(data.assets)
      .filter((s) => s.endsWith('.pdf'))
      .map((name) => shortcut('archivo/' + name, 'FileText', name))
      .join('')}</div>
    <h2>Referencias</h2>${input('Buscar por título, autor, tema o acceso')}
    <ul class="rows">${books.map((k) => `<li data-search="${esc(norm(pages[k].title + ' ' + pages[k].access + ' ' + pages[k].text))}">${link(k)}<small>${esc(pages[k].access)}</small></li>`).join('')}</ul>
    <p id="nohits" hidden>Sin resultados en las referencias.</p>`,
  )
}
export function experiments() {
  return wide(
    'Laboratorios',
    `<p>Elige un fenómeno, predice qué ocurrirá y registra la diferencia entre tu predicción y lo que observas.</p>
    <h2>Visualizaciones y experimentos</h2>${rowList(['idea-derivada', ...labs])}
    <h2>Fundamentos y retos</h2>${rowList(where('practica'))}
    <h2>Investigar y publicar</h2>${rowList(['Observatorio arXiv', 'Platzi y cursos universitarios', 'Laboratorios de sistemas', 'Proyectos externos y Git', 'Réplica y publicación', 'Tutor y NotebookLM'].map((n) => names[n]))}`,
  )
}
export function study() {
  const recent = profile.recent
  const selected = (group) => keys.filter((k) => profile.states[k] === group)
  const done = selected('dominado')
  const next = where('practica').find((k) => !done.includes(k))
  return wide(
    'Mi espacio',
    `<p>Apuntes, listas y marcas de lectura se guardan en este navegador. ${link('apuntes', 'Abrir el cuaderno y exportar una copia')}.</p>
    ${journal()}${next ? `<h2>Práctica libre</h2>${btnLink(next, pages[next].stem, 'ArrowRight')}` : ''}
    <h2>Lecturas recientes</h2>${recent.length ? rowList(recent.slice(0, 8)) : 'Abre tu primer artículo.'}
    ${collections()}<h2>Favoritos</h2>${Object.keys(profile.saved).length ? rowList(Object.keys(profile.saved)) : 'Usa el botón de favoritos junto al título de un artículo para guardarlo aquí.'}
    ${Object.keys(states)
      .map((group) => `<h2>${states[group]} · ${selected(group).length}</h2>${rowList(selected(group))}`)
      .join('')}`,
  )
}
export function mapIndex() {
  const files = Object.keys(data.assets).filter((s) => s.endsWith('.svg'))
  return wide(
    'Mapas mentales',
    `<div class="intro">${btnLink('grafo/derivada/global', 'Grafo de conceptos', 'Network')}${btnLink('grafo/derivada/areas', 'Prerrequisitos entre áreas', 'Network')}</div>
    <p>Explora los esquemas del temario y descarga la versión editable de Obsidian Canvas cuando esté disponible.</p>
    ${input('Filtrar mapas')}<ul class="rows">${files
      .map((file) => {
        const k = file.slice(0, -4).replace(/^mapa - /, '')
        return `<li data-search="${esc(norm(title(k) + ' ' + file))}">${link('archivo/' + file, title(k))}${known(k) ? link(k, 'Artículo') : ''}</li>`
      })
      .join('')}</ul><p id="nohits" hidden>Sin mapas para esta consulta.</p>`,
  )
}
export function graph(key, mode) {
  const modes = {
    base: 'Fundamentos',
    debajo: 'Mecanismos',
    global: 'Todos los conceptos',
    areas: 'Todas las áreas',
  }
  if (!Object.hasOwn(modes, mode)) mode = 'base'
  const g = model(key, mode),
    links = Object.keys(ideas).sort((a, b) => ideas[a].nombre.localeCompare(ideas[b].nombre, 'es'))
  return `<div class="full"><div class="graphhead"><h1>Grafo de conocimiento</h1>
    <select id="graphidea" aria-label="Concepto de partida" ${mode === 'areas' ? 'disabled' : ''}>${links.map((k) => `<option value="${k}" ${k === key ? 'selected' : ''}>${esc(ideas[k].nombre)}</option>`).join('')}</select>
    <select id="graphmode" aria-label="Relaciones">${Object.keys(modes)
      .map((k) => `<option value="${k}" ${k === mode ? 'selected' : ''}>${modes[k]}</option>`)
      .join('')}</select></div>
    <div class="graph-area"><div id="stage">${diagram(g)}</div>
    <div class="zoom">${[
      ['1.3', 'Plus', 'Acercar'],
      ['0.77', 'Minus', 'Alejar'],
      ['fit', 'Maximize2', 'Ver todo'],
      ['focus', 'Focus', 'Centrar'],
    ]
      .map(
        ([z, i, t]) =>
          `<button class="icon" data-zoom="${z}" aria-label="${t}" title="${t}">${icon(i)}</button>`,
      )
      .join('')}</div></div>
    <div class="graphfoot"><span>${g.nodes.size} nodos · ${g.edges.length} relaciones · Arrastra para moverte. Pulsa un nodo para leer.</span>${btnLink('plan/' + key, 'Ruta paso a paso', 'ArrowRight')}</div>
    <div class="legend-states"><span>Marcas de lectura:</span>${Object.entries(states)
      .map(([id, label]) => `<span><i class="status ${id}"></i>${label}</span>`)
      .join('')}</div>
    <details><summary>Relaciones en texto</summary><ul>${[...g.nodes.entries()]
      .map(
        ([k, n]) =>
          `<li>${link(n.href, n.name)} ${g.edges
            .filter(([s]) => s === k)
            .map(([, t]) => ' → ' + link(g.nodes.get(t).href, g.nodes.get(t).name))
            .join(' ')}</li>`,
      )
      .join('')}</ul></details></div>`
}
