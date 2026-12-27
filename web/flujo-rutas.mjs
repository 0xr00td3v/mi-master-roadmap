import React,{useEffect,useMemo} from 'react'
import {createRoot} from 'react-dom/client'
import {ReactFlow,Background,BackgroundVariant,Controls,MiniMap,Handle,Position,MarkerType,useNodesState,useReactFlow} from '@xyflow/react'
const h=React.createElement
const lados={top:Position.Top,bottom:Position.Bottom,left:Position.Left,right:Position.Right}
const estados={normal:'#74869a',activo:'#75bce2',completo:'#5cc7a5',base:'#b6a377'}
function Modulo({data,selected}){
  const puertos=Object.entries(lados).flatMap(([k,pos])=>[h(Handle,{key:'t'+k,id:'t'+k,type:'target',position:pos,isConnectable:false}),h(Handle,{key:'s'+k,id:'s'+k,type:'source',position:pos,isConnectable:false})])
  if(data.jerarquia)return h('div',{className:'ruta-rama'+(data.raiz||data.cabecera?' ruta-raiz':'')+(selected?' seleccionado':'')},
    ...puertos,h('div',{className:'ruta-rama-titulo'},data.tipo?.startsWith('Etapa ')?data.tipo.replace('Etapa ','')+'. '+data.titulo:data.titulo),
    data.items&&h('ul',{className:'ruta-rama-lista'},...data.items.map(({id,titulo})=>h('li',{key:id},h('a',{className:'nodrag nopan',href:'#/-/aprendizaje?vista=mapa&tema='+encodeURIComponent(id),onClick:e=>e.stopPropagation()},titulo)))))
  return h('div',{className:'ruta-nodo'+(selected?' seleccionado':''),style:{'--ruta-color':data.color}},
    ...puertos,h('div',{className:'ruta-nodo-tipo'},data.tipo),h('strong',null,data.titulo),
    h('div',{className:'ruta-nodo-pie'},h('span',null,data.estado),h('span',null,data.valor===null?'—':Math.round(data.valor)+'%')))
}
const tipos={modulo:Modulo}
function puertos(a,b){
  const dx=b.x-a.x,dy=b.y-a.y
  return Math.abs(dx)>Math.abs(dy)?(dx>0?['right','left']:['left','right']):(dy>0?['bottom','top']:['top','bottom'])
}
function Ajuste({host}){
  const {fitView}=useReactFlow()
  useEffect(()=>{
    let ancho=host.clientWidth,alto=host.clientHeight,timer
    const observer=new ResizeObserver(()=>{
      const w=host.clientWidth,h=host.clientHeight
      if(!w||!h||w===ancho&&h===alto)return
      ancho=w;alto=h;clearTimeout(timer)
      timer=setTimeout(()=>fitView({padding:.1,maxZoom:1.05,duration:0}),100)
    })
    observer.observe(host)
    return ()=>{clearTimeout(timer);observer.disconnect()}
  },[host,fitView])
  return null
}
function Diagrama({modelo,seleccionar,activo,host}){
  const [nodes,setNodes,onNodesChange]=useNodesState(modelo.nodes.map(n=>({...n,type:'modulo'})))
  useEffect(()=>{setNodes(old=>modelo.nodes.map(n=>({...n,type:'modulo',position:old.find(o=>o.id===n.id)?.position||n.position,selected:n.id===activo})))},[modelo,activo,setNodes])
  const edges=useMemo(()=>modelo.edges.map((e,i)=>{
    const a=modelo.nodes.find(n=>n.id===e.source), b=modelo.nodes.find(n=>n.id===e.target)
    const jerarquia=e.tipo==='jerarquia'
    const [salida,entrada]=jerarquia?['bottom','top']:puertos(a.position,b.position)
    const real=e.tipo==='requiere', sugerida=e.tipo==='recomienda', recorrido=e.tipo==='recorrido', color=real?'#75bce2':sugerida?'#b6a377':'#8090a2'
    return {id:'e'+i,source:e.source,target:e.target,sourceHandle:'s'+salida,targetHandle:'t'+entrada,
      type:jerarquia?'step':'smoothstep',animated:!jerarquia&&!matchMedia('(prefers-reduced-motion: reduce)').matches,
      style:{stroke:jerarquia?'var(--tenue)':color,strokeWidth:jerarquia?1.2:real?2.1:1.5,strokeDasharray:sugerida?'5 5':recorrido?'3 5':undefined},
      markerEnd:jerarquia?undefined:{type:MarkerType.ArrowClosed,color},ariaLabel:e.tipo}
  }),[modelo])
  return h(ReactFlow,{nodes,edges,nodeTypes:tipos,onNodesChange,onNodeClick:(_,n)=>seleccionar(n.id),
    onNodeDragStop:(_,n)=>seleccionar(n.id),nodesConnectable:false,edgesFocusable:false,
    elementsSelectable:true,deleteKeyCode:null,fitView:true,fitViewOptions:{padding:.1,maxZoom:1.05},
    minZoom:.12,maxZoom:2.8,preventScrolling:true,panOnScroll:false,
    proOptions:{hideAttribution:false},colorMode:document.documentElement.dataset.tema==='claro'?'light':'dark'},
    h(Ajuste,{host}),
    !modelo.jerarquia&&h(Background,{variant:BackgroundVariant.Dots,gap:24,size:.75,color:'var(--linea)'}),
    h(Controls,{showInteractive:false,fitViewOptions:{padding:.16,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:350}}),
    !modelo.jerarquia&&h(MiniMap,{pannable:true,zoomable:true,nodeColor:n=>n.data.color,nodeStrokeColor:n=>n.data.color,position:'bottom-right',style:{width:110,height:83}})
  )
}
export function montarFlujo(host,modelo,seleccionar,activo){
  const root=createRoot(host)
  const pintar=id=>root.render(h(Diagrama,{modelo,seleccionar,activo:id,host}))
  pintar(activo)
  return {destruir:()=>root.unmount(),seleccionar:pintar}
}
export function colorNodo(v,externo=false){return externo?estados.base:v===null||v===0?estados.normal:v>=100?estados.completo:estados.activo}
