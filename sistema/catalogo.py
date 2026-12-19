"""Catálogo de Atlas 3: módulos, conceptos, áreas, niveles, rutas y actividades de entrada.

Lee atlas3/ATLAS.json (inventario recibido, no se edita) y aplica encima
atlas3/ampliaciones.json (cambios propios, reversibles). Sin dependencias externas.
"""
import graphlib
import json
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT/"atlas3"
NIVELES = {
    1: ("Ciclo básico", "Resolver problemas cotidianos, explicar una regla, medir, representar información, "
                        "escribir y probar programas sencillos. Proyecto de salida: un contador expresado en papel, tabla y programa."),
    2: ("Pregrado", "Diseñar, justificar, medir y mantener un sistema completo, con corrección, costes, accesibilidad "
                    "y necesidades reales de usuarios."),
    3: ("Maestría", "Método de investigación, una especialización y una tesis o proyecto con comparador, método, "
                    "límites y materiales reproducibles."),
    4: ("Doctorado", "Estado del arte, pregunta abierta real, hipótesis alternativas, contribución original y evaluación "
                     "independiente. Un índice de lecturas no otorga un título."),
}


@lru_cache(maxsize=None)
def load():
    data = json.loads((DATA/"ATLAS.json").read_text(encoding="utf8"))
    extra_path = DATA/"ampliaciones.json"
    extra = json.loads(extra_path.read_text(encoding="utf8")) if extra_path.exists() else {}
    modules = data["modulos"]
    known = {c["id"] for m in modules.values() for c in m["conceptos"]}
    for c in extra.get("conceptos_nuevos", []):
        if c["id"] in known:
            raise ValueError(f"ampliaciones.json repite un concepto existente · {c['id']}")
        modules[c["modulo"]]["conceptos"].append(
            dict(id=c["id"], titulo=c["titulo"], original=False, bases_directas=c["bases_directas"], ampliacion=True))
        known.add(c["id"])
    merged = extra.get("fusiones", {})
    for m in modules.values():
        for c in m["conceptos"]:
            if c["id"] in merged:
                c["fusionado_de"] = c["id"]
                c["id"] = merged[c["id"]]
            c["bases_directas"] = list(dict.fromkeys(merged.get(b, b) for b in c["bases_directas"]))
    known = {merged.get(k, k) for k in known}
    for key, more in extra.get("bases_añadidas", {}).items():
        concept = next(c for m in modules.values() for c in m["conceptos"] if c["id"] == key)
        concept["bases_directas"] = list(dict.fromkeys(concept["bases_directas"] + more))
    for key, bases in concepts_bases(modules).items():
        missing = set(bases) - known
        if missing:
            raise ValueError(f"Base inexistente en el catálogo · {key} · {sorted(missing)}")
    data["ampliaciones"] = extra
    return data


def merged_ids():
    """Id de Atlas 3 → id conservado, para los conceptos fusionados con una ficha anterior."""
    return dict(load()["ampliaciones"].get("fusiones", {}))


def concepts_bases(modules):
    return {c["id"]: c["bases_directas"] for m in modules.values() for c in m["conceptos"]}


def concepts():
    """id → {titulo, modulo, nivel, bases, original, ...} en el orden de la secuencia."""
    data = load()
    out = {}
    for key in data["secuencia"]:
        m = data["modulos"][key]
        for c in m["conceptos"]:
            out[c["id"]] = dict(c, modulo=key, nivel=m["nivel"])
    return out


def module_areas():
    """Módulo → lista de (área, rama) donde aparece."""
    out = {}
    for area in load()["areas"]:
        for rama in area["ramas"]:
            for m in rama["modulos"]:
                out.setdefault(m, []).append((area["area"], rama["rama"]))
    return out


def check_graph(edges):
    """edges: id → lista de bases. Lanza ValueError con un ciclo si lo hay."""
    try:
        return list(graphlib.TopologicalSorter(edges).static_order())
    except graphlib.CycleError as exc:
        raise ValueError("Ciclo en las bases · " + " → ".join(exc.args[1])) from None
