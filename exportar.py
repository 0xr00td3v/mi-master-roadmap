"""Exportación del catálogo público. No carga notas, copias locales ni expedientes."""
import csv
import json
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from xml.etree import ElementTree as ET


def seleccion(atlas, tema=None):
    nodes, orden = atlas.load()
    raiz = tema or atlas.RAIZ["id"]
    if raiz not in nodes:
        raise ValueError(f"Identificador desconocido · {raiz}")
    red, catalogo = atlas.red_semantica(nodes), atlas.fuentes()
    temas, ids, fuentes, aristas = [], set(), set(), []
    for k in orden:
        n = nodes[k]
        if k != raiz and n["padre"] not in ids:
            continue
        ids.add(k)
        p = n["padre"] if k != raiz else ""
        temas.append(dict(id=k, titulo=n["t"], ingles=n["en"], tipo=n["k"],
                          area=n["a"], nivel=n.get("n", ""), padre=p))
        if p:
            aristas.append((k, "pertenece", p, "árbol"))
        for i in n.get("meta", {}).get("materiales", []):
            fuentes.add(i)
            aristas.append((k, "material", "@"+i, "área"))
    for k in orden:
        if k not in ids:
            continue
        n = nodes[k]
        for i in n.get("fuentes_clasificacion", []):
            fuentes.add(i)
            aristas.append((k, "material", "@"+i, "clasificación"))
        for grupo in n.get("clasificaciones_relacionadas", []):
            if grupo in ids:
                aristas.append((k, "pertenece", grupo, "clasificación compartida"))
    for a, r, b, origen in red["aristas"]:
        if a not in ids or not (b in ids or b.startswith("@")):
            continue
        if b.startswith("@"):
            fuentes.add(b[1:])
        if origen in catalogo:
            fuentes.add(origen)
        aristas.append((a, r, b, origen))
    paginas = {k: filas for k, filas in atlas.coincidencias(nodes).items() if k in ids}
    fuentes.update(i for filas in paginas.values() for i, _ in filas)
    docs = {"@"+i: f for i, f in catalogo.items() if not tema or i in fuentes}
    return dict(raiz=raiz, temas=temas, fuentes=docs, relaciones=aristas,
                paginas=paginas)


def graphml(d):
    root = ET.Element("graphml", xmlns="http://graphml.graphdrawing.org/xmlns")
    for clave in ("titulo", "tipo", "url", "origen"):
        ET.SubElement(root, "key", id=clave, **{"for": "all", "attr.name": clave, "attr.type": "string"})
    g = ET.SubElement(root, "graph", edgedefault="directed")
    def datos(elemento, **atributos):
        for clave, valor in atributos.items():
            ET.SubElement(elemento, "data", key=clave).text = valor
    # Los identificadores externos llevan @ en JSON y CSV. XML usa un prefijo válido.
    def xmlid(k):
        return "f_"+k[1:] if k.startswith("@") else "t_"+k
    for t in d["temas"]:
        datos(ET.SubElement(g, "node", id=xmlid(t["id"])), titulo=t["titulo"], tipo=t["tipo"])
    for k, f in d["fuentes"].items():
        datos(ET.SubElement(g, "node", id=xmlid(k)), titulo=f["t"], tipo="fuente", url=f["u"])
    for a, r, b, origen in d["relaciones"]:
        datos(ET.SubElement(g, "edge", source=xmlid(a), target=xmlid(b)), tipo=r, origen=origen)
    return ET.ElementTree(root)


def tabla(path, columnas, filas):
    def celda(v):
        s = str(v)
        if s.startswith("@") and s[1:].isdigit():
            return s
        return "'"+s if s.lstrip().startswith(("=", "+", "-", "@")) else s
    with path.open("w", encoding="utf8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(columnas)
        writer.writerows([celda(v) for v in fila] for fila in filas)


def markdown(d):
    profundidad = {"": -1}
    yield "# Temario\n\n"
    for t in d["temas"]:
        k = t["id"]
        profundidad[k] = profundidad[t["padre"]] + 1
        titulo = t["titulo"].replace("[", r"\[").replace("]", r"\]")
        yield "  "*profundidad[k] + f"- {titulo} · {t['ingles']} · `{k}`\n"
    yield "\n## Fuentes\n\n"
    for k, f in d["fuentes"].items():
        yield f"- {k} · [{f['t']}]({f['u']})\n"


def generar(atlas, tema, base):
    d = seleccion(atlas, tema)
    base.mkdir(exist_ok=True, parents=True)
    destino = base / datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    with tempfile.TemporaryDirectory(dir=base) as temporal:
        p = Path(temporal)/"exportacion"
        p.mkdir()
        (p/"atlas.json").write_text(json.dumps(d, ensure_ascii=False), encoding="utf8")
        (p/"temario.md").write_text("".join(markdown(d)), encoding="utf8")
        tabla(p/"temas.csv", list(d["temas"][0]), (t.values() for t in d["temas"]))
        tabla(p/"relaciones.csv", ["desde", "tipo", "hasta", "origen"], d["relaciones"])
        tabla(p/"fuentes.csv", ["id", "titulo", "url", "tipo", "idioma", "doi"],
              ([k, f["t"], f["u"], f["k"], f["l"], f.get("doi", "")] for k, f in d["fuentes"].items()))
        graphml(d).write(p/"atlas.graphml", encoding="utf-8", xml_declaration=True)
        p.rename(destino)
    return destino
