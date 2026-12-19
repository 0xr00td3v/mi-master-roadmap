import {
  BookOpen,
  Bookmark,
  Pin,
  Moon,
  Sun,
  ArrowUpRight,
  Network,
  PenLine,
  SquarePen,
  NotebookPen,
  BookMarked,
  List,
  Maximize2,
  RotateCcw,
  Link2,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  PanelLeft,
  Share2,
  Layers,
  GraduationCap,
  Target,
  Waypoints,
  ChartNoAxesCombined,
  FlaskConical,
  FileText,
  PanelRightClose,
  Map,
  LibraryBig,
  Printer,
  Focus,
  Menu,
  Search,
  X,
  Check,
  Plus,
  Minus,
  Download,
  Upload,
  Clock,
  Globe,
  Move,
  Home,
  CheckCircle2,
  Quote,
  Copy,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Route,
  History,
  Eye,
  Book,
  FileDown,
  Paperclip,
  Library,
} from 'lucide'
import { esc, norm, url, reader } from './lectura.mjs'
const icons = {
  BookOpen,
  Bookmark,
  Pin,
  Moon,
  Sun,
  ArrowUpRight,
  Network,
  PenLine,
  SquarePen,
  NotebookPen,
  BookMarked,
  List,
  Maximize2,
  RotateCcw,
  Link2,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  PanelLeft,
  Share2,
  Layers,
  GraduationCap,
  Target,
  Waypoints,
  ChartNoAxesCombined,
  FlaskConical,
  FileText,
  PanelRightClose,
  Map,
  LibraryBig,
  Printer,
  Focus,
  Menu,
  Search,
  X,
  Check,
  Plus,
  Minus,
  Download,
  Upload,
  Clock,
  Globe,
  Move,
  Home,
  CheckCircle2,
  Quote,
  Copy,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Route,
  History,
  Eye,
  Book,
  FileDown,
  Paperclip,
  Library,
}
export function icon(name, size = 18) {
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[
    name
  ]
    .map(
      ([tag, a]) =>
        '<' +
        tag +
        ' ' +
        Object.entries(a)
          .map(([k, v]) => k + '="' + v + '"')
          .join(' ') +
        '/>',
    )
    .join('')}</svg>`
}
export const $ = (id) => document.getElementById(id)
export const data = JSON.parse($('data').textContent)
$('data').remove()
export const { ideas, pages, names } = data
export const { render, wiki } = reader(data)
export const link = (k, label, cls = '') =>
  `<a class="${cls}" href="${esc(url(k))}">${esc(label || pages[k]?.title || k)}</a>`
export const action = (name, symbol, label, cls = 'icon', show = false) =>
  `<button data-action="${name}" class="${cls}" title="${esc(label)}" aria-label="${esc(label)}">${icon(symbol)}${show ? esc(label) : ''}</button>`
export const shortcut = (k, symbol, label) =>
  `<a class="shortcut" href="${esc(url(k))}">${icon(symbol, 16)}${esc(label)}</a>`
export const ideaKey = (k) => 'idea-' + k
export const known = (k) => Object.hasOwn(pages, k)
export const kinds = {
  idea: 'Concepto',
  definicion: 'Glosario',
  ruta: 'Ruta',
  unidad: 'Unidad',
  area: 'Área',
  rama: 'Disciplina',
  practica: 'Práctica',
  laboratorio: 'Laboratorio',
  campus: 'Campus',
  biblioteca: 'Biblioteca',
  guia: 'Guía',
  plantillas: 'Plantilla',
  metodo: 'Método',
  mapas: 'Mapas',
  aula: 'Aula',
}
export const kind = (p) => kinds[p.kind] || 'Artículo'
export const wikiUrl = (q) =>
  'https://es.wikipedia.org/wiki/Special:Search?search=' + encodeURIComponent(q)
export const topic = (k, id) => pages[k]?.topics?.[id]
export function title(key) {
  const [k, id] = key.split('/')
  return topic(k, id) || pages[k]?.title || k
}
export const abc = (a, b) => title(a).localeCompare(title(b), 'es')
export const keys = Object.keys(pages)
export const where = (kind) => keys.filter((k) => pages[k].kind === kind)
export const first = where('practica').find((k) => pages[k].code === 'F1')
export const tracks = [
  ['Cálculo diferencial', 'funcion limite continuidad derivada grad'],
  [
    'Pensamiento matemático',
    'objeto definicion logica imp cuantificador contraejemplo axioma prueba induccion',
  ],
  ['De contar a medir', 'conjunto numero suma producto division fraccion real distancia medida'],
  ['Del movimiento a la señal', 'medida energia angulo seno onda muestreo'],
  ['Del circuito al programa', 'carga circuito transistor puerta bit byte memoria cpu algoritmo c'],
  ['Del dato al disco', 'relacion sql plan indice btree pagina archivo almacenamiento'],
  ['Aprendizaje automático', 'datos prob vector matriz derivada grad ml'],
  ['Método científico', 'evidencia modelo hipotesis experimento incertidumbre causalidad inferencia'],
].map(([name, ids]) => [name, ids.split(' ')])
export const subjects = [
  'conceptos',
  'rutas',
  'biblioteca',
  'estudio',
  'apuntes',
  'mapas',
  'laboratorios',
  'grafo',
  'archivo',
  'licencias',
]
export const guide = names['Antes de programar']
export const labs = where('laboratorio').concat(names['Del PDF a la ecuación'])
let timer
export function toast(message) {
  $('toast').textContent = message
  $('toast').hidden = false
  clearTimeout(timer)
  timer = setTimeout(() => ($('toast').hidden = true), 3300)
}
export const profileKey = 'atlas-roadmap:' + location.pathname + ':v1'
const empty = () => ({
  lists: [],
  levels: {},
  checked: {},
  session: '',
  notes: {},
  states: {},
  saved: {},
  recent: [],
  dark: false,
})
export function clean(raw) {
  const p = empty()
  if (!raw || !raw.notes || !raw.states || !raw.saved || !Array.isArray(raw.recent))
    throw Error('Copia inválida')
  for (const k of keys) {
    if (typeof raw.notes[k] === 'string' && raw.notes[k]) p.notes[k] = raw.notes[k]
    if (['estudio', 'repaso', 'dominado', 'duda'].includes(raw.states[k])) p.states[k] = raw.states[k]
    if (['Fácil', 'Media', 'Difícil'].includes(raw.levels?.[k])) p.levels[k] = raw.levels[k]
    for (const id of Object.keys(pages[k].topics || {})) {
      const item = k + '/' + id
      if (raw.checked?.[item] === true) p.checked[item] = true
    }
    if (raw.saved[k] === true) p.saved[k] = true
  }
  p.recent = raw.recent.filter((k) => typeof k === 'string' && known(k)).slice(0, 30)
  if (Array.isArray(raw.lists))
    for (const list of raw.lists) {
      if (typeof list?.name !== 'string' || !Array.isArray(list.items)) continue
      const name = list.name.trim().slice(0, 60)
      if (name && !p.lists.some((l) => l.name === name))
        p.lists.push({
          name,
          items: [...new Set(list.items.filter((k) => typeof k === 'string' && known(k)))],
        })
    }
  if (typeof raw.session === 'string' && /^curso\/[a-z0-9_-]+\/\d+$/i.test(raw.session))
    p.session = raw.session
  p.dark = raw.dark === true
  return p
}
function read() {
  try {
    return clean(JSON.parse(localStorage.getItem(profileKey)))
  } catch {
    return empty()
  }
}
export const profile = read()
export function save() {
  try {
    localStorage.setItem(profileKey, JSON.stringify(profile))
    return true
  } catch {
    toast('Sin almacenamiento local. Descarga una copia antes de salir.')
    return false
  }
}
export const states = {
  estudio: 'Estudiando',
  repaso: 'Por repasar',
  duda: 'Con dudas',
  dominado: 'Dominado',
}
export const dot = (k) =>
  `<span class="status ${profile.states[k] || ''}" title="${states[profile.states[k]] || 'Sin explorar'}"></span>`
export function download(name, content, type = 'text/markdown') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export function searchIndex() {
  const records = []
  for (const [k, p] of Object.entries(pages)) {
    const aliases = [p.code, k, p.stem, ...(p.aliases || [])].map(norm)
    const idea = ideas[p.idea]
    const text = norm([p.text, idea?.problema, idea?.mecanismo].join(' '))
    records.push({ k, title: p.title, type: kind(p), text, aliases })
    for (const [id, label] of Object.entries(p.topics || {})) {
      const code = p.code + '.' + id
      records.push({
        k: k + '/' + id,
        title: label,
        type: code,
        aliases: [norm(code)],
        text: norm(p.title),
      })
    }
  }
  return (query) => {
    const q = norm(query)
    const list = []
    for (const r of records) {
      const t = norm(r.title)
      const rank =
        t === q
          ? 0
          : r.aliases.includes(q)
            ? 1
            : t.startsWith(q)
              ? 2
              : t.includes(q)
                ? 3
                : r.aliases.some((a) => a.includes(q))
                  ? 4
                  : r.text.includes(q)
                    ? 5
                    : 9
      if (rank < 9) list.push([rank + (r.type === 'Concepto' ? -0.25 : 0), r])
    }
    return list.sort((a, b) => a[0] - b[0] || a[1].title.length - b[1].title.length).map((row) => row[1])
  }
}
