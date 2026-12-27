// Lector de Wikipedia: una ruta normal de Atlas, sin un navegador interno.
const MAX_WIKI=4*1024*1024
function urlWeb(s){
  try{const u=new URL(s);if(['https:','http:'].includes(u.protocol)&&!u.username&&!u.password&&u.href.length<=4096)return u}catch{}
  return null
}
function destinoWikipedia(s){
  const u=urlWeb(s)
  if(!u||u.protocol!=='https:'||!/^[-a-z0-9]+(?:\.m)?\.wikipedia\.org$/.test(u.hostname)||u.port)return null
  if(u.searchParams.has('action')&&u.searchParams.get('action')!=='view')return null
  let page=''
  try{page=u.pathname.startsWith('/wiki/')?decodeURIComponent(u.pathname.slice(6)):u.pathname==='/w/index.php'?u.searchParams.get('title')||'':''}catch{return null}
  const search=(u.pathname.startsWith('/wiki/')||u.pathname==='/w/index.php')?u.searchParams.get('search')||'':''
  if(!page&&!search)return null
  return {url:u.href,host:u.hostname.replace('.m.wikipedia.org','.wikipedia.org'),page,search}
}
function rutaOrigen(s){
  return typeof s==='string'&&s.startsWith('#/')&&s.length<=2000&&!/^#\/-\/(?:wikipedia|visor)(?:[?]|$)/.test(s)?s:'#/'
}
export function leerRutaWikipedia(hash){
  const [ruta,consulta]=hash.split('?')
  if(!['#/-/wikipedia','#/-/visor'].includes(ruta))return null
  const q=new URLSearchParams(consulta)
  const d=destinoWikipedia(q.get('url'))
  return d?{...d,desde:rutaOrigen(q.get('desde'))}:null
}
export function rutaWikipedia(url,desde='#/'){
  const d=destinoWikipedia(url)
  if(!d)return null
  const origen=leerRutaWikipedia(desde)?.desde||rutaOrigen(desde)
  return '#/-/wikipedia?'+new URLSearchParams({url:d.url,desde:origen})
}
function decodeSafe(s){try{return decodeURIComponent(s)}catch{return s}}
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function original(url,text='Abrir original'){
  const a=el('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.dataset.fuera='1';return a
}
async function descargar(url,limite,signal){
  const r=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'})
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
        c.href=u.href;c.target='_blank';c.rel='noreferrer noopener'
        if(u.hash&&u.origin===new URL(base).origin&&u.pathname===new URL(base).pathname){c.dataset.wikiFragment=decodeSafe(u.hash.slice(1));c.removeAttribute('target')}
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
      host.append(el('h1','Wikipedia · '+datos.search));titulo('Wikipedia · '+datos.search);const ul=el('ul',undefined,'wiki-resultados')
      for(const r of d.query?.search||[]){const li=el('li'),a=el('a',r.title);a.href='https://'+datos.host+'/wiki/'+encodeURIComponent(r.title.replaceAll(' ','_'));a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li)}
      if(!ul.children.length)host.append(el('p','No hay resultados.'));else host.append(ul)
      return
    }
    if(typeof d.parse?.text!=='string')throw Error('Artículo sin contenido.')
    const base='https://'+datos.host+'/wiki/'+encodeURIComponent((d.parse.title||datos.page).replaceAll(' ','_'))
    const h=el('h1',d.parse.title||datos.page);host.append(h)
    const credito=el('p',undefined,'visor-credito');const version=d.parse.revid?base+'?oldid='+encodeURIComponent(d.parse.revid):base;credito.append('Wikipedia · ',original(version,'Artículo original'), ' · ',original(base+'?action=history','Historial de autores'),' · ',original('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0'));host.append(credito)
    const articulo=el('article',undefined,'wiki-articulo');articulo.append(copiarWikipedia(d.parse.text,base));host.append(articulo);titulo('Wikipedia · '+h.textContent)
    const ir=frag=>{const nodo=document.getElementById('wiki-'+frag);if(nodo&&articulo.contains(nodo))nodo.scrollIntoView({block:'start'})}
    articulo.onclick=e=>{const a=e.target.closest('[data-wiki-fragment]');if(a){e.preventDefault();ir(a.dataset.wikiFragment)}}
    const frag=new URL(datos.url).hash;if(frag)ir(decodeSafe(frag.slice(1)))
  }catch(e){if(!signal.aborted){status.textContent='No se pudo cargar Wikipedia. '+e.message;host.replaceChildren(status,original(datos.url))}}
}

export function mostrarWikipedia(pagina,relaciones,hash){
  const control=new AbortController(),datos=leerRutaWikipedia(hash)
  pagina.replaceChildren();relaciones.replaceChildren()
  const shell=el('section',undefined,'lector-wikipedia')
  const nav=el('nav',undefined,'wiki-navegacion'),volver=el('a','← Volver a la enciclopedia')
  volver.href=datos?.desde||'#/';nav.append(volver);shell.append(nav);pagina.append(shell)
  if(!datos){shell.append(el('h1','Enlace no disponible'));return {destruir:()=>control.abort()}}
  nav.append(original(datos.url,'Abrir original ↗'))
  const host=el('div',undefined,'visor-wiki');shell.append(host)
  relaciones.append(el('h4','Fuente'),el('p',datos.host,'visor-dominio'))
  wikipedia(datos,host,control.signal,nombre=>{document.title=nombre+' · Enciclopedia del conocimiento computacional'})
  return {destruir:()=>control.abort()}
}
