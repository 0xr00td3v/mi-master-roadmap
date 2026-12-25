// Las decisiones se escriben solo en las notas. Una fila cuenta una vez por edición.
const estados=['confirmada','parcial','pendiente','rechazada','excluida','conflicto']

export function revisar(marco, notas) {
  const filas = marco.elementos.map(f=>({...f,decisiones:[],estado:'pendiente'}))
  const porId = new Map(filas.map(f=>[f.id,f]))
  const avisos=[]
  for (const n of notas) {
    for (const linea of n.cobertura || []) {
      const [clave,estado,extra]=linea.trim().split(/\s+/)
      const [edicion,id]=clave.split('/')
      if (edicion!==marco.id) continue
      const fila=porId.get(id)
      if (!fila || extra || clave!==edicion+'/'+id || !['confirmada','parcial','rechazada','excluida'].includes(estado)) {
        avisos.push(n.titulo+' · revisar '+linea)
        continue
      }
      if (!fila.decisiones.some(d=>d.nota.id===n.id && d.estado===estado))
        fila.decisiones.push({nota:n,estado})
    }
  }
  for (const fila of filas) {
    const lista=fila.decisiones.map(d=>d.estado)
    const conflicto=lista.includes('excluida') && lista.some(v=>v!=='excluida') ||
      fila.decisiones.some(d=>fila.decisiones.some(e=>d.nota.id===e.nota.id && d.estado!==e.estado))
    fila.estado=conflicto?'conflicto':estados.find(s=>lista.includes(s))||'pendiente'
  }
  const total=filas.filter(f=>f.estado!=='excluida').length
  const confirmadas=filas.filter(f=>f.estado==='confirmada').length
  return {filas,avisos,total,confirmadas}
}

export function cobertura(pagina,esc,vinculo,indice) {
  if (!indice) {pagina.textContent='Cargando correspondencias…';return}
  const {marcos,notas}=indice
  const prev=[...pagina.querySelectorAll('[data-filtro]')].map(x=>x.value)
  pagina.innerHTML=`<h1>Cobertura académica</h1>
    <p>Cada unidad cuenta una vez si al menos una nota tiene una correspondencia confirmada sin conflicto. Se omiten las exclusiones. El indicador describe vínculos documentales y no mide comprensión.</p>
    <div class="red-filtros"><label>Marco<select data-filtro>${marcos.map(m=>'<option>'+esc(m.id)+'</option>').join('')}</select></label>
    <label>Estado<select data-filtro><option value="">Todos</option>${estados.map(e=>'<option>'+e+'</option>').join('')}</select></label>
    <label>Filtrar unidades <input data-filtro type="search"></label></div>
    <div class="resumen"></div><details><summary>Registrar una decisión en Obsidian</summary>
    <p>Usa la propiedad YAML <code>cobertura</code> con una lista de decisiones. Conserva la edición y la clave de la unidad. Puedes escribir confirmada, parcial, rechazada o excluida. Retirar la declaración devuelve la unidad a revisión si no hay otras decisiones.</p><pre></pre></details>
    <div class="tabla-marco"><table><thead><tr><th>Unidad y área sugerida</th><th>Estado</th><th>Apuntes</th></tr></thead><tbody></tbody></table></div>`
  const filtros=[...pagina.querySelectorAll('[data-filtro]')]
  prev.forEach((v,i)=>{filtros[i].value=v})
  const [edicion,estado,buscar]=filtros
  function pintar() {
    const m=marcos.find(x=>x.id===edicion.value)
    const {filas,avisos,total,confirmadas}=revisar(m,notas)
    const visibles=filas.filter(f=>(!estado.value||f.estado===estado.value) &&
      [f.id,f.area,f.criterio,...f.decisiones.map(d=>d.nota.titulo)].join(' ').toLowerCase().includes(buscar.value.toLowerCase()))
    const porcentaje=total?' · '+(100*confirmadas/total).toFixed(1)+' %':''
    pagina.querySelector('.resumen').innerHTML=`<p><strong>${confirmadas} de ${total} en alcance${porcentaje}</strong> · ${filas.length-total} excluidas · ${visibles.length} filas visibles</p>
      <p class="en">Matriz ${esc(m.id)} · ${esc(m.version)} · Fuentes ${m.fuentes.map(n=>'<a href="#/-/fuentes?ref='+n+'">'+n+'</a>').join(', ')}</p>`+
      avisos.map(a=>'<p role="alert">'+esc(a)+'</p>').join('')
    pagina.querySelector('pre').textContent='cobertura:\n  - '+m.id+'/'+(visibles[0]?.id||'UNIDAD')+' parcial'
    pagina.querySelector('tbody').innerHTML=visibles.map(f=>
      `<tr><td><details><summary>${esc(f.id)}</summary>${esc(f.criterio)}</details>Área ${esc(f.area)}</td><td>${esc(f.estado)}</td><td>${f.decisiones.map(d=>vinculo(d.nota)+' · '+esc(d.estado)).join('<br>')||'—'}</td></tr>`).join('')
  }
  for (const f of filtros) f.oninput=pintar
  pintar()
}
