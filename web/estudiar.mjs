import { today } from './programa.mjs'
import {
  data,
  pages,
  known,
  ideas,
  ideaKey,
  tracks,
  where,
  title,
  profile,
  save,
  link,
  icon,
  shortcut,
  wikiUrl,
  toast,
  $,
  render,
} from './base.mjs'
import { esc, url } from './lectura.mjs'

const paths = new Map(tracks.map(([name, ids], i) => ['serie-' + i, { name, ids: ids.map(ideaKey) }]))
paths.set('papel', {
  name: 'Fundamentos en papel',
  ids: where('practica').filter((k) => pages[k].code.startsWith('F')),
})
paths.set('taller', {
  name: 'Retos de laboratorio',
  ids: where('practica').filter((k) => !pages[k].code.startsWith('F')),
})

export function registerPath(id, name, ids) {
  paths.set(id, { name, ids })
}
const units = new Map()
for (const id of where('unidad')) {
  const key = pages[id].idea
  if (!units.has(key)) units.set(key, [])
  units.get(key).push(id)
}
function applications(p) {
  return p.kind === 'idea' ? units.get(p.idea) || [] : []
}

export function leaves(ids) {
  const seen = new Set(),
    result = []
  function visit(k) {
    if (seen.has(k)) return
    seen.add(k)
    const p = pages[k]
    if (!p) {
      const [parent, id] = k.split('/')
      if (pages[parent]?.topics?.[id]) result.push(k)
      return
    }
    const children = p.steps?.length
      ? p.steps
      : p.children?.length
        ? p.children
        : Object.keys(p.topics || {}).map((id) => k + '/' + id)
    if (children.length) children.forEach(visit)
    else result.push(k)
  }
  ids.forEach(visit)
  return result
}
const items = (k) => leaves(paths.get(k)?.ids || [k])
const done = (id) => profile.checked[id] || profile.states[id.split('/')[0]] === 'dominado'
export const passed = (k) => leaves([k]).every(done)
export function meter(ids) {
  const all = leaves(ids),
    n = all.filter(done).length
  if (!all.length) return ''
  const percent = n === all.length ? 100 : Math.floor((n * 100) / all.length)
  return `<span class="meter"><progress aria-label="Progreso" max="${all.length}" value="${n}"></progress> ${n && !percent ? '&lt;1' : percent}% · ${n}/${all.length}</span>`
}
function mark(id, value) {
  const [k, topic] = id.split('/')
  if (!topic) {
    profile.states[k] = value ? 'dominado' : 'repaso'
    return
  }
  const all = items(k)
  if (profile.states[k] === 'dominado') {
    for (const i of all) profile.checked[i] = true
    profile.states[k] = 'repaso'
  }
  if (value) profile.checked[id] = true
  else delete profile.checked[id]
  if (all.every(done)) setState(k, 'dominado')
}
export function setState(k, state) {
  if (state) profile.states[k] = state
  else delete profile.states[k]
  if (state !== 'dominado' && state) return
  for (const id of Object.keys(pages[k].topics || {})) delete profile.checked[k + '/' + id]
}
export function start(k) {
  const ids = items(k),
    i = ids.findIndex((id) => !done(id))
  return link('curso/' + k + '/' + Math.max(i, 0), i < 0 ? 'Repasar' : 'Modo estudio', 'btn')
}
function resume() {
  const [, k, i] = profile.session.split('/')
  if (!k || !(known(k) || paths.has(k))) return ''
  const id = items(k)[i]
  return id ? link(profile.session, 'Lectura libre · ' + title(id)) : ''
}
export function landing() {
  const last = profile.recent[0]
  return `<section class="full portada">
    ${document.querySelector('.brand svg').outerHTML}
    <h1>Atlas</h1><p>Computación, matemáticas y ciencias</p>
    <div class="consulta"><input type="search" id="consulta" aria-label="Buscar en Atlas" placeholder="Buscar un tema, una pregunta o una lectura…" autocomplete="off"><button data-action="buscar" aria-label="Buscar">${icon('Search', 23)}</button></div>
    <div class="retomar">${resume() || (last ? link(last, 'Retomar · ' + title(last)) : 'Explora a tu ritmo o sigue una ruta de estudio.')}</div>
    ${today()}
    <div class="modos">${shortcut('conceptos', 'BookOpen', 'Explorar')}${shortcut('rutas', 'Route', 'Estudiar por rutas')}${shortcut('laboratorios', 'FlaskConical', 'Laboratorios')}${shortcut('estudio', 'Bookmark', 'Mi espacio')}</div>
    <div class="modos">${link('biblioteca', 'Biblioteca')}${link('apuntes', 'Cuaderno')}${link('mapas', 'Mapas')}${link('archivo/Capas.pdf', 'Guía en PDF')}</div>

  </section>`
}

function references(k, query = title(k)) {
  const p = pages[k]
  const sources = new Map(p.sources || [])
  const external = (href, name) =>
    `<a href="${esc(href)}" rel="noreferrer" target="_blank">${esc(name)} ↗</a>`
  const q = encodeURIComponent(query)
  const related = [...new Set([p.parent, ideaKey(p.idea), ...applications(p), ...p.links])]
    .filter((id) => id !== k && pages[id]?.sources?.length)
    .slice(0, 5)
  return `<details class="fuentes"><summary>Fuentes externas${sources.size ? ' · ' + sources.size + ' en el artículo' : ''}</summary>
    ${sources.size ? '<ol>' + [...sources].map(([href, name]) => '<li>' + external(href, name || href) + '</li>').join('') + '</ol>' : ''}
    ${related.length ? '<p>Notas con bibliografía relacionada · ' + related.map((id) => link(id)).join(' · ') + '</p>' : ''}
    <p>Buscar «${esc(query)}» en otros sitios</p>
    ${external(wikiUrl(query), 'Wikipedia')} · ${external('https://scholar.google.com/scholar?q=' + q, 'Google Académico')} · ${external('https://ocw.mit.edu/search/?q=' + q, 'MIT OCW')} · ${external('https://arxiv.org/search/?searchtype=all&query=' + q, 'arXiv')}
    <p class="muted">Son búsquedas automáticas. Comprueba autor, fecha y evidencia antes de citar.</p></details>`
}
const levels = ['Difícil', 'Media', 'Fácil']
function listOptions(k) {
  return profile.lists
    .map(
      (l, i) =>
        `<label><input type="checkbox" data-list="${i}" ${l.items.includes(k) ? 'checked' : ''}> ${esc(l.name)}</label>`,
    )
    .join('')
}
export function options(k) {
  const p = pages[k],
    v = ideas[p.idea]
  const focus = v
    ? `<p>${esc(v.problema)}</p><p>${esc(v.mecanismo)}</p><p>${link('plan/' + p.idea, 'Reconstruir desde los fundamentos →')}</p>`
    : `<p>${esc(title(k))} · ${esc(p.steps?.length || p.children?.length ? 'Elige un paso y explica por qué hace falta antes del siguiente.' : 'Anota la pregunta central, resume la respuesta y encuentra un caso en que deje de funcionar.')}</p>`
  return `<div class="barra">${start(k)}
    <select id="nivel" aria-label="Dificultad personal"><option value="">Dificultad</option>${levels.map((l) => `<option ${profile.levels[k] === l ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <details class="listas"><summary>Listas</summary><form id="nueva"><div id="mislistas">${listOptions(k)}</div><input required maxlength="60" placeholder="Nombre de lista" aria-label="Nombre de lista"><button class="btn">Crear y añadir</button></form></details>
    ${link('estudio', 'Mi espacio')} ${p.ficha ? '' : meter([k])}</div>
    <div class="lecturas"><details class="fuentes"><summary>Guía del Atlas</summary>${focus}</details>${references(k)}</div>`
}
export function collections() {
  return `<p>${resume() || link('rutas', 'Elegir una ruta')}</p><h2>Mis listas</h2>${profile.lists.map((l, i) => `<h3>${esc(l.name)} ${meter(l.items)}</h3>${l.items.map((k) => link(k)).join(' · ') || `<button class="btn" data-delete="${i}">Eliminar lista vacía</button>`}`).join('') || 'En un artículo, abre Listas para crear una colección.'}
    <h2>Dificultad personal</h2>${levels
      .map((level) => {
        const ids = Object.keys(profile.levels).filter((k) => profile.levels[k] === level)
        return `<details><summary>${level} (${ids.length})</summary>${ids.map((k) => link(k)).join(' · ')}</details>`
      })
      .join('')}`
}
export function bind(k, repaint) {
  if ($('nivel'))
    $('nivel').onchange = (e) => {
      if (e.target.value) profile.levels[k] = e.target.value
      else delete profile.levels[k]
      save()
    }
  if ($('nueva')) {
    $('nueva').onsubmit = (e) => {
      e.preventDefault()
      const input = e.target.querySelector('input[required]'),
        name = input.value.trim()
      if (!name || profile.lists.some((l) => l.name === name)) return toast('Escribe un nombre nuevo')
      profile.lists.push({ name, items: [k] })
      input.value = ''
      $('mislistas').innerHTML = listOptions(k)
      save()
    }
    $('mislistas').onchange = (e) => {
      const l = profile.lists[e.target.dataset.list]
      if (e.target.checked) l.items.push(k)
      else l.items = l.items.filter((i) => i !== k)
      save()
    }
  }
  for (const btn of document.querySelectorAll('[data-delete]'))
    btn.onclick = () => {
      profile.lists.splice(Number(btn.dataset.delete), 1)
      save()
      repaint()
    }
  for (const el of document.querySelectorAll('#prose .block-id')) {
    if (!pages[k].topics?.[el.id]) continue
    const id = k + '/' + el.id
    const box = document.createElement('input')
    box.type = 'checkbox'
    box.checked = !!done(id)
    box.setAttribute('aria-label', 'Completado · ' + title(id))
    box.onchange = () => {
      mark(id, box.checked)
      save()
      repaint()
    }
    el.after(box)
  }
}

export function course(k, index) {
  const ids = known(k) || paths.has(k) ? items(k) : []
  const i = Number(index),
    id = ids[i]
  if (!id) return `<div class="full">${link('rutas', 'Elegir una ruta')}</div>`
  const [parent, topic] = id.split('/'),
    p = pages[parent],
    idea = ideas[p.idea]
  const next = ids.findIndex((item, j) => j > i && !done(item))
  const remaining = next < 0 ? ids.findIndex((item, j) => j !== i && !done(item)) : next
  const path = (n) => 'curso/' + k + '/' + n
  profile.session = path(i)
  save()
  const text = p.text.split(/\n\n+/).find((t) => /^\p{L}/u.test(t) && !t.includes('%%'))
  const target = title(id)
  const exercise = p.text
    .split(/\n\n+/)
    .find((t) => /^\*\*(Experimento|Laboratorio|Práctica|Ejercicio|Prueba|Problema)\b/u.test(t))
  const question = topic
    ? `¿Qué significa «${target}»? Dibuja un ejemplo y anticipa un caso en que falle.`
    : idea?.problema || `¿Qué problema resuelve «${target}»? Escribe tu predicción.`
  return `<article class="full curso">
    <div class="barra">${link('rutas', 'Rutas')} / ${esc(paths.get(k)?.name || title(k))} ${meter(ids)} ${link(id, 'Lectura libre')}</div>
    <p class="muted">Modo estudio · Paso ${i + 1} de ${ids.length}</p>
    <h1>${esc(target)}</h1>
    <h2>1. Predice sin consultar</h2><p>${esc(question)}</p>
    <details><summary>2. Entiende y contrasta</summary>
    <div class="prose">${text && !topic ? render(text, parent) : ''}
    ${idea ? `<p><strong>Idea de base · ${link(ideaKey(p.idea))}</strong><br>${esc(idea.mecanismo)}</p>` : ''}</div>
    <p>${link(id, 'Leer el apartado completo →')} · Resume la explicación con tus palabras y compárala con otra fuente.</p>${references(parent, target)}</details>
    <details><summary>3. Ponlo a prueba</summary>${exercise ? render(exercise, parent) : ''}<p>${esc((!topic && idea?.prueba) || 'Resuelve un caso sin mirar. Cambia una condición, repite y explica qué se conserva.')}</p>
    <button data-edit="${parent}" class="btn">${icon('PenLine')} Escribir en mi cuaderno</button>
    ${idea && !topic ? `<details><summary>Comparar tras intentar</summary>${esc(idea.contraste)}</details>` : ''}</details>
    <h2>4. Evalúa tu explicación</h2>
    <p>¿Puedes justificar el resultado y reproducirlo sin apuntes?</p>
    <div class="barra"><button class="btn" id="aprobar">${remaining < 0 ? 'Completar y terminar' : 'Completar y continuar'} ${icon('ArrowRight')}</button>
    <button class="btn" id="repetir">Volver a practicar</button></div>
    <div class="barra">${i ? link(path(i - 1), '← Anterior') : ''} ${i + 1 < ids.length ? link(path(i + 1), 'Siguiente →') : ''} ${link('estudio', 'Mi espacio')}</div>
    </article>`
}
export function evaluate(k, index) {
  const ids = items(k),
    i = Number(index),
    id = ids[i]
  const path = (n) => 'curso/' + k + '/' + n
  $('aprobar').onclick = () => {
    mark(id, true)
    let next = ids.findIndex((item, j) => j > i && !done(item))
    if (next < 0) next = ids.findIndex((item) => !done(item))
    profile.session = next < 0 ? '' : path(next)
    save()
    if (next < 0) toast('Recorrido completado')
    location.hash = url(profile.session || 'estudio')
  }
  $('repetir').onclick = () => {
    mark(id, false)
    profile.states[id.split('/')[0]] = 'repaso'
    save()
    location.hash = url('estudio')
  }
}

function neighbors(k) {
  const p = pages[k],
    v = ideas[p.idea]
  const card = data.fichas[p.ficha]
  const semantic = card
    ? [...card.requiere, ...Object.values(card.relaciones).flat()].map((id) => data.fichas[id].pagina)
    : []
  const related = v ? [p.idea, ...v.debajo, ...v.base, ...v.ayuda].map(ideaKey) : []
  return [
    ...new Set([
      ...semantic,
      ...related,
      p.parent,
      ...(p.steps || []).map((s) => s.split('/')[0]),
      ...(p.children || []),
      ...p.links,
      ...applications(p),
      ...(data.incoming[k] || []),
    ]),
  ].filter((id) => id !== k && known(id))
}
export function localGraph(k) {
  const ids = neighbors(k).slice(0, 8)
  const isolated = !ids.length
  if (isolated)
    ids.push(
      ...where(pages[k].kind)
        .filter((id) => id !== k)
        .slice(0, 5),
    )
  if (!ids.length) return ''
  const points = ids.map((id, i) => {
    const angle = (i * 2 * Math.PI) / ids.length - Math.PI / 2
    return [150 + 95 * Math.cos(angle), 113 + 86 * Math.sin(angle)]
  })
  const line = ([x, y], [u, v]) => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`
  const nodes = ids.map((id, i) => {
    const [x, y] = points[i],
      label = title(id)
    return `<a href="${url(id)}" aria-label="${esc(label)}"><title>${esc(label)}</title><circle cx="${x}" cy="${y}" r="5"/><text x="${x}" y="${y + (y < 110 ? -11 : 19)}">${esc(label.length > 13 ? label.slice(0, 11) + '…' : label)}</text></a>`
  })
  return `<section class="local"><h3>${isolated ? 'Del mismo tipo' : 'Conexiones'} ${icon('Network', 16)}</h3>
    <svg viewBox="0 0 300 230" aria-label="Grafo local de ${esc(title(k))}">
    <g opacity=".55">${ids
      .map((id, i) =>
        neighbors(id)
          .map((other) => {
            const j = ids.indexOf(other)
            return j > i ? line(points[i], points[j]) : ''
          })
          .join(''),
      )
      .join('')}</g>
    ${points.map((pt) => line([150, 113], pt)).join('')}
    <circle cx="150" cy="113" r="7"/><text x="150" y="151">${esc(title(k).length > 17 ? title(k).slice(0, 15) + '…' : title(k))}</text>
    ${nodes.join('')}</svg></section>`
}
