import { retos, evaluar } from './retos.mjs'
import { combinar } from './cuaderno.mjs'
// El progreso de este panel solo pertenece al navegador.
export function estudio({D, enlace, esc, mostrar, actualId}) {
  const T = D.temas
  const $ = s => document.querySelector(s)
  const panel = document.createElement('section')
  panel.id = 'estudio'
  panel.setAttribute('aria-label', 'Preferencias y biblioteca personal')
  $('#buscar').before(panel)
  const key = 'atlas.estudio.v1'
  let db = {tema:'auto', tipo:'serif', tam:17, pestanas:[], visitas:[], favoritos:[], notas:{}, modo:'preguntas'}
  try { Object.assign(db, JSON.parse(localStorage.getItem(key) || '{}')) } catch {}
  function save() {
    try { localStorage.setItem(key, JSON.stringify(db)) }
    catch { $('#aviso').textContent = 'Sin almacenamiento. Exporta antes de salir.' }
  }
  const lista = keys => keys.filter(k=>T[k]).map(k=>'<li>'+enlace(k)+'</li>').join('') || '<li>Sin temas</li>'
  const due = () => Object.keys(db.notas).filter(k=>T[k] && db.notas[k].fecha <= Date.now())
  panel.innerHTML = `<div class="controles">
    <select aria-label="Tema visual" id="tema"><option value="auto">Sistema</option><option value="claro">Claro</option><option value="noche">Noche</option><option value="oled">OLED</option></select>
    <select aria-label="Tipografía" id="tipo"><option value="serif">Serif</option><option value="sans">Sans</option><option value="mono">Mono</option></select>
    <button id="menos" aria-label="Reducir letra">A−</button><button id="mas" aria-label="Aumentar letra">A+</button></div>
    <details id="personal"><summary>Mi biblioteca</summary><div id="guardados"></div>
    <button id="exportar">Exportar apuntes</button>
    <button id="importar">Importar copia</button><input type="file" accept=".json" id="copia" hidden>
    <small>Conserva las notas actuales. Solo añade apuntes y favoritos.</small></details><small role="status" id="aviso"></small>`
  const media = matchMedia('(prefers-color-scheme: dark)')
  function aplicar() {
    const root = document.documentElement
    root.dataset.tema = db.tema==='auto' ? (media.matches?'noche':'claro') : db.tema
    root.dataset.tipo = db.tipo
    root.style.setProperty('--tam', db.tam+'px')
  }
  for (const id of ['tema','tipo']) {
    const control = $('#'+id)
    control.value = db[id]
    control.onchange = () => { db[id]=control.value; save(); aplicar(); mostrar() }
  }
  media.addEventListener('change',()=>{ if(db.tema==='auto'){aplicar();mostrar()} })
  for(const [id,step] of [['menos',-1],['mas',1]]) $('#'+id).onclick=()=>{
    db.tam=Math.min(26, Math.max(15,db.tam+step)); aplicar(); save()
  }
  aplicar()
  function biblioteca(){
    $('#guardados').innerHTML = '<b>Para repasar</b><ul>'+lista(due())+'</ul><b>Favoritos</b><ul>'+lista(db.favoritos)+'</ul><b>Recientes</b><ol>'+lista(db.visitas)+'</ol><b>Con apuntes</b><ul>'+lista(Object.keys(db.notas))+'</ul>'
  }
  $('#personal').ontoggle=biblioteca
  $('#exportar').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}))
    a.download='atlas-personal.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  }
  $('#importar').onclick=()=>$('#copia').click()
  $('#copia').onchange=async e=>{
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try{
      const {datos,nuevas,omitidas}=combinar(db,JSON.parse(await file.text()),T)
      localStorage.setItem(key,JSON.stringify(datos))
      db=datos
      biblioteca(); mostrar()
      $('#aviso').textContent='Notas añadidas · '+nuevas+' · existentes o desconocidas · '+omitidas
    }catch{
      $('#aviso').textContent='Revisa el formato de la copia y el espacio disponible.'
    }
  }
  function lectura(on) {
    document.body.classList.toggle('lectura',on)
    $('#salir').hidden=!on
  }
  document.body.insertAdjacentHTML('afterbegin','<button id="salir" hidden>Salir de lectura · Esc</button>')
  $('#salir').onclick=()=>lectura(false)
  addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault(); lectura(false)
      document.body.classList.add('arbol-abierto')
      $('#ver-arbol').setAttribute('aria-expanded','true'); $('#q').focus(); $('#q').select()
    }
    if(e.key==='Escape'){
      lectura(false); $('#resultados').hidden=true
      document.body.classList.remove('arbol-abierto'); $('#ver-arbol').setAttribute('aria-expanded','false')
    }
  })
  addEventListener('hashchange',()=>{if(location.hash.startsWith('#/-/'))lectura(false)})
  const ruta = k => {
    const seen = new Set()
    function visit(i) { if(!seen.has(i)){seen.add(i); for(const b of T[i].bases||[]) visit(b); order.push(i)} }
    const order=[]; visit(k);return order.slice(0,-1)
  }
  biblioteca()
  return function render(k){
    const t=T[k], f=t.ficha
    db.visitas=[k,...db.visitas.filter(x=>x!==k)].slice(0,15);save()
    const nota = db.notas[k] || {texto:'',grado:0}
    const bases=ruta(k)
    const box = document.createElement('section')
    box.className='cuaderno'
    $('#pagina .en').after(box)
    box.innerHTML=`<div class="controles">
      <button id="favorito"></button><button id="leer">Lectura</button>
      <button id="fijar"></button><button id="comparar">Comparar</button><button id="imprimir">Imprimir</button></div>
      <nav id="fijas" class="controles" aria-label="Pestañas fijadas"></nav>
      <div id="par" hidden></div>
      ${bases.length?'<p>Estudia antes · '+bases.map(x=>enlace(x)).join(' → ')+'</p>':''}
      ${t.sigue?.length?'<p>Se aplica en · '+t.sigue.map(x=>enlace(x)).join(' · ')+'</p>':''}
      ${f?`<article><p class="sub">Laboratorio · ${esc(f.area)}</p><h2>${esc(f.pregunta)}</h2>
        <p>${esc(f.reto)}</p><button id="alternar"></button><div id="enciclopedia" class="md">${f.html}</div>
        <h3>Lecturas del tema</h3><ul>${f.refs.map(r=>'<li><a target="_blank" rel="noreferrer" href="'+esc(D.fuentes[r.id].u)+'">'+esc(D.fuentes[r.id].t)+'</a> · '+esc(r.seccion)+'</li>').join('')}</ul>
        <p><b>Evidencia de dominio</b> · ${esc(f.prueba)}</p></article>`:''}
      <details id="apunte"><summary>Cuaderno y repaso · ${nota.grado}/7</summary>
        <label>Explicación, errores y evidencias<textarea rows="6" id="texto">${esc(nota.texto)}</textarea></label>
        <label>Dominio <select id="grado">${['Sin estudiar','Reconozco','Explico','Resuelvo','Implemento','Comparo','Investigo','Defiendo'].map((g,i)=>'<option value="'+i+'">'+i+' · '+g+'</option>').join('')}</select></label>
        <button id="repasar">Registrar repaso</button><p id="fecha" role="status"></p>
        <small>Guardado en este navegador. Exporta desde Mi biblioteca. Independiente de Obsidian.</small></details>`
    function fichas(){
      $('#fijas').innerHTML=db.pestanas.filter(x=>T[x]).map(x=>enlace(x)).join('')
      $('#fijar').textContent=db.pestanas.includes(k)?'Soltar pestaña':'Fijar pestaña'
    }
    fichas()
    $('#fijar').onclick=()=>{
      db.pestanas=db.pestanas.includes(k)?db.pestanas.filter(x=>x!==k):[k,...db.pestanas]
      fichas();save()
    }
    function star(){ $('#favorito').textContent=db.favoritos.includes(k)?'★ Guardado':'☆ Guardar' }
    star()
    $('#favorito').onclick=()=>{db.favoritos=db.favoritos.includes(k)?db.favoritos.filter(x=>x!==k):[k,...db.favoritos];save();star();biblioteca()}
    $('#leer').onclick=()=>lectura(true)
    $('#imprimir').onclick=()=>window.print()
    $('#comparar').onclick=()=>{
      const par=$('#par');par.hidden=!par.hidden
      if(par.hidden)return
      const opciones=[...new Set([...db.pestanas,...db.visitas,...db.favoritos,...Object.keys(T).filter(x=>T[x].ficha)])].filter(x=>x!==k&&T[x])
      par.innerHTML='<label>Comparar con <select id="otro">'+opciones.map(x=>'<option value="'+esc(x)+'">'+esc(T[x].t)+'</option>').join('')+'</select></label><label id="ajuste">Reparto <input type="range" min="30" max="70" value="50"></label><div class="columnas"></div>'
      $('#ajuste input').oninput=e=>{
        const n=Number(e.target.value)
        $('.columnas').style.setProperty('--division',n+'fr '+(100-n)+'fr')
      }
      const pintar=()=>{ $('.columnas').innerHTML=[k,$('#otro').value].filter(Boolean).map(x=>'<div><h3>'+enlace(x)+'</h3>'+esc(T[x].ficha?.prueba||T[x].m?.prueba||T[x].en)+'<ul>'+lista(T[x].h)+'</ul></div>').join('') }
      $('#otro').onchange=pintar;pintar()
    }
    if(f && Object.hasOwn(retos,k)){
      const reto=document.createElement('form')
      reto.id='diagnostico'
      reto.innerHTML='<h3>Prueba con otros datos</h3><label>'+esc(retos[k][0])+' <input name="respuesta" inputmode="decimal" autocomplete="off"></label> <button>Comprobar</button><p role="status"></p>'
      reto.onsubmit=e=>{
        e.preventDefault()
        reto.querySelector('p').textContent=evaluar(k,reto.elements.respuesta.value)
      }
      $('#apunte').before(reto)
    }
    if(f){
      const alternar=()=>{ $('#enciclopedia').hidden=db.modo!=='texto';$('#alternar').textContent=db.modo==='texto'?'Volver a investigar':'Ver explicación y resultados' }
      $('#alternar').onclick=()=>{db.modo=db.modo==='texto'?'preguntas':'texto';save();alternar()};alternar()
    }
    $('#grado').value=nota.grado
    const fecha=()=>{ $('#fecha').textContent=nota.fecha?'Próximo repaso · '+new Date(nota.fecha).toLocaleDateString('es-CO'):'' }
    fecha()
    $('#texto').oninput=()=>{nota.texto=$('#texto').value
      if(!nota.texto.trim() && nota.grado>1){
        nota.grado=1;delete nota.fecha;fecha()
        $('#grado').value=1
        $('#apunte summary').textContent='Cuaderno y repaso · 1/7'
      }
      db.notas[k]=nota;save()}
    $('#repasar').onclick=()=>{
      const grado=Number($('#grado').value)
      if(grado>1&&!nota.texto.trim()){ $('#fecha').textContent='Registra una evidencia antes de avanzar.';return }
      nota.grado=grado
      nota.fecha=Date.now()+[0,1,2,4,7,14,30,60][nota.grado]*86400000
      db.notas[k]=nota;save();fecha();biblioteca()
      $('#apunte summary').textContent='Cuaderno y repaso · '+nota.grado+'/7'
    }
    if($('#personal').open)biblioteca()
  }
}
