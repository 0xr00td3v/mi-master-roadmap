import { data, pages, $, link, profileKey, toast, download, wikiUrl } from './base.mjs'
import { esc } from './lectura.mjs'

const { fichas, etapas, piloto } = data
const token = document.querySelector('meta[name=atlas-local]')?.content
const bucket = profileKey + ':eventos'
const sequence = etapas.flatMap((e) => e.pasos)
let events = [],
  state = new Map(),
  failure = false
const day = (date = new Date()) =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const keyLink = (id) => link(fichas[id].pagina, fichas[id].titulo)
const proved = (id) => state.get(id)?.stage >= 0
const status = (id) => state.get(id)?.label || 'Sin empezar'
const due = () =>
  [...state.keys()]
    .filter((id) => state.get(id).due <= day())
    .sort((a, b) => state.get(a).due.localeCompare(state.get(b).due) || a.localeCompare(b))
const next = () => due()[0] || sequence.find((id) => !proved(id))
const source = (c) =>
  pages[c.principal]
    ? link(c.principal)
    : `<a href="${esc(c.principal)}" rel="noreferrer" target="_blank">${esc(new URL(c.principal).hostname)} ↗</a>`

async function api(path, body) {
  const response = await fetch('/api/' + path, {
    method: 'POST',
    headers: { 'X-Atlas': token, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw Error('Sin respuesta. Revisa la conexión o recarga la página.')
  return response.json()
}

function summarize(rows) {
  const records = new Map()
  for (const e of [...rows].sort((a, b) => a.fecha.localeCompare(b.fecha))) {
    const id = e.concepto,
      d = e.fecha
    const r = records.get(id) || { stage: -1, reviews: [] }
    if (!e.resultado) {
      r.stage = -1
      r.reviews = []
    } else if (r.stage < 0 || d >= r.due) {
      // Igual que sistema/atlas.py: un éxito antes del repaso previsto es práctica.
      r.stage = Math.min(4, r.stage + 1)
      if (r.stage) r.reviews.push(d)
    } else {
      r.practice = (r.practice || 0) + 1
      r.last = d
      records.set(id, r)
      continue
    }
    r.label =
      r.stage < 0
        ? 'En curso'
        : r.reviews.length >= 2 && Date.parse(d) - Date.parse(r.reviews[0]) >= 14 * 86400000
          ? 'Consolidado'
          : 'Demostrado'
    r.last = d
    r.due = new Date(Date.parse(d) + [1, 3, 7, 14, 30][Math.max(0, r.stage)] * 86400000)
      .toISOString()
      .slice(0, 10)
    records.set(id, r)
  }
  return records
}
export async function sync(batch = []) {
  if (token) events = await api('eventos', batch)
  else {
    const map = new Map()
    for (const e of [...JSON.parse(localStorage.getItem(bucket) || '[]'), ...batch]) {
      if (
        !Object.hasOwn(fichas, e.concepto) ||
        !/^[-a-zA-Z0-9]{8,80}$/.test(e.id) ||
        typeof e.evidencia !== 'string' ||
        !e.evidencia.trim() ||
        e.evidencia.length > 4000 ||
        typeof e.resultado !== 'boolean' ||
        !/^\d{4}-\d\d-\d\d$/.test(e.fecha) ||
        new Date(e.fecha).toISOString().slice(0, 10) !== e.fecha ||
        e.fecha > day()
      )
        throw Error('Registro inválido')
      if (map.has(e.id) && Object.keys(e).some((k) => map.get(e.id)[k] !== e[k]))
        throw Error('Registro duplicado en conflicto')
      map.set(e.id, e)
    }
    if (batch.length) localStorage.setItem(bucket, JSON.stringify([...map.values()]))
    events = [...map.values()]
  }
  state = summarize(events)
  failure = false
}
export function offline() {
  failure = true
  toast('No se pudo leer el progreso. Recarga para volver a conectar.')
}
function percent(ids) {
  const n = ids.filter(proved).length
  return `<span class="meter"><progress value="${n}" max="${ids.length}"></progress> ${n}/${ids.length} · ${Math.floor((100 * n) / ids.length)}%</span>`
}
export function today() {
  if (failure) return '<p>Registro no disponible. Vuelve a cargar la página.</p>'
  const id = next(),
    c = fichas[id],
    stage = etapas.find((e) => e.pasos.includes(id))
  return `<section class="diario">
    <div class="linea"><strong>Hoy · ${day()}</strong>${link('programa', 'Programa completo →')}</div>
    ${
      c
        ? `<div class="linea muted">${due().length ? 'Repaso pendiente' : esc(stage.etapa)} ${stage ? percent(stage.pasos) : ''}</div>
    <h2>${keyLink(id)}</h2><p>${esc(c.problema || stage?.salida || c.prueba)}</p>
    <p><b>Lectura</b> · ${source(c)}</p>
    <p><b>Prueba</b> · ${esc(c.prueba)}</p>
    <div class="barra">${link(c.pagina, events.length ? 'Continuar →' : 'Comenzar →', 'btn')} ${button(id)} </div>`
        : '<p>Estás al día. Vuelve para tu próximo repaso.</p>'
    }
    ${due().length ? '<p>Repasos vencidos · ' + due().map(keyLink).join(' · ') + '</p>' : ''}
  </section>`
}
const button = (id) => `<button class="btn" data-evidence="${id}">Registrar evidencia</button>`
export function program() {
  const recommended = next()
  return `<article class="full programa"><div class="linea">${link('portada', '← Hoy')} ${percent(sequence)}</div><h1>Programa principal</h1>
    <p>Los requisitos determinan el orden. Cada evidencia cuenta una vez. La lectura libre conserva sus marcas por separado.</p>
    ${etapas
      .map(
        (
          e,
        ) => `<details ${e.pasos.includes(recommended) ? 'open' : ''}><summary>${esc(e.etapa)} ${percent(e.pasos)}</summary>
    <p>${esc(e.salida)}</p>
    <ol>${e.pasos.map((id) => `<li><div class="linea">${keyLink(id)} <small>${(e.verificar || []).includes(id) ? 'Verificar borrador · ' : ''}${status(id)}</small></div></li>`).join('')}</ol>
    ${e.pendientes.length ? 'Bloqueado por requisitos · ' + e.pendientes.map(keyLink).join(' · ') : ''}</details>`,
      )
      .join('')}
    <h2>Piloto · Del objeto al código</h2><p>Recorrido experimental. Un borrador aparece en la ruta como tarea de verificación: contrástalo con su lectura antes de estudiarlo.</p>
    <ol>${piloto.map((id) => `<li>${keyLink(id)} ${fichas[id].revision === 'borrador' ? '· borrador' : ''}</li>`).join('')}</ol>
    <details><summary>Revisión del contenido</summary>
    <p>Las fichas heredadas conservan su procedencia. Revisa los borradores con su lectura principal antes de incorporarlos.</p>
    ${Object.values(fichas)
      .filter((c) => c.revision === 'borrador')
      .map((c) => keyLink(c.id))
      .join(' · ')}</details>
    ${link('rutas', 'Explorar especializaciones y recorridos libres →')}</article>`
}
export function statusLine(k) {
  const id = pages[k]?.ficha,
    c = fichas[id]
  if (!c || !c.area) return ''
  const r = state.get(id)
  const parts = [link(c.unidad || c.area)]
  if (c.requiere.length) parts.push('requiere ' + c.requiere.map(keyLink).join(', '))
  parts.push(status(id) + (r ? ' · repaso ' + r.due : ''))
  return `<p class="estado-linea">${c.revision === 'borrador' ? '<span class="borrador">Borrador sin verificar</span> · ' : ''}${parts.join(' · ')} <a class="btn" href="#estudiar">Estudiar ↓</a></p>`
}
export function evidenceBox(k) {
  const id = pages[k]?.ficha,
    c = fichas[id]
  if (!c) {
    if (pages[k].kind !== 'unidad') return ''
    const members = Object.values(fichas)
      .filter((c) => c.unidad === k || c.id === pages[k].idea)
      .map((c) => c.id)
    return members.length
      ? `<details class="registro"><summary>Conceptos vinculados · ${percent(members)}</summary>${members.map(keyLink).join(' · ')}</details>`
      : ''
  }
  const r = state.get(id)
  const relations = Object.entries({ requiere: c.requiere, ...c.relaciones }).filter(
    ([, ids]) => ids.length,
  )
  return `<section class="registro ${c.revision === 'borrador' ? 'draft' : ''}">
    ${c.revision === 'borrador' ? '<strong>Borrador de IA · pendiente de revisión</strong>' : ''}
    <div class="linea"><span>${link('programa', 'Programa')} · ${status(id)}${r ? ' · Repaso ' + r.due : ''}</span>${button(id)}</div>
    ${id === 'proyecto-e2' ? '<p>' + esc(c.prueba) + ' ' + link('idea-implementacion-c', 'Ejemplo experimental en C') + '</p>' : id === 'proyecto-e5' ? '<p>' + esc(c.prueba) + '</p>' : ''}
    <details><summary>Fundamentos y lectura principal</summary>
    <p>Lectura · ${source(c)}</p>${c.unidad ? `<p>Unidad · ${link(c.unidad)} · Origen · ${esc(c.origen)} · ${esc(c.revision)}</p>` : ''}${relations.map(([type, ids]) => `<p>${esc(type.replaceAll('_', ' '))} · ${ids.map(keyLink).join(' · ')}</p>`).join('')}
    <p>Prueba · ${esc(c.prueba)}</p></details>
    ${
      c.unidad
        ? `<details><summary>Wikipedia</summary>
    ${
      token
        ? `<p>Consulta externa bajo demanda. Se guarda el resumen en tu equipo.</p>
    <button class="btn" data-wiki="${id}" lang="es">Español</button> <button class="btn" data-wiki="${id}" lang="en">English</button>`
        : ''
    }
    <div class="resumen"></div><a href="${esc(wikiUrl(c.titulo))}" target="_blank" rel="noreferrer">Buscar en Wikipedia ↗</a></details>`
        : ''
    }
    </section>`
}
export function journal() {
  return `<h2>Registro académico</h2><p>${token ? 'Base privada local · compartida con la terminal' : 'Solo este navegador · exporta antes de cambiar de equipo'}</p>
    <div class="barra">${link('programa', 'Programa completo')} ${percent(sequence)}
    <button class="btn" id="export-events">Exportar evidencias</button>
    <label>Importar <input type="file" accept=".json" id="import-events"></label></div>
    <details><summary>Historial · ${events.length}</summary>${events
      .slice()
      .reverse()
      .map(
        (e) =>
          `<p>${esc(e.fecha)} · ${keyLink(e.concepto)} · ${e.resultado ? 'Superado' : 'Intento'}<br>${esc(e.evidencia)}</p>`,
      )
      .join('')}</details>`
}
export function listen(modal, paint) {
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    if (btn.id === 'export-events')
      download('atlas-eventos.json', JSON.stringify(events, null, 2), 'application/json')
    if (btn.dataset.wiki) {
      const out = btn.parentElement.querySelector('.resumen')
      out.textContent = 'Consultando…'
      try {
        const v = await api('wiki', [btn.dataset.wiki, btn.lang])
        out.innerHTML = `<p><b>${esc(v.titulo)}</b> · ${esc(v.qid || '')}</p><p>${esc(v.resumen)}</p>
        <small><a href="${esc(v.autores)}" target="_blank" rel="noreferrer">Colaboradores de Wikipedia</a> ·
        <a href="${esc(v.url)}" target="_blank" rel="noreferrer">Revisión ${v.revision}</a> · ${esc(v.fecha)} ·
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></small><br>`
      } catch {
        out.textContent = 'Sin resumen. Busca el título exacto o revisa la conexión.'
      }
    }
    const id = btn.dataset.evidence
    if (!id) return
    modal(
      fichas[id].titulo,
      `<form id="evidence"><p>${esc(fichas[id].prueba)}</p>
      <label>Tu resultado, folio o commit<textarea required maxlength="4000" rows="5" name="proof"></textarea></label>
      <label><input type="checkbox" name="passed"> Lo resolví sin apuntes</label>
      <p>Sin marcar se guarda como intento para volver a practicar.</p>
      <button class="btn">Guardar evidencia</button><output></output></form>`,
    )
    $('evidence').onsubmit = async (e) => {
      e.preventDefault()
      const f = e.target,
        proof = f.elements.proof.value.trim()
      if (!proof) return
      f.querySelector('button').disabled = true
      try {
        const uid = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
        await sync([
          {
            id: uid,
            concepto: id,
            fecha: day(),
            resultado: f.elements.passed.checked,
            evidencia: proof,
          },
        ])
        location.hash = '#/portada'
        paint()
        toast('Evidencia guardada')
      } catch (err) {
        f.querySelector('output').textContent = err.message
        f.querySelector('button').disabled = false
      }
    }
  })
  document.addEventListener('change', async (e) => {
    if (e.target.id !== 'import-events') return
    try {
      const batch = JSON.parse(await e.target.files[0].text())
      if (!Array.isArray(batch)) throw Error()
      await sync(batch)
      paint()
      toast('Registro importado')
    } catch {
      toast('Revisa el archivo de evidencias.')
    }
  })
}
