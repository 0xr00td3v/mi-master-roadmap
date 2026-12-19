// Python en el navegador (Pyodide) dentro de un Web Worker: tu código no bloquea la página y un
// bucle infinito se corta a los pocos segundos. Con `estudio.py web` se sirve desde tu equipo (sin
// conexión); el HTML suelto lo descarga de jsDelivr la primera vez.
const VERSION = '0.27.7'
const CDN = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`
// Primero los archivos servidos por estudio.py web (sin conexión); si no están, la copia pública.
const bases = () => (location.protocol.startsWith('http') ? [location.origin + '/pyodide/', CDN] : [CDN])

const WORKER = `
let py = null
self.onmessage = async (e) => {
  const { bases, codigo, pruebas } = e.data
  for (const base of py ? [] : bases) {
    try {
      importScripts(base + 'pyodide.js')
      py = await loadPyodide({ indexURL: base })
      break
    } catch (err) {}
  }
  if (!py) {
    postMessage({ estado: 'sin-python' })
    return
  }
  let salida = ''
  py.setStdout({ batched: (s) => { salida += s + '\\n' } })
  py.setStderr({ batched: (s) => { salida += s + '\\n' } })
  const ns = py.globals.get('dict')()
  const limpio = (err) => {
    const ls = String(err && err.message || err).trim().split('\\n')
    const fin = [...ls].reverse().find((l) => /^[A-Za-z_]*(Error|Exception|Interrupt)\\b/.test(l)) || ls[ls.length - 1]
    const lugar = [...ls].reverse().find((l) => /File "<exec>", line \\d+/.test(l))
    const n = lugar && lugar.match(/line (\\d+)/)[1]
    return fin + (n ? ' (línea ' + n + ')' : '')
  }
  try {
    await py.runPythonAsync(codigo, { globals: ns })
  } catch (err) {
    postMessage({ estado: 'error', salida, error: limpio(err) })
    ns.destroy()
    return
  }
  const lineas = pruebas.split('\\n').filter((l) => l.trim() && !l.trim().startsWith('#'))
  let pasan = 0
  for (const l of lineas) {
    try {
      await py.runPythonAsync(l, { globals: ns })
      pasan++
    } catch (err) {
      const m = limpio(err)
      postMessage({ estado: 'falla', salida, error: m.replace(/^AssertionError:?\\s*/, '') || l.trim(), prueba: l.trim(), pasan, total: lineas.length })
      ns.destroy()
      return
    }
  }
  postMessage({ estado: 'ok', salida, pasan, total: lineas.length })
  ns.destroy()
}`

let worker = null
let cargado = false
function nuevo() {
  worker?.terminate()
  worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' })))
  cargado = false
}

export function ejecutar(codigo, pruebas = '') {
  if (!worker) nuevo()
  return new Promise((resolve) => {
    const limite = setTimeout(() => {
      nuevo()
      resolve({ estado: 'tiempo' })
    }, cargado ? 5000 : 60000)
    worker.onmessage = (e) => {
      clearTimeout(limite)
      if (e.data.estado !== 'sin-python') cargado = true
      resolve(e.data)
    }
    worker.postMessage({ bases: bases(), codigo, pruebas })
  })
}

export const listo = () => cargado
