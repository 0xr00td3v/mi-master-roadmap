"""Verificación local, sin red. Uso: python verificar.py [ATLAS.json]."""
from pathlib import Path
import sys,json,graphlib
if not __debug__:raise RuntimeError("Ejecuta sin -O para activar las comprobaciones")
path=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name('ATLAS.json')
d=json.loads(path.read_text(encoding='utf-8'))
modules=d['modulos'];sources=d['fuentes'];seq=d['secuencia']
assert len(seq)==len(set(seq))==len(modules) and set(seq)==modules.keys()
topics={};g={};bg={}
for k in seq:
 m=modules[k];assert k==m['id']
 assert set(m['fuentes'])<=sources.keys() and m['principal'] in m['fuentes']
 assert all(q in modules and seq.index(q)<seq.index(k) for q in m['bases']),k
 g[k]=m['bases']
 for t in m['conceptos']:
  c=t['id']; assert c and c not in topics,c
  topics[c]=t
  bg[c]=t['bases_directas']
  if t.get('original'):assert t['fuente'] in m['fuentes'] and t['demostracion'] and t['localizador']
for graph in (g,bg):
 assert set(graphlib.TopologicalSorter(graph).static_order())==graph.keys()
assert set(sum(d['relaciones'],[]))<=topics.keys()
assert len({r['url'] for r in sources.values()})==len(sources)
assert all(q in modules for q in modules['3B']['al_menos_una'])
for r in d['rutas']:
 seen=set()
 for k in r['recorrido']:
  assert k in modules and k not in seen and set(g[k])<=seen,(r['nombre'],k)
  any_of=modules[k].get('al_menos_una',[])
  assert not any_of or set(any_of)&seen
  seen.add(k)
 assert set(r['objetivos'])<=seen
us=d['cs2023']
assert len({r['unidad']for r in us})==len(us)==162
assert len(set(r['area'] for r in us))==17
assert all(x['modulo']in modules and x['fuente_apoyo'] in sources and x['pagina']>0 for x in us)
cats={x['codigo']for x in d['taxonomia']}
assert len(cats)==len(d['taxonomia'])
assert all(set(x['puente'])<=modules.keys() for x in d['taxonomia'])
assert len(set(x['id'] for x in d['arxiv']))==len(d['arxiv'])
for x in d['arxiv']:
 assert x['url'].endswith(x['id']) and 'v' in x['id']
 assert set(x['bases'])<=modules.keys() and set(x['contraste'])<=sources.keys() and set(x['categorias'])<=cats
v=d['recuento']
assert len(modules)==v['modulos'] and len(sources)==v['fuentes'] and len(topics)==v['conceptos']
assert sum(1 for c in topics.values() if c.get('original'))==v['originales']==93
assert len(bg)==v['conceptos_con_bases_propuestas']
assert sum(len(a)for a in bg.values())==v['dependencias_directas']
order=d['orden_conceptos']
index={a:n for n,a in enumerate(order)}
assert len(index)==len(order) and index.keys()==topics.keys()
assert all(index[b]<index[a] for a in bg for b in bg[a])
assert len(d['areas'])==v['areas']==9
branches=[b for a in d['areas']for b in a['ramas']]
assert len({b['rama']for b in branches})==len(branches)==v['ramas']==60
assert set(sum([b['modulos']for b in branches],[]))==modules.keys()
for b in branches:
 assert set(b['fuentes'])<=sources.keys() and b['pregunta'] and b['progresion'] and b['reto']
assert len(d['entrada'])==v['actividades_iniciales']==12
for n,t in enumerate(d['entrada'],1):
 assert t['paso']==n and t['fuente']in sources and set(t['conceptos'])<=topics.keys()
 assert sum(q['correcta'] for q in t['opciones'])==1
 assert all(q['correcta'] or q['ayuda'] for q in t['opciones'])
for r in d['rutas']:
 a={c['id'] for i in r['recorrido'] for c in modules[i]['conceptos']}
 b=set(r['puentes'])
 assert not a&b and b<=topics.keys()
 assert all(set(bg[i])<=a|b for i in a|b)
print('Verificadas las áreas, los puentes, los ejercicios iniciales y el orden de las bases.')
print('Correcto. Grafo, rutas, referencias y versiones consistentes.')
print(json.dumps(v,ensure_ascii=False,indent=2))
