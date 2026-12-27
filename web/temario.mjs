// Solo para navegación. Los enlaces y el catálogo conservan el título original.
const breves=new Map([
  ['fundamentos-filosoficos-y-matematicos','Fundamentos'],
  ['programacion-algoritmos-y-teoria','Programación y teoría'],
  ['fisica-electronica-y-arquitectura','Física y arquitectura'],
  ['sistemas-redes-y-almacenamiento','Sistemas y redes'],
  ['ingenieria-de-software-infraestructura-y-datos','Ingeniería de software'],
  ['interaccion-graficos-y-medios','Interacción y gráficos'],
  ['inteligencia-artificial-y-aprendizaje','Inteligencia artificial'],
  ['sistemas-fisicos-y-ciencias-interdisciplinarias','Sistemas físicos'],
  ['sociedad-informacion-e-investigacion','Sociedad e investigación'],
  ['ciberseguridad','Ciberseguridad'],
  ['tecnologia-y-personas','Tecnología y personas']
])
const regla=document.createElement('canvas').getContext('2d')
export function abreviar(id,t){
  if(breves.has(id)) return breves.get(id)
  regla.font='bold 14px '+getComputedStyle(document.documentElement).getPropertyValue('--serif')
  const espacio=204-17*(t.d-1)-(['area','nivel'].includes(t.k)?22:0)
  const palabras=t.t.split(' ')
  // Acorta primero las palabras largas conservando los acrónimos.
  while(regla.measureText(palabras.join(' ')).width>espacio){
    const i=palabras.reduce((mejor,p,j)=>p.length>3 && !p.endsWith('.') &&
      (mejor<0 || p.length>=palabras[mejor].length)?j:mejor,-1)
    if(i<0) break
    palabras[i]=palabras[i].slice(0,3)+'.'
  }
  const corto=palabras.join(' ')
  return corto===t.t?null:corto
}

export function configurarTemario(arbol){
  const panel=document.querySelector('#panel-temario')
  const pin=document.querySelector('#fijar')
  const borde=document.querySelector('#ancho-temario')
  const escritorio=matchMedia('(min-width:761px)')
  const clave='atlas.temario.v1'
  let ancho=0, fijo=false, sobre=false, teclado=false, arrastre=null
  try {
    const opciones=JSON.parse(localStorage.getItem(clave))
    if(Number.isFinite(opciones?.ancho)) ancho=opciones.ancho
    fijo=opciones?.fijo===true
  } catch {}
  function guardar(){
    try { localStorage.setItem(clave,JSON.stringify({ancho,fijo})) } catch {}
  }
  function actualizar(){
    if(!escritorio.matches){
      panel.classList.remove('ampliado')
      return
    }
    const expandir=fijo || sobre || teclado
    panel.classList.toggle('ampliado',expandir)
    const max=Math.floor(innerWidth*.85)
    const limiteFijo=Math.min(max,innerWidth-(innerWidth>1100?720:420))
    let medida=280
    if(expandir){
      // La lista mide su ancho natural incluso cuando supera el panel.
      medida=ancho || Math.ceil((arbol.firstElementChild?.offsetWidth||0)+38)
    }else arbol.scrollLeft=0
    const px=Math.round(Math.max(280,Math.min(medida,fijo?limiteFijo:max)))
    panel.style.width=px+'px'
    panel.parentElement.style.setProperty('--ancho-temario',(fijo?px:280)+'px')
    pin.setAttribute('aria-pressed',String(fijo))
    pin.title=fijo?'Soltar temario':'Fijar temario'
    borde.setAttribute('aria-valuemin','280')
    borde.setAttribute('aria-valuemax',String(fijo?limiteFijo:max))
    borde.setAttribute('aria-valuenow',String(px))
  }
  arbol.onpointerenter=e=>{
    if(e.pointerType==='mouse' && !arrastre){sobre=true;actualizar()}
  }
  panel.onpointerleave=()=>{if(!arrastre){sobre=false;actualizar()}}
  panel.addEventListener('focusin',e=>{
    teclado=e.target.matches(':focus-visible')
    actualizar()
  })
  panel.addEventListener('focusout',e=>{
    if(!panel.contains(e.relatedTarget)){teclado=false;actualizar()}
  })
  pin.onclick=()=>{
    fijo=!fijo
    sobre=false
    actualizar()
    guardar()
  }
  function ajustar(){
    ancho=0
    sobre=true
    actualizar()
    guardar()
  }
  borde.ondblclick=ajustar
  borde.onpointerdown=e=>{
    if(e.button!==0) return
    e.preventDefault()
    arrastre={x:e.clientX,base:panel.offsetWidth}
    borde.setPointerCapture(e.pointerId)
    panel.classList.add('ajustando')
  }
  borde.onpointermove=e=>{
    if(!arrastre || Math.abs(e.clientX-arrastre.x)<2) return
    sobre=true
    ancho=Math.max(280,Math.min(innerWidth*.85,arrastre.base+e.clientX-arrastre.x))
    actualizar()
  }
  borde.onlostpointercapture=()=>{
    arrastre=null
    panel.classList.remove('ajustando')
    guardar()
  }
  borde.onkeydown=e=>{
    if(e.key==='Enter'||e.key==='Home'){e.preventDefault();ajustar();return}
    if(!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    teclado=true
    ancho=Math.min(Number(borde.getAttribute('aria-valuemax')),Math.max(280,panel.offsetWidth+(e.key==='ArrowLeft'?-16:16)))
    actualizar()
    guardar()
  }
  new MutationObserver(actualizar).observe(arbol,{childList:true,subtree:true})
  window.addEventListener('resize',actualizar)
  document.fonts.ready.then(actualizar)
  actualizar()
}
