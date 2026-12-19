import { sync, offline, listen, program } from './programa.mjs'
import { landing, course, bind, evaluate, setState } from './estudiar.mjs'
import { esc, norm, url } from './lectura.mjs'
import {
  $,
  icon,
  action,
  link,
  pages,
  kind,
  known,
  ideas,
  data,
  first,
  names,
  profile,
  save,
  toast,
  download,
  wikiUrl,
  searchIndex,
  title,
  shortcut,
} from './base.mjs'
import {
  article,
  graph,
  indexView,
  routesView,
  study,
  experiments,
  mapIndex,
  planView,
  library,
  wide,
  side,
} from './vistas.mjs'
import { zoomable, plot, sketch, traceEdges } from './figuras.mjs'
import { edit, closePad, notebookIndex, restore, togglePreview, exportNote } from './cuaderno.mjs'

const main = $('main'),
  search = $('searchbox'),
  popup = $('popup')
let key,
  anchor,
  mode,
  dispose = [],
  objectURL,
  lastArticle,
  selectedText,
  searchFn
const home = 'portada'
const current = () =>
  known(key)
    ? key
    : document.querySelector('.curso [data-edit]')?.dataset.edit || profile.recent[0] || first
const route = () => {
  try {
    return location.hash.slice(2).split('/').map(decodeURIComponent)
  } catch {
    return []
  }
}
history.scrollRestoration = 'manual'
function go(k) {
  location.hash = url(k)
}
function theme() {
  document.documentElement.classList.toggle('dark', profile.dark)
  $('theme').innerHTML = icon(profile.dark ? 'Sun' : 'Moon', 21)
  $('theme').setAttribute('aria-label', profile.dark ? 'Tema claro' : 'Tema oscuro')
}
function modal(name, body) {
  popup.innerHTML = `<div class="pad-top"><h2>${esc(name)}</h2>${action('close', 'X', 'Cerrar')}</div>${body}`
  popup.showModal()
}
function fileView(name) {
  if (!Object.hasOwn(data.assets, name)) return wide('Archivo no encontrado', link('mapas', 'Ver mapas'))
  const type = name.endsWith('.pdf')
    ? 'application/pdf'
    : name.endsWith('.svg')
      ? 'image/svg+xml'
      : 'application/json'
  objectURL = URL.createObjectURL(
    new Blob([Uint8Array.from(atob(data.assets[name]), (c) => c.charCodeAt(0))], { type }),
  )
  const twin = name.replace(/\.svg$/, '.canvas')
  return `<section class="full"><div class="graphhead"><h1>${esc(name)}</h1><a class="btn" href="${objectURL}" download="${esc(name)}">${icon('Download')}Descargar</a>${name.endsWith('.svg') && data.assets[twin] ? link('archivo/' + twin, 'Canvas editable') : ''}</div>
    ${name.endsWith('.pdf') ? `<iframe class="doc" title="${esc(name)}" src="${objectURL}"></iframe>` : name.endsWith('.svg') ? `<p>Pulsa el esquema para alternar entre el ancho de la pantalla y el tamaño original.</p><div class="map-image"><img id="mapImage" alt="${esc(name)}" src="${objectURL}"></div>` : `<p>Descarga el archivo para editarlo en Obsidian. ${link('archivo/' + name.replace(/\.canvas$/, '.svg'), 'Ver el esquema')}</p>`}</section>`
}
function toc() {
  const headings = [...document.querySelectorAll('#prose h2[id],#prose h3[id]')]
  const list = [{ id: '', textContent: 'Introducción' }, ...headings]
  $('toc').innerHTML = list
    .map((n) => link(key + (n.id ? '/' + n.id : ''), n.textContent, n.tagName === 'H3' ? 'sub' : ''))
    .join('')
  function select() {
    const current = headings.filter((n) => n.getBoundingClientRect().top <= 115).length
    ;[...$('toc').children].forEach((n, i) => n.classList.toggle('active', current === i))
  }
  window.addEventListener('scroll', select)
  select()
  dispose.push(() => window.removeEventListener('scroll', select))
}
function filter() {
  const q = norm($('filter').value)
  let count = 0
  document.querySelectorAll('[data-search]').forEach((row) => {
    row.hidden = !row.dataset.search.includes(q)
    if (!row.hidden) count++
  })
  $('nohits').hidden = count > 0
}
function remember() {
  const range = document.querySelector('.chart + .control input')
  history.replaceState(
    {
      ...history.state,
      scroll: scrollY,
      point: range?.value,
      expanded: [...main.querySelectorAll('#prose details')].map((d) => d.open),
    },
    '',
  )
}
function highlight() {
  document.querySelectorAll('[data-icon]').forEach((n) => (n.innerHTML = icon(n.dataset.icon, 19)))
  const tab = key === 'portada' ? 0 : ['estudio', 'apuntes'].includes(key) ? 2 : 1
  ;[...$('primary').children].forEach((n, i) => n.classList.toggle('selected', i === tab))
}
function paint() {
  hidePeek()
  dispose.forEach((fn) => fn())
  dispose = []
  if (objectURL) {
    URL.revokeObjectURL(objectURL)
    objectURL = null
  }
  search.close()
  popup.close()
  const wasWriting = !$('pad').hidden
  const pinned = wasWriting && $('pad').dataset.pinned === 'yes' && innerWidth > 760
  if (!pinned) closePad()
  const [k, a, m] = route()
  key = k || home
  anchor = a
  mode = m
  const root = Object.hasOwn(ideas, anchor) ? anchor : 'derivada'
  const isArticle = known(key) && (key !== 'rutas' || anchor)
  if (isArticle) {
    profile.recent = [key, ...profile.recent.filter((i) => i !== key)].slice(0, 30)
    save()
    if (!history.state?.article) history.replaceState({ ...history.state, article: key }, '')
  }
  const screens = {
    portada: landing,
    programa: program,
    curso: () => course(anchor, mode),
    conceptos: indexView,
    estudio: study,
    apuntes: notebookIndex,
    rutas: routesView,
    plan: () => planView(root),
    grafo: () => graph(root, mode),
    archivo: () => fileView(anchor),
    mapas: mapIndex,
    biblioteca: library,
    laboratorios: experiments,
    licencias: () =>
      wide(
        'Créditos y licencias',
        '<p>La bibliografía y las atribuciones se conservan en los artículos de origen. Este lector usa el analizador de Markdown de Quartz Community.</p><pre>' +
          esc(data.licenses) +
          '</pre>',
      ),
  }
  main.innerHTML = isArticle
    ? article(key)
    : Object.hasOwn(screens, key)
      ? screens[key]()
      : wide('Página no encontrada', link('conceptos', 'Volver al índice'))
  document.title = (main.querySelector('h1')?.textContent || 'Artículo') + ' · Atlas'
  highlight()
  if ($('consulta'))
    $('consulta').oninput = (e) => {
      openSearch()
      $('q').value = e.target.value
      e.target.value = ''
      results()
    }
  bind(key, () => {
    remember()
    paint()
  })
  if ($('aprobar')) evaluate(anchor, mode)
  if (isArticle) {
    const prose = $('prose')
    for (const node of prose.querySelectorAll('[data-plot]')) dispose.push(plot(node))
    for (const node of prose.querySelectorAll('.diagram')) {
      const graph = sketch(node.textContent)
      if (graph) node.innerHTML = graph
    }
    const point = history.state?.point
    if (point) {
      const range = prose.querySelector('input[type=range]')
      if (range) {
        range.value = point
        range.oninput()
      }
    }
    if (history.state?.expanded)
      prose.querySelectorAll('details').forEach((d, i) => (d.open = !!history.state.expanded[i]))
    main.querySelectorAll('.minimap svg').forEach(traceEdges)
    toc()
    if (wasWriting && !pinned && lastArticle === key) edit(key)
    lastArticle = key
  }
  if (pinned && !isArticle) closePad()
  if ($('stage')) {
    zoomable($('stage'), true)
    $('graphidea').onchange = $('graphmode').onchange = () =>
      go('grafo/' + $('graphidea').value + '/' + $('graphmode').value)
  }
  if ($('filter')) $('filter').oninput = filter
  if ($('mapImage')) $('mapImage').onclick = (e) => e.target.classList.toggle('full-size')
  const el = anchor && isArticle && [...$('prose').querySelectorAll('[id]')].find((n) => n.id === anchor)
  if (history.state?.scroll != null) scrollTo(0, history.state.scroll)
  else if (el) {
    el.scrollIntoView()
    el.closest('li')?.classList.add('focus-line')
  } else scrollTo(0, 0)
  if (!wasWriting) main.focus({ preventScroll: true })
}
function results() {
  const q = $('q').value.trim()
  const out = $('results')
  if (!q) {
    const entries = [
      ...new Set([
        ...profile.recent.slice(0, 5),
        first,
        'idea-derivada',
        'idea-sql',
        names['Cómo contrastar un modelo'],
      ]),
    ]
    out.innerHTML =
      '<small>Lecturas y sugerencias</small>' +
      entries.map((k) => shortcut(k, 'BookOpen', title(k))).join('')
    return
  }
  searchFn ??= searchIndex()
  const hits = searchFn(q)
  out.innerHTML = `<small>${hits.length} resultados</small>${hits
    .slice(0, 40)
    .map(
      ({ k, title, type }) =>
        `<a href="${esc(url(k))}"><span>${esc(title)}</span><small>${esc(type)}</small></a>`,
    )
    .join(
      '',
    )}<a class="external" href="${esc(wikiUrl(q))}" target="_blank" rel="noreferrer">Buscar «${esc(q)}» en Wikipedia ${icon('ArrowUpRight', 15)}</a>`
  out.scrollTop = 0
}
function openSearch() {
  popup.close()
  $('q').value = ''
  results()
  search.showModal()
  $('q').focus()
}
$('q').oninput = results
search.onkeydown = (e) => {
  const links = [...$('results').querySelectorAll('a')]
  const i = links.indexOf(document.activeElement)
  if (e.key === 'Enter' && i < 0) {
    e.preventDefault()
    links[0]?.click()
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const to = i + (e.key === 'ArrowDown' ? 1 : -1)
    ;(links[to] || $('q')).focus()
  }
}
for (const dialog of [search, popup])
  dialog.onclick = (e) => {
    if (
      e.target === dialog &&
      (e.clientX < dialog.getBoundingClientRect().left ||
        e.clientX > dialog.getBoundingClientRect().right ||
        e.clientY < dialog.getBoundingClientRect().top ||
        e.clientY > dialog.getBoundingClientRect().bottom)
    )
      dialog.close()
  }
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !search.open && !popup.open) {
    if (!$('peek').hidden) hidePeek()
    else closePad()
  }
  if (
    (e.key === '/' &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !e.target.matches('input,textarea,select')) ||
    ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
  ) {
    e.preventDefault()
    openSearch()
  }
})
const actions = {
  theme: () => {
    profile.dark = !profile.dark
    theme()
    save()
  },
  bookmark: () => {
    const btn = main.querySelector('[data-action=bookmark]')
    if (profile.saved[key]) delete profile.saved[key]
    else profile.saved[key] = true
    btn.classList.toggle('saved', !!profile.saved[key])
    btn.title = profile.saved[key] ? 'Quitar de favoritos' : 'Añadir a favoritos'
    btn.setAttribute('aria-label', btn.title)
    if (save()) toast(profile.saved[key] ? 'Guardado en Mi estudio' : 'Eliminado de favoritos')
  },
  copy: async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      toast('Enlace copiado')
    } catch {
      modal('Enlace del artículo', '<input readonly value="' + esc(location.href) + '">')
      popup.querySelector('input').select()
    }
  },
  buscar: openSearch,
  print: () => print(),
  close: () => {
    popup.close()
    search.close()
  },
  menu: () => modal('Atlas', side()),
  toc: () => modal('Contenido', $('toc').innerHTML),
  notebook: () => {
    if ($('pad').hidden) edit(current())
    else closePad()
  },
  pin: (btn) => {
    const pinned = $('pad').dataset.pinned === 'yes'
    $('pad').dataset.pinned = pinned ? 'no' : 'yes'
    btn.setAttribute('aria-pressed', String(!pinned))
    toast(pinned ? 'Cuaderno liberado' : 'La nota seguirá abierta al cambiar de artículo')
  },
  practice: () => edit(current(), 'practice'),
  closepad: closePad,
  preview: togglePreview,
  md: exportNote,
  backup: () =>
    download('atlas-copia-privada.json', JSON.stringify(profile, null, 2), 'application/json'),
  restore,
  quote: () => {
    hidePeek()
    edit($('pad').dataset.pinned === 'yes' ? $('pad').dataset.key : current(), selectedText)
  },
  volver: (btn) => {
    if (history.state?.previous === btn.getAttribute('href')) history.back()
    else location.hash = btn.hash
  },
}
document.addEventListener('click', (e) => {
  const pending = e.target.closest('[data-pendiente]')
  if (pending) {
    let list = profile.lists.find((l) => l.name === 'Pendientes')
    if (!list) {
      list = { name: 'Pendientes', items: [] }
      profile.lists.push(list)
    }
    if (!list.items.includes(pending.dataset.pendiente)) list.items.push(pending.dataset.pendiente)
    if (save()) toast('Guardado en Mi espacio · Pendientes')
    hidePeek()
    return
  }
  const btn = e.target.closest('[data-action]')
  if (btn) {
    e.preventDefault()
    if (btn.closest('dialog') && btn.dataset.action !== 'close') btn.closest('dialog').close()
    actions[btn.dataset.action]?.(btn)
    return
  }
  const trigger = e.target.closest('[data-edit]')
  if (trigger) {
    edit(trigger.dataset.edit)
    return
  }
  const a = e.target.closest('a')
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  search.close()
  popup.close()
  const href = a.getAttribute('href')
  if (!href?.startsWith('#/')) return
  e.preventDefault()
  remember()
  if (href !== location.hash) history.pushState({ previous: location.hash }, '', href)
  else history.replaceState({}, '')
  paint()
})
document.addEventListener('change', (e) => {
  if (!['progress', 'pad-progress'].includes(e.target.id)) return
  const k = e.target.id === 'progress' ? key : $('pad').dataset.key
  const state = e.target.value
  setState(k, state)
  if (save()) toast('Progreso actualizado')
  document.querySelectorAll('#progress,#pad-progress').forEach((input) => {
    if (k !== (input.id === 'progress' ? key : $('pad').dataset.key)) return
    input.value = state
    input.previousElementSibling.className = 'status ' + state
  })
  const scroll = scrollY
  if (known(key) && k === key && $('article')) {
    remember()
    paint()
    scrollTo(0, scroll)
  }
})

let peekTimer
function hidePeek() {
  clearTimeout(peekTimer)
  $('peek').hidden = true
}
function previewAt(rect, body) {
  const pop = $('peek')
  pop.innerHTML = body
  pop.hidden = false
  pop.style.left = Math.max(10, Math.min(innerWidth - pop.offsetWidth - 12, rect.left)) + 'px'
  pop.style.top =
    Math.max(
      10,
      rect.bottom + pop.offsetHeight < innerHeight - 10
        ? rect.bottom + 5
        : rect.top - pop.offsetHeight - 5,
    ) + 'px'
}
document.addEventListener('mouseover', (e) => {
  if (e.target.closest('#peek')) {
    clearTimeout(peekTimer)
    return
  }
  const a = e.target.closest('#prose a[href^="#/idea-"]')
  if (!a || !matchMedia('(hover:hover)').matches) return
  const k = a.hash.slice(2).split('/')[0]
  if (!known(k) || k === key) return
  const idea = ideas[pages[k].idea]
  clearTimeout(peekTimer)
  peekTimer = setTimeout(
    () =>
      previewAt(
        a.getBoundingClientRect(),
        `<strong>${esc(idea.nombre)}</strong><p>${esc(idea.mecanismo)}</p>${link(k, 'Leer artículo')} · <button class="text-link" data-pendiente="${k}">Pendiente</button> · ${link('grafo/' + idea.id, 'Grafo')} · <a href="${esc(idea.wiki)}" target="_blank" rel="noreferrer">Wikipedia ↗</a>`,
      ),
    300,
  )
})
document.addEventListener('mouseout', (e) => {
  if (e.target.closest('#peek,#prose a')) {
    clearTimeout(peekTimer)
    peekTimer = setTimeout(hidePeek, 220)
  }
})
document.addEventListener('mouseup', (e) => {
  if (e.target.closest('#peek')) return
  const selection = getSelection()
  if (!selection?.rangeCount || selection.isCollapsed || !$('prose')?.contains(selection.anchorNode))
    return hidePeek()
  selectedText = selection.toString().trim()
  if (selectedText)
    previewAt(
      selection.getRangeAt(0).getBoundingClientRect(),
      action('quote', 'Quote', 'Citar en el cuaderno', 'btn', true),
    )
})
window.addEventListener('scroll', hidePeek)
window.addEventListener('hashchange', paint)
if (!location.hash.startsWith('#/')) history.replaceState({}, '', url(home))
theme()
listen(modal, paint)
sync().catch(offline).finally(paint)
window.addEventListener('focus', () => {
  if (key === 'portada' && !popup.open && !search.open && $('pad').hidden)
    sync().then(paint).catch(offline)
})
