import { esc, slug } from './lectura.mjs'
import {
  $,
  icon,
  profile,
  save,
  clean,
  pages,
  states,
  action,
  link,
  render,
  known,
  title,
  download,
  toast,
  ideas,
  notesOnDisk,
} from './base.mjs'
import { statusBox, wide } from './vistas.mjs'
import { sketch } from './figuras.mjs'

const templates = {
  Análisis:
    '## Pregunta\n\n## Supuestos y definiciones\n\n## Mi explicación\n\n## Contraejemplo\n\n## Evidencia y siguiente paso\n',
  Demostración:
    '## Hipótesis y dominio\n\n## Tesis\n\n$$\n\n$$\n\n## Paso y justificación\n\n## ¿Qué cambia al quitar una hipótesis?\n',
  Experimento:
    '## Predicción\n\n## Variable y unidades\n\n## Montaje y controles\n\n| Caso | Predicción | Medición | Error |\n|---|---|---|---|\n| 1 | | | |\n\n## Conclusión y límites\n',
  'Mapa mental':
    '```mindmap\nmindmap\n  Mi pregunta\n    Fundamentos\n      Definición\n    Mecanismo\n    Caso límite\n```\n',
  Lectura:
    '## Fuente, página y fecha\n\n## Afirmación exacta\n\n## Evidencia\n\n## Objeción\n\n## Qué debo investigar\n',
}
export function notebookIndex() {
  const notes = Object.keys(profile.notes).filter((k) => profile.notes[k]?.trim())
  return wide(
    'Mis apuntes',
    `<p>Este cuaderno vive en tu navegador y guarda una nota por artículo. Descarga una copia antes de cambiar de equipo o borrar los datos del sitio.</p>
  <div class="actions">${action('notebook', 'PenLine', 'Abrir el cuaderno', 'btn blue', true)}
  ${action('backup', 'Download', 'Exportar datos', 'btn', true)}${action('restore', 'Upload', 'Importar copia', 'btn', true)}</div>
  <input id="importFile" type="file" accept=".json" hidden>
  <h2>Notas · ${notes.length}</h2>
  ${
    notes.length
      ? notes
          .map(
            (
              k,
            ) => `<section class="note-preview"><h3>${link(k, title(k))}</h3><p>${esc(profile.notes[k].slice(0, 170))}</p>
  <button class="text-link" data-edit="${esc(k)}">Continuar escribiendo →</button></section>`,
          )
          .join('')
      : '<p>Abre un artículo y elige Cuaderno para empezar. También puedes seleccionar un pasaje para citarlo.</p>'
  }
  <h2>Privacidad</h2><p>La copia JSON incluye notas, estados, marcadores, lecturas recientes y tema de color. El archivo Markdown de cada nota se puede guardar en tu bóveda privada. Tu historial de la terminal se mantiene por separado.</p>`,
  )
}
export function restore() {
  const file = $('importFile')
  file.onchange = async () => {
    if (!file.files[0]) return
    try {
      const copy = clean(JSON.parse(await file.files[0].text()))
      if (
        !confirm('¿Reemplazar el cuaderno, el progreso y los marcadores de este navegador por la copia?')
      )
        return
      const prev = { ...profile }
      Object.assign(profile, copy)
      if (save()) location.reload()
      else Object.assign(profile, prev)
    } catch {
      toast('No se pudo leer la copia de Atlas. Se conservan tus datos.')
    }
  }
  file.value = ''
  file.click()
}
export function edit(k, seed = '') {
  if (!known(k)) return
  document.body.classList.add('writing')
  const pad = $('pad')
  if (
    !pad.hidden &&
    pad.dataset.pinned === 'yes' &&
    pad.dataset.key === k &&
    seed &&
    seed !== 'practice'
  ) {
    if ($('editor').hidden) togglePreview()
    const input = $('editor')
    input.value += '\n\n> ' + seed.split('\n').join('\n> ') + '\n\n'
    input.oninput()
    input.focus()
    input.scrollTop = input.scrollHeight
    return
  }
  pad.hidden = false
  pad.dataset.pinned = 'no'
  pad.dataset.key = k
  pad.innerHTML = `<div class="pad-top"><h2>Cuaderno</h2><button class="icon pin" data-action="pin" aria-pressed="false" title="Mantener esta nota al cambiar de artículo" aria-label="Fijar nota">${icon('Pin')}</button>${action('closepad', 'PanelRightClose', 'Cerrar cuaderno')}</div>
    <h3>${esc(title(k))}</h3><div class="pad-tools"><select id="template" aria-label="Insertar plantilla"><option value="">+ Plantilla</option>${Object.keys(
      templates,
    )
      .map((t) => '<option>' + t + '</option>')
      .join('')}</select>
    ${action('preview', 'Eye', 'Vista previa', 'btn', true)}${action('md', 'FileDown', 'Descargar Markdown')}</div>
    <textarea id="editor" aria-label="Nota en Markdown" placeholder="¿Qué entiendes hasta aquí? Escribe una explicación, una duda o una fórmula entre signos de dólar."></textarea>
    <div id="preview" class="prose" hidden></div>
    <span id="autosave" class="tiny muted">${notesOnDisk ? 'Copia en ATLAS_HOME/apuntes-web.json' : 'Solo en este navegador · <a href="#/apuntes">exporta una copia</a>'}</span>
    <div class="pad-bottom">${statusBox(k).replace('id="progress"', 'id="pad-progress"')}${link('apuntes', 'Mis apuntes')}</div>`
  const input = $('editor')
  input.value = profile.notes[k] || ''
  input.oninput = () => {
    if (input.value) profile.notes[k] = input.value
    else delete profile.notes[k]
    $('autosave').textContent = save()
      ? notesOnDisk
        ? 'Guardado · copia en disco en ATLAS_HOME'
        : 'Guardado solo en este navegador · exporta una copia'
      : 'Descarga la nota para conservarla'
  }
  function append(text) {
    if ($('editor').hidden) togglePreview()
    input.value += (input.value.trim() ? '\n\n' : '') + text
    input.oninput()
    input.focus()
    input.scrollTop = input.scrollHeight
  }
  $('template').onchange = (e) => {
    if (e.target.value) append(templates[e.target.value])
    e.target.value = ''
  }
  if (seed === 'practice') {
    const question = ideas[pages[k].idea]?.prueba
    append('## Defensa sin apuntes\n\n' + (question || title(k)) + '\n\nMi explicación\n\n')
  } else if (seed) append('> ' + seed.split('\n').join('\n> ') + '\n\n')
  input.focus({ preventScroll: true })
}
export function togglePreview() {
  const input = $('editor'),
    preview = $('preview')
  const viewing = preview.hidden
  const btn = $('pad').querySelector('[data-action=preview]')
  btn.innerHTML = viewing ? 'Editar' : 'Vista previa'
  btn.setAttribute('aria-label', btn.textContent)
  if (viewing) {
    preview.innerHTML =
      render(input.value, $('pad').dataset.key) || '<p>Escribe primero tu explicación.</p>'
    preview.querySelectorAll('.diagram').forEach((node) => {
      node.innerHTML = sketch(node.textContent) || node.innerHTML
    })
  }
  input.hidden = viewing
  preview.hidden = !viewing
  if (!viewing) input.focus()
}
export function closePad() {
  document.body.classList.remove('writing')
  $('pad').hidden = true
  $('pad').dataset.pinned = 'no'
  $('pad').replaceChildren()
}
export function exportNote() {
  const k = $('pad').dataset.key
  download(
    slug(title(k)) + '.md',
    '# ' + title(k) + '\n\nOrigen · ' + pages[k].path + '\n\n' + ($('editor').value || '') + '\n',
  )
}
