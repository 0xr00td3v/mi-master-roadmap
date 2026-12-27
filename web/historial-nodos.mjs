// Historial de navegación independiente por mapa. No modifica el catálogo.
export function crearHistorial(){
  let entradas=[], indice=-1
  return {
    registrar(valor){
      if(entradas[indice]===valor)return
      entradas=entradas.slice(0,indice+1)
      entradas.push(valor)
      if(entradas.length>150)entradas.shift()
      indice=entradas.length-1
    },
    actual:()=>entradas[indice],
    puedeVolver:()=>indice>0,
    puedeAvanzar:()=>indice<entradas.length-1,
    volver(){if(indice>0)return entradas[--indice]},
    avanzar(){if(indice<entradas.length-1)return entradas[++indice]}
  }
}
const historiales=new Map()
export function historialDe(nombre){
  if(!historiales.has(nombre))historiales.set(nombre,crearHistorial())
  return historiales.get(nombre)
}
export const botonesHistorial='<span class="historial-nodos" role="group" aria-label="Historial de nodos"><button type="button" data-historial="atras" aria-label="Nodo anterior" title="Nodo anterior" disabled>←</button><button type="button" data-historial="adelante" aria-label="Nodo siguiente" title="Nodo siguiente" disabled>→</button></span>'
export function controlesHistorial(host,h,abrir){
  const atras=host.querySelector('[data-historial="atras"]'),adelante=host.querySelector('[data-historial="adelante"]')
  const actualizar=()=>{atras.disabled=!h.puedeVolver();adelante.disabled=!h.puedeAvanzar()}
  atras.onclick=()=>{const v=h.volver();if(v!==undefined)abrir(v);actualizar()}
  adelante.onclick=()=>{const v=h.avanzar();if(v!==undefined)abrir(v);actualizar()}
  actualizar()
  return actualizar
}
