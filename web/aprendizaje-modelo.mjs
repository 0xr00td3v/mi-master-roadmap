// Motor curricular puro. No confunde la taxonomía, las secuencias editoriales y los requisitos.
export const ESTADOS=['No estudiado','Explorado','Comprendido','Aplicado','Consolidado','Dominado']
export const EVIDENCIAS={apunte:'Apunte',ejercicio:'Ejercicio',demostracion:'Demostración',experimento:'Experimento',proyecto:'Proyecto',evaluacion:'Evaluación',autoevaluacion:'Autoevaluación'}
export const esUnidad=t=>['subtema','nivel','concepto'].includes(t?.k)
export const promedio=xs=>xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:null
export const pct=x=>x===null?'—':Math.round(x)+'%'
export function crearModelo(D, registros={}){
  const T=D.temas, etapas=D.rutas.etapas, cache=new Map(), areasCache=new Map(), bases=new Map()
  const tiene=k=>Object.hasOwn(T,k)
  const rating=k=>Object.hasOwn(registros,k)?registros[k].estado*20:null
  function areas(k){
    if(!tiene(k))return []
    if(!areasCache.has(k))areasCache.set(k,T[k].k==='area'?[k]:T[k].h.flatMap(areas))
    return areasCache.get(k)
  }
  function unidades(k,nucleo=false){
    const t=T[k]
    if(!t)return []
    if(t.k==='subtema') return nucleo?t.h.filter(h=>T[h].k==='nivel'&&T[h].n<=2):[k]
    if(t.k==='area'||t.k==='grupo'||t.k==='raiz')return t.h.flatMap(h=>unidades(h,nucleo))
    return [k]
  }
  function dominio(k){
    if(cache.has(k))return cache.get(k)
    const t=T[k]
    if(!t)return null
    let v
    if(esUnidad(t)&&rating(k)!==null)v=rating(k)
    else if(t.k==='area'||t.k==='grupo'||t.k==='raiz') v=promedio(unidades(k).map(dominio))
    else v=t.h.length?promedio(t.h.map(h=>dominio(h)??0)):0
    cache.set(k,v);return v
  }
  // El núcleo global evalúa los niveles básico/intermedio, sin acreditar el resto.
  function nucleo(ids){return promedio(ids.flatMap(k=>unidades(k,true)).map(k=>dominio(k)??0))}
  for(const [a,r,b,origen] of D.red.aristas){
    if(!['requiere','recomienda','continua'].includes(r)||!tiene(a)||!tiene(b))continue
    if(!bases.has(a))bases.set(a,[])
    bases.get(a).push({a,b,r,origen})
  }
  function requisitos(k,sugeridas=false){
    const out=[], vistos=new Set()
    function recorrer(id){
      for(const e of bases.get(id)||[]){
        if(e.r!=='requiere' && !sugeridas)continue
        if(!vistos.has(e.b)){vistos.add(e.b);recorrer(e.b);out.push(e.b)}
      }
    }
    recorrer(k);return out
  }
  function pendientes(k){return requisitos(k).filter(b=>(dominio(b)??0)<40)}
  function aristas(ids,sugeridas=true){
    const set=new Set(ids)
    return ids.flatMap(a=>(bases.get(a)||[]).filter(e=>set.has(e.b)&&(sugeridas||e.r==='requiere')))
  }
  function rutasCampo(k){
    if(!tiene(k))return []
    return T[k].k==='grupo'||T[k].k==='raiz'?areas(k):T[k].h.length?T[k].h:[k]
  }
  function mapaCampo(k,sugeridas){
    const propios=rutasCampo(k), externos=[]
    // Bases del área elegida, o de las áreas del campo; no se crean aristas falsas.
    const metas=['grupo','raiz'].includes(T[k].k)?propios:[...new Set([k,...propios])]
    const nodos=new Set(metas)
    for(const id of metas){
      for(const dep of requisitos(id,sugeridas)){
        if(!nodos.has(dep)){nodos.add(dep);externos.push(dep)}
      }
    }
    // El campo puede contener muchas bases. No recortamos silenciosamente requisitos.
    const ids=[...nodos]
    const enlaces=aristas(ids,sugeridas)
    const arcos=enlaces.map(e=>({source:e.b,target:e.a,tipo:e.r,origen:e.origen}))
    // Los subtemas son un orden recomendado de recorrido del índice, no prerrequisitos.
    if(T[k].k==='area' || T[k].k==='subtema'){
      for(let i=1;i<propios.length;i++){
        const source=propios[i-1],target=propios[i]
        if(!arcos.some(e=>e.source===source&&e.target===target))arcos.push({source,target,tipo:'recorrido'})
      }
    }
    if(!['grupo','raiz'].includes(T[k].k)&&propios[0]&&propios[0]!==k&&!arcos.some(e=>e.source===k&&e.target===propios[0]))
      arcos.push({source:k,target:propios[0],tipo:'recorrido'})
    return {ids,externos,arcos}
  }
  const esenciales=etapas.flatMap(e=>e.esenciales)
  return {T,etapas,areas,unidades,dominio,nucleo,requisitos,pendientes,aristas,rutasCampo,mapaCampo,
    directas:k=>bases.get(k)||[],avanceGlobal:nucleo(esenciales),ejes:T[D.raiz].h.map(id=>({id,nombre:T[id].t,valor:dominio(id)}))}
}
// Posiciones deterministas, independientes de la fuerza visual; los ciclos editoriales
// no pueden bloquear el layout. Los requisitos ya están validados por Python.
export function disponer(ids,arcos){
  const rango=new Map(ids.map(k=>[k,0])), grado=new Map(ids.map(k=>[k,0])), salidas=new Map()
  for(const {source,target} of arcos.filter(e=>e.tipo!=='recorrido')){
    if(!grado.has(source)||!grado.has(target))continue
    grado.set(target,grado.get(target)+1)
    if(!salidas.has(source))salidas.set(source,[])
    salidas.get(source).push(target)
  }
  const cola=ids.filter(k=>grado.get(k)===0)
  for(let i=0;i<cola.length;i++){
    const k=cola[i]
    for(const t of salidas.get(k)||[]){
      rango.set(t,Math.max(rango.get(t),rango.get(k)+1))
      grado.set(t,grado.get(t)-1);if(!grado.get(t))cola.push(t)
    }
  }
  const niveles=new Map()
  for(const id of ids){const n=rango.get(id);if(!niveles.has(n))niveles.set(n,[]);niveles.get(n).push(id)}
  const out=new Map();let y=0
  for(const [,fila] of [...niveles].sort((a,b)=>a[0]-b[0])){
    const columnas=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(fila.length))))
    fila.forEach((k,i)=>out.set(k,{x:(i%columnas)*270-(columnas-1)*135,y:y+Math.floor(i/columnas)*145}))
    y+=Math.ceil(fila.length/columnas)*145+54
  }
  return out
}
