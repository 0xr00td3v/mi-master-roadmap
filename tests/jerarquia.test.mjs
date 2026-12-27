import test from 'node:test'
import assert from 'node:assert/strict'
import { proyectar, disponerJerarquia, ejeDe } from '../web/jerarquia.mjs'

function catalogo(){
  // Seis categorías de tamaños distintos, con descendientes a distinta profundidad.
  const T={r:{t:'Computación',k:'raiz',d:0,p:null,h:[]}}
  for(let i=0;i<6;i++){
    const g='g'+i
    T.r.h.push(g)
    T[g]={t:g,k:'grupo',d:1,p:'r',h:[],fuentes_clasificacion:['2']}
    for(let j=0;j<i+1;j++){
      const a=g+'a'+j
      T[g].h.push(a)
      T[a]={t:a,k:'area',d:2,p:g,h:[],a:String(i*10+j),clasificaciones_relacionadas:['g0']}
      const c=a+'c'
      T[a].h.push(c)
      T[c]={t:c,k:'concepto',d:3,p:a,h:[]}
    }
  }
  return T
}
test('proyecta categorías y ramas sin mutar IDs, fuentes o datos originales',()=>{
  const T=catalogo(), antes=JSON.stringify(T)
  const resumen=proyectar(T,'r',1)
  assert.equal(Object.keys(resumen).length,7)
  assert.deepEqual(resumen.r.h,T.r.h)
  assert.deepEqual(resumen.g0.h,[])
  assert.deepEqual(resumen.g0.fuentes_clasificacion,['2'])
  const rama=proyectar(T,'g3',2)
  assert.equal(rama.g3.p,null)
  assert.equal(rama.g3.d,0)
  assert.equal(rama.g3.k,'raiz')
  assert.equal(rama.g3a0.d,1)
  assert.equal(rama.g3a0c.p,'g3a0')
  assert.equal(rama.g3a0c.d,2)
  assert.equal(ejeDe(T,'r','g3a0c'),'g3')
  assert.equal(ejeDe(T,'r','r'),null)
  assert.equal(JSON.stringify(T),antes)
  assert.equal(Object.keys(proyectar(T,'r',Infinity)).length,Object.keys(T).length)
})
test('las seis categorías conservan mismo radio, sectores iguales y orden estable',()=>{
  const T=catalogo()
  for(const profundidad of [1,2,Infinity]){
    const P=proyectar(T,'r',profundidad)
    const {posiciones,grupos,orden}=disponerJerarquia(P,'r')
    const angulos=T.r.h.map(k=>posiciones.get(k).a)
    for(let i=1;i<angulos.length;i++) assert.ok(Math.abs(angulos[i]-angulos[i-1]-Math.PI/3)<1e-10)
    for(const [i,k] of T.r.h.entries()){
      const p=posiciones.get(k)
      assert.ok(Math.abs(Math.hypot(p.x,p.y)-217.5)<1e-9)
      assert.equal(grupos.get(k),i)
      for(const id of orden.filter(x=>x.startsWith(k))) assert.equal(grupos.get(id),i)
    }
    assert.deepEqual(new Set(orden),new Set(Object.keys(P)))
  }
})
