import {getDocument,GlobalWorkerOptions} from 'pdfjs-dist/build/pdf.mjs'

const MAX_PDF=32*1024*1024, MAX_WIKI=4*1024*1024
let workerURL
function urlWeb(s){
  try{const u=new URL(s);if(['https:','http:'].includes(u.protocol)&&!u.username&&!u.password&&u.href.length<=4096)return u}catch{}
  return null
}
function localPDF(s){return /^\/api\/recursos\/[a-f0-9]{64}$/.test(s)}
export function rutaExterna(s,local=false,nombre="",pdf=false){
  const u=urlWeb(s)
  if(!u&&!(local&&localPDF(s)))return null
  return '#/-/visor?'+new URLSearchParams({url:u?u.href:s,...(local&&localPDF(s)?{pdf:'1',nombre:String(nombre).slice(0,140)}:pdf?{formato:'pdf'}:{})})
}
export function clasificar(hash){
  const q=new URLSearchParams(hash.split('?')[1]),s=q.get('url')||'',u=urlWeb(s)
  const pagina=Math.max(1,Number(q.get('pagina'))||1),zoom=Math.min(3,Math.max(.5,Number(q.get('zoom'))||1))
  if(q.get('pdf')==='1'&&localPDF(s))return {tipo:'pdf-local',url:s,titulo:q.get('nombre')||'PDF local',pagina,zoom}
  if(!u)return null
  if(u.protocol==='https:'&&/^[a-z0-9-]+(?:\.m)?\.wikipedia\.org$/.test(u.hostname)&&(!u.port||u.port==='443')){
    let page=''
    try{page=u.pathname.startsWith('/wiki/')?decodeURIComponent(u.pathname.slice(6)):u.searchParams.get('title')||''}catch{}
    const search=u.searchParams.get('search')||''
    if(page||search)return {tipo:q.get('lector')==='1'?'wiki-lector':'wiki',url:u.href,host:u.hostname.replace('.m.wikipedia.org','.wikipedia.org'),page,search,titulo:search?'Wikipedia · '+search:'Wikipedia · '+page.replaceAll('_',' ')}
  }
  if(u.protocol==='https:'&&(/\.pdf$/i.test(u.pathname)||/^\/pdf\//.test(u.pathname)||q.get('formato')==='pdf'))return {tipo:'pdf',url:u.href,titulo:decodeSafe(u.pathname.split('/').filter(Boolean).pop()||'PDF'),pagina:q.has('pagina')?pagina:null,zoom}
  const etiqueta=u.pathname.startsWith('/wiki/')?decodeSafe(u.pathname.slice(6)).replaceAll('_',' '):''
  return {tipo:u.protocol==='https:'?'web':'inseguro',url:u.href,titulo:etiqueta||u.hostname}
}
function decodeSafe(s){try{return decodeURIComponent(s)}catch{return s}}
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function original(url,text='Abrir original fuera de Atlas'){
  const a=el('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.dataset.fuera='1';return a
}
function boton(text,fn,label=text){const b=el('button',text);b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;return b}
async function descargar(url,limite,signal,local=false,opciones={}){
  const r=await fetch(url,{signal,credentials:local?'same-origin':'omit',referrerPolicy:'no-referrer',...opciones})
  if(!r.ok)throw Error('No se pudo leer el recurso ('+r.status+').')
  if(Number(r.headers.get('content-length'))>limite)throw Error('El archivo supera el límite del visor.')
  const lector=r.body?.getReader();if(!lector)throw Error('Respuesta no disponible.')
  const trozos=[];let n=0
  try{for(;;){const {done,value}=await lector.read();if(done)break;n+=value.byteLength;if(n>limite){await lector.cancel();throw Error('El archivo supera el límite del visor.')}trozos.push(value)}}finally{lector.releaseLock()}
  const out=new Uint8Array(n);let p=0;for(const a of trozos){out.set(a,p);p+=a.length}return out
}
const seguros=new Set('A ABBR B BLOCKQUOTE BR CAPTION CODE DD DEL DIV DL DT EM FIGCAPTION FIGURE H1 H2 H3 H4 H5 H6 HR I IMG KBD LI OL P PRE Q S SAMP SMALL SPAN STRONG SUB SUP TABLE TBODY TD TH THEAD TFOOT TR U UL VAR'.split(' '))
const descartar=new Set('SCRIPT STYLE IFRAME OBJECT EMBED FORM INPUT BUTTON SELECT TEXTAREA LINK META BASE SVG MATH NOSCRIPT TEMPLATE'.split(' '))
function copiarWikipedia(html,base){
  // El template es inerte. Solo reconstruimos elementos y atributos permitidos.
  const template=document.createElement('template');template.innerHTML=html
  const frag=document.createDocumentFragment()
  function copiar(n,dest){
    if(n.nodeType===3){dest.append(document.createTextNode(n.data));return}
    if(n.nodeType!==1||descartar.has(n.tagName))return
    if(n.classList.contains('mw-editsection')||n.classList.contains('navbox'))return
    if(!seguros.has(n.tagName)){for(const h of n.childNodes)copiar(h,dest);return}
    const c=el(n.tagName.toLowerCase())
    if(n.id&&n.id.length<=512)c.id='wiki-'+n.id
    if(n.tagName==='A'){
      try{const u=new URL(n.getAttribute('href')||'',base);if(urlWeb(u.href)){
        c.href=u.href;c.rel='noreferrer noopener'
        if(u.hash&&u.origin===new URL(base).origin&&u.pathname===new URL(base).pathname){c.dataset.wikiFragment=decodeSafe(u.hash.slice(1))}
      }}catch{}
    }else if(n.tagName==='IMG'){
      const alt=n.getAttribute('alt')||''
      try{const u=new URL(n.getAttribute('src')||'',base);if(u.protocol==='https:'&&u.hostname==='upload.wikimedia.org'){c.src=u.href;c.alt=alt;c.loading='lazy';c.referrerPolicy='no-referrer';dest.append(c);return}}catch{}
      if(alt)dest.append(document.createTextNode(alt));return
    }
    if(['TD','TH'].includes(n.tagName))for(const attr of ['colspan','rowspan']){const v=Number(n.getAttribute(attr));if(Number.isInteger(v)&&v>1&&v<=30)c.setAttribute(attr,String(v))}
    if(n.tagName==='TH'&&['row','col','rowgroup','colgroup'].includes(n.getAttribute('scope')))c.setAttribute('scope',n.getAttribute('scope'))
    for(const h of n.childNodes)copiar(h,c)
    if(n.tagName==='TABLE'){const envoltura=el('div',undefined,'tabla');envoltura.append(c);dest.append(envoltura)}else dest.append(c)
  }
  for(const n of template.content.childNodes)copiar(n,frag)
  return frag
}
async function wikipedia(datos,host,signal,titulo){
  const endpoint='https://'+datos.host+'/w/api.php?',status=el('p','Cargando Wikipedia…','visor-estado');host.append(status)
  try{
    const q=new URLSearchParams({format:'json',formatversion:'2',origin:'*',...(datos.search?{action:'query',list:'search',srsearch:datos.search,srlimit:'15'}:{action:'parse',page:datos.page,prop:'text|displaytitle|revid',redirects:'1',disableeditsection:'1',disablelimitreport:'1'})})
    if(!datos.search){const old=new URL(datos.url).searchParams.get('oldid');if(/^\d+$/.test(old||'')){q.delete('page');q.set('oldid',old)}}
    const raw=await descargar(endpoint+q,MAX_WIKI,signal),d=JSON.parse(new TextDecoder().decode(raw))
    if(signal.aborted)return
    if(d.error)throw Error(d.error.info||'Artículo no disponible.')
    host.replaceChildren()
    if(datos.search){
      host.append(el('h1','Wikipedia · '+datos.search));const ul=el('ul',undefined,'wiki-resultados')
      for(const r of d.query?.search||[]){const li=el('li'),a=el('a',r.title);a.href='https://'+datos.host+'/wiki/'+encodeURIComponent(r.title.replaceAll(' ','_'));li.append(a);ul.append(li)}
      if(!ul.children.length)host.append(el('p','No hay resultados.'));else host.append(ul)
      dispatchEvent(new Event('atlas:visor-listo'));return
    }
    if(typeof d.parse?.text!=='string')throw Error('Artículo sin contenido.')
    const base='https://'+datos.host+'/wiki/'+encodeURIComponent((d.parse.title||datos.page).replaceAll(' ','_'))
    const h=el('h1',d.parse.title||datos.page);host.append(h)
    const credito=el('p',undefined,'visor-credito');credito.append('Wikipedia · ',original(base,'Artículo original'), ' · ',original(base+'?action=history','Historial de autores'),' · ',original('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0'));host.append(credito)
    const articulo=el('article',undefined,'wiki-articulo');articulo.append(copiarWikipedia(d.parse.text,base));host.append(articulo);titulo('Wikipedia · '+h.textContent)
    const ir=frag=>{const nodo=document.getElementById('wiki-'+frag);if(nodo&&articulo.contains(nodo))nodo.scrollIntoView({block:'start'})}
    articulo.onclick=e=>{const a=e.target.closest('[data-wiki-fragment]');if(a){e.preventDefault();ir(a.dataset.wikiFragment)}}
    const frag=new URL(datos.url).hash;if(frag)ir(decodeSafe(frag.slice(1)));dispatchEvent(new Event('atlas:visor-listo'))
  }catch(e){if(!signal.aborted){status.textContent='No se pudo cargar Wikipedia. '+e.message;host.replaceChildren(status,original(datos.url))}}
}
async function visorPDF(datos,host,signal,guardarEstado){
  const status=el('p','Cargando PDF…','visor-estado'),barra=el('div',undefined,'pdf-controles'),lienzo=el('div',undefined,'pdf-pagina visor-scroll'),canvas=el('canvas')
  const local=datos.tipo==='pdf-local', archivo=el('input');archivo.type='file';archivo.accept='application/pdf,.pdf';archivo.setAttribute('aria-label','Seleccionar PDF guardado')
  const eleccion=el('label','Abrir PDF de tu equipo','pdf-archivo');eleccion.append(archivo)
  host.append(status,barra,lienzo,eleccion);lienzo.append(canvas);eleccion.hidden=true
  let tarea,doc,render,numero=1,zoom=datos.zoom||1,turno=0
  const numeroInput=el('input');numeroInput.type='number';numeroInput.min='1';numeroInput.value='1';numeroInput.setAttribute('aria-label','Página')
  const total=el('span','/ —'),escala=el('span','100%')
  const atras=boton('←',()=>ir(numero-1),'Página anterior'),siguiente=boton('→',()=>ir(numero+1),'Página siguiente')
  const menos=boton('−',()=>{zoom=Math.max(.5,zoom-.25);dibujar()},'Reducir PDF'),mas=boton('+',()=>{zoom=Math.min(3,zoom+.25);dibujar()},'Ampliar PDF')
  barra.append(atras,numeroInput,total,siguiente,menos,escala,mas);barra.hidden=true;lienzo.hidden=true
  numeroInput.onchange=()=>ir(Number(numeroInput.value))
  function ir(n){if(doc){numero=Math.max(1,Math.min(doc.numPages,Number.isFinite(n)?Math.trunc(n):numero));dibujar()}}
  async function dibujar(){
    if(!doc||signal.aborted)return
    const id=++turno;const anterior=render;anterior?.cancel()
    try{
      if(anterior)await anterior.promise.catch(()=>{})
      const p=await doc.getPage(numero);if(id!==turno||signal.aborted)return
      const base=p.getViewport({scale:1}),disponible=Math.max(100,lienzo.clientWidth-24),v=p.getViewport({scale:Math.min(2,disponible/base.width)*zoom})
      const ratio=Math.min(2,devicePixelRatio||1,4096/v.width,4096/v.height,Math.sqrt(12000000/(v.width*v.height)))
      canvas.width=Math.ceil(v.width*ratio);canvas.height=Math.ceil(v.height*ratio);canvas.style.width=v.width+'px';canvas.style.height=v.height+'px'
      guardarEstado(numero,zoom);numeroInput.value=numero;total.textContent='/ '+doc.numPages;escala.textContent=Math.round(zoom*100)+'%';atras.disabled=numero===1;siguiente.disabled=numero===doc.numPages
      render=p.render({canvasContext:canvas.getContext('2d'),canvas,viewport:v,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});await render.promise;dispatchEvent(new Event('atlas:visor-listo'))
    }catch(e){if(id===turno&&!signal.aborted&&e.name!=='RenderingCancelledException')status.textContent='No se pudo dibujar la página: '+e.message}
  }
  async function cargar(bytes){
    if(signal.aborted)return
    if(bytes.byteLength>MAX_PDF||!new TextDecoder().decode(bytes.subarray(0,1024)).includes('%PDF-'))throw Error('Archivo PDF no válido o demasiado grande.')
    turno++;render?.cancel();await tarea?.destroy();if(signal.aborted)return
    if(!workerURL)workerURL=URL.createObjectURL(new Blob([__ATLAS_PDF_WORKER__],{type:'text/javascript'}))
    GlobalWorkerOptions.workerSrc=workerURL
    tarea=getDocument({data:bytes,isEvalSupported:false,useWasm:false,enableXfa:false,disableFontFace:false})
    doc=await tarea.promise;if(signal.aborted)return
    const p=new URLSearchParams(datos.url.split('#')[1]||'').get('page')
    numero=Math.max(1,Math.min(doc.numPages,Math.trunc(datos.pagina||Number(p)||1)));numeroInput.max=doc.numPages;status.textContent='';status.hidden=true;eleccion.hidden=true;barra.hidden=false;lienzo.hidden=false;await dibujar()
  }
  function fallo(e){if(!signal.aborted){status.hidden=false;status.textContent='PDF no disponible. '+e.message;eleccion.hidden=false;barra.hidden=true;lienzo.hidden=true}}
  archivo.onchange=async()=>{try{const f=archivo.files[0];if(!f)return;if(f.size>MAX_PDF)throw Error('Límite: 32 MiB.');await cargar(new Uint8Array(await f.arrayBuffer()))}catch(e){fallo(e)}}
  let esperaResize,ancho=host.clientWidth
  const observador=new ResizeObserver(()=>{if(host.clientWidth===ancho)return;ancho=host.clientWidth;clearTimeout(esperaResize);esperaResize=setTimeout(dibujar,100)})
  observador.observe(host)
  signal.addEventListener('abort',()=>{observador.disconnect();clearTimeout(esperaResize);turno++;render?.cancel();tarea?.destroy().catch(()=>{})},{once:true})
  try{
    let bytes
    try{bytes=await descargar(datos.url,MAX_PDF,signal,local);if(!new TextDecoder().decode(bytes.subarray(0,1024)).includes('%PDF-'))throw Error('La fuente no devolvió un PDF.')}
    catch(e){
      if(signal.aborted||local||!document.body.dataset.local)throw e
      // Solo PDF públicos HTTPS: el servidor local valida destino, tamaño y firma.
      status.textContent='Cargando PDF desde la fuente…'
      bytes=await descargar('/api/pdf',MAX_PDF,signal,true,{method:'POST',headers:{'Content-Type':'application/json','X-Atlas':'local'},body:JSON.stringify({url:datos.url})})
    }
    await cargar(bytes)
  }catch(e){fallo(e)}
}
export function mostrarVisor(pagina,relaciones,hash,titulo,guardarRuta){
  const control=new AbortController(),datos=clasificar(hash)
  pagina.replaceChildren();relaciones.replaceChildren()
  if(!datos){pagina.append(el('h1','Enlace no válido'));return {destruir:()=>control.abort()}}
  const shell=el('section',undefined,'visor'),barra=el('div',undefined,'visor-barra'),url=el('input',undefined,'visor-url'),host=el('div',undefined,'visor-contenido')
  url.type='text';url.value=datos.url;url.readOnly=true;url.setAttribute('aria-label','Dirección de la página');url.title=datos.url;url.onfocus=()=>url.select()
  barra.append(url)
  if(datos.tipo==='wiki'||datos.tipo==='wiki-lector'){
    const b=boton(datos.tipo==='wiki'?'Lector':'Web original',()=>{
      const q=new URLSearchParams(location.hash.split('?')[1]);if(datos.tipo==='wiki')q.set('lector','1');else q.delete('lector')
      location.hash='#/-/visor?'+q
    },datos.tipo==='wiki'?'Modo lector de Wikipedia':'Mostrar página original de Wikipedia');barra.append(b)
  }
  if(datos.tipo==='web'){barra.append(boton('PDF',()=>{const q=new URLSearchParams(location.hash.split('?')[1]);q.set('formato','pdf');location.hash='#/-/visor?'+q},'Ver como PDF'))}
  if(datos.tipo!=='pdf-local'){
    const a=original(datos.url,'↗');a.className='visor-original';a.title='Abrir original en el navegador';a.setAttribute('aria-label',a.title);barra.append(a)
  }
  shell.append(barra,host);pagina.append(shell)
  relaciones.append(el('h4','Fuente'),el('p',datos.tipo==='pdf-local'?'Documento local':new URL(datos.url).hostname,'visor-dominio'))
  if(datos.tipo==='wiki-lector'){host.classList.add('visor-wiki','visor-scroll');wikipedia(datos,host,control.signal,titulo)}
  else if(datos.tipo==='pdf'||datos.tipo==='pdf-local'){host.classList.add('visor-pdf');visorPDF(datos,host,control.signal,(numero,zoom)=>{
    if(control.signal.aborted)return
    const parametros=new URLSearchParams(location.hash.split('?')[1]);parametros.set('pagina',numero);parametros.set('zoom',zoom)
    const ruta='#/-/visor?'+parametros
    if(ruta!==location.hash)guardarRuta(ruta)
  })}
  else if(datos.tipo==='inseguro')host.append(el('p','Atlas no incrusta webs HTTP sin cifrar. Usa Abrir original.'))
  else{
    host.classList.add('visor-web')
    const frame=el('iframe');frame.title='Sitio externo: '+datos.titulo;frame.setAttribute('sandbox','allow-scripts allow-forms');frame.referrerPolicy='no-referrer';frame.src=datos.url;host.append(frame)
  }
  return {destruir:()=>control.abort()}
}
