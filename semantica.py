"""Relaciones orientadas del Atlas. La pertenencia al árbol se conserva aparte."""
from collections import defaultdict, Counter
from itertools import combinations
import json

TIPOS = {
    "requiere": ("requiere", "es requisito de"),
    "recomienda": ("recomienda como base", "es base sugerida para"),
    "continua": ("continúa", "precede a"),
    "generaliza": ("generaliza", "especializa"),
    "implementa": ("implementa", "se implementa con"),
    "aplica": ("se aplica en", "usa"),
    "deriva": ("deriva de", "da origen a"),
    "parte": ("es parte de", "incluye"),
    "alternativa": ("es alternativa a",) * 2,
    "autor": ("fue propuesto por", "propuso"),
    "define": ("se define en", "define"),
    "documenta": ("se documenta en", "documenta"),
    "comparte": ("comparte concepto con",) * 2,
    "contexto": ("tiene un uso relacionado en",) * 2,
    "pertenece": ("pertenece a", "contiene"),
}
ORDEN = {"requiere", "recomienda", "continua"}


def ruta(aristas, metas, sugeridas=False):
    deps = defaultdict(list)
    for a, r, b, _ in aristas:
        if r == "requiere" or sugeridas and r in ORDEN:
            deps[a].append(b)
    lista, vistos, activos = [], set(), {}
    for meta in metas:
        pila = [(meta, False)]
        while pila:
            k, salir = pila.pop()
            if salir:
                del activos[k]
                vistos.add(k)
                lista.append(k)
            elif k in activos:
                ciclo = list(activos)[activos[k]:] + [k]
                raise ValueError("Ciclo de estudio · " + " → ".join(ciclo))
            elif k not in vistos:
                activos[k] = len(activos)
                pila.append((k, True))
                pila.extend((v, False) for v in reversed(deps[k]))
    return lista


def construir(nodes, fuentes, refs, sentidos, archivo):
    areas = {n["a"]: k for k, n in nodes.items() if n["k"] == "area"}
    edges, vistos = [], set()

    def agregar(a, r, b, origen):
        par = tuple(sorted((a, b))) if r in {"alternativa", "comparte", "contexto"} else (a, b)
        clave = (par, "orden" if r in ORDEN else r)
        externo = r in {"define", "documenta"}
        destino_valido = b.startswith("@") and b[1:] in fuentes if externo else b in nodes
        if (r not in TIPOS or a not in nodes or a == b or clave in vistos
                or not destino_valido):
            raise ValueError(f"Relación inválida o duplicada · {a} {r} {b}")
        vistos.add(clave)
        edges.append((a, r, b, origen))

    if archivo.exists():
        for a, r, b, cita in json.loads(archivo.read_text(encoding="utf8")):
            if r in {"pertenece", "continua", "comparte", "contexto"} or (
                    cita is not None and str(cita) not in fuentes):
                raise ValueError(f"Origen inválido · {a} {r} {b}")
            agregar(areas.get(a, a), r, areas.get(b, b), str(cita) if cita else "editorial")
    for k, n in nodes.items():
        if n["k"] == "area":
            for num in n.get("meta", {}).get("base", []):
                agregar(k, "recomienda", areas[num], "itinerario")
        if n["k"] == "subtema":
            niveles = [v for v in n["hijos"] if nodes[v]["k"] == "nivel"]
            for previo, actual in zip(niveles, niveles[1:]):
                agregar(actual, "continua", previo, "progresión")
    for tipo, ids in sentidos.values():
        if tipo != "sentidos distintos":
            for x, y in combinations(ids, 2):
                agregar(x, "comparte" if tipo == "concepto compartido" else "contexto", y, "sentidos")
    for k, nums in refs.items():
        for num in nums:
            if ((k, "@"+str(num)), "documenta") not in vistos:
                agregar(k, "documenta", "@"+str(num), "bibliografía")
    # En caso de empate, visitar primero el nivel previo.
    edges.sort(key=lambda e: e[1] != "continua")
    ruta(edges, nodes, True)
    return dict(tipos=TIPOS, aristas=edges)


def cobertura(nodes, red):
    """Cuenta solo relaciones de estudio directas. Un cero requiere revisión humana."""
    medidas = defaultdict(Counter)
    for a, r, b, _ in red["aristas"]:
        if r == "requiere":
            medidas[a]["requisitos"] += 1
        if r in {"define", "documenta"}:
            medidas[a]["fuentes"] += 1
        elif nodes[a]["a"] != nodes[b]["a"]:
            medidas[a]["cruces"] += 1
            medidas[b]["cruces"] += 1
    for k, n in nodes.items():
        if n["k"] == "concepto":
            yield [n["a"], k, *(medidas[k][x] for x in ("requisitos", "fuentes", "cruces"))]
