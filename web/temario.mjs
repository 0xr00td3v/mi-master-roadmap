// La navegación conserva títulos completos y ocupa una columna estable.
// El usuario puede fijar otro ancho; no se abre una capa al pasar el ratón.
export function configurarTemario(arbol) {
  const panel = document.querySelector('#panel-temario')
  const pin = document.querySelector('#fijar')
  const borde = document.querySelector('#ancho-temario')
  const escritorio = matchMedia('(min-width:761px)')
  const clave = 'atlas.temario.v2'
  const base = 280
  let ancho = 340, fijo = false, arrastre = null
  try {
    const opciones = JSON.parse(localStorage.getItem(clave))
    if (Number.isFinite(opciones?.ancho)) ancho = opciones.ancho
    fijo = opciones?.fijo === true
  } catch {}
  const maximo = () => Math.max(base, Math.min(540, innerWidth - (innerWidth > 1100 ? 640 : 380)))
  const limitar = v => Math.round(Math.max(base, Math.min(v, maximo())))
  function guardar() {
    try { localStorage.setItem(clave, JSON.stringify({ancho, fijo})) } catch {}
  }
  function actualizar() {
    const px = escritorio.matches ? limitar(fijo ? ancho : base) : base
    panel.style.width = escritorio.matches ? px + 'px' : ''
    panel.parentElement.style.setProperty('--ancho-temario', px + 'px')
    pin.setAttribute('aria-pressed', String(fijo))
    pin.title = fijo ? 'Restablecer ancho del temario' : 'Fijar temario más ancho'
    pin.setAttribute('aria-label', pin.title)
    borde.setAttribute('aria-valuemin', String(base))
    borde.setAttribute('aria-valuemax', String(maximo()))
    borde.setAttribute('aria-valuenow', String(px))
  }
  pin.onclick = () => { fijo = !fijo; actualizar(); guardar() }
  function restablecer() { fijo = false; ancho = 340; actualizar(); guardar() }
  borde.ondblclick = restablecer
  borde.onpointerdown = e => {
    if (e.button !== 0) return
    e.preventDefault()
    arrastre = {x:e.clientX, base:panel.offsetWidth}
    borde.setPointerCapture(e.pointerId)
    panel.classList.add('ajustando')
  }
  borde.onpointermove = e => {
    if (!arrastre) return
    ancho = limitar(arrastre.base + e.clientX - arrastre.x)
    fijo = ancho !== base
    actualizar()
  }
  borde.onlostpointercapture = () => {
    arrastre = null
    panel.classList.remove('ajustando')
    guardar()
  }
  borde.onkeydown = e => {
    if (e.key === 'Enter' || e.key === 'Home') { e.preventDefault(); restablecer(); return }
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    ancho = limitar(panel.offsetWidth + (e.key === 'ArrowLeft' ? -16 : 16))
    fijo = ancho !== base
    actualizar(); guardar()
  }
  window.addEventListener('resize', actualizar)
  actualizar()
}
