"""Comprueba las rutas y enumera coincidencias, sin fusionar identificadores."""
from collections import defaultdict, Counter
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import atlas


def rutas(bases):
    hechas = {}
    def visitar(a, cadena):
        if a in cadena or a not in bases:
            raise ValueError("Ruta inválida " + " → ".join((*cadena, a)))
        if a not in hechas:
            if len(bases[a]) != len(set(bases[a])):
                raise ValueError(f"Base repetida en {a}")
            previas = set()
            for b in bases[a]:
                previas.update(visitar(b, (*cadena, a)))
                previas.add(b)
            hechas[a] = previas
        return hechas[a]
    for a in bases:
        visitar(a, ())
    return hechas


def informes():
    n, orden = atlas.load()
    areas = {v["a"]:v for v in n.values() if v["k"]=="area"}
    bases = {a:v["meta"].get("base",[]) for a,v in areas.items()}
    previas = rutas(bases)
    menciones = atlas.coincidencias(n)
    directas = atlas.referencias(n)
    docs = json.loads((ROOT/"relaciones/paginas.json").read_text())["documentos"]
    matrices = defaultdict(Counter)
    archivos = sorted((ROOT/"docs/matrices").glob("*.md"))
    for p in archivos:
        for l in p.read_text().splitlines():
            if l.startswith("| "):
                a = l.split("|")[2].strip()
                if a in areas:
                    matrices[a][p.stem]+=1
    repetidos = defaultdict(list)
    por_area = defaultdict(list)
    cubiertos = set()
    subtemas = set()
    for k in orden:
        v = n[k]
        por_area[v["a"]].append(k)
        if v["k"]=="concepto":
            repetidos[v["t"]].append(k)
        if v["k"]=="subtema":
            subtemas.add(k)
            if [n[x].get("n") for x in v["hijos"]] != [1,2,3,4,5]:
                raise ValueError(f"Secuencia de niveles anómala en {k}")
        if k in directas or k in menciones:
            padre = k
            while padre and n[padre]["k"]!="subtema":
                padre = n[padre]["padre"]
            if padre:
                cubiertos.add(padre)
    grupos = {t:l for t,l in repetidos.items() if len(l)>1}
    decisiones = atlas.sentidos(n)
    tabla = ["# Títulos coincidentes", "",
             "El ID identifica una hoja. El título puede tener varios sentidos o corresponder a la misma noción en más de un itinerario. La coincidencia por sí sola no implica equivalencia.", "",
             "| Título | Relación y contexto | Área e ID |", "| --- | --- | --- |"]
    for t, keys in sorted(grupos.items()):
        motivo = [decisiones[t][0]]
        if len(set(n[k]["a"] for k in keys))<len(keys):
            motivo.append("misma área")
        if len(set(n[k]["en"].casefold() for k in keys))>1:
            motivo.append("inglés distinto")
        ids = " · ".join(n[k]["a"]+" · "+n[n[k]["padre"]]["t"]+" · `"+k+"`" for k in keys)
        tabla.append(f'| {t} | {", ".join(motivo) or "entre áreas"} | {ids} |')
    clases = Counter(x[0] for x in decisiones.values())
    elegidos = len(subtemas & directas.keys())
    informe = ["# Auditoría por área", "",
               f"Se examinaron {len(areas)} áreas y {len(subtemas)} subtemas. Se validan el orden de los cinco niveles y la ausencia de ciclos entre bases. Hay [{len(grupos)} títulos coincidentes](coincidencias.md) que suman {sum(len(l)-1 for l in grupos.values())} apariciones adicionales.", "",
               "La revisión contextual distingue " + ", ".join(f"{num} grupos de {c}" for c,num in sorted(clases.items())) + ". Cada ruta conserva su identificador y sus notas independientemente de la clasificación.", "",
               f"Hay referencias seleccionadas en {elegidos} de los {len(subtemas)} encabezados de subtema. Se cuentan únicamente enlaces asignados a ese nivel, sin herencia automática. Un recurso puede cubrir solo una parte de la rama.", "",
               f"Las {len(archivos)} [matrices](cobertura.md) se cuentan por destino declarado. Una asignación curricular es una pista de revisión. Algunas son heredadas y no acreditan una equivalencia académica.", "",
               f"Hay {len(directas)} temas con referencias seleccionadas y {len(menciones)} con coincidencias de texto en {len(docs)} PDF ({sum(d[0] for d in docs.values())} páginas). Al descontar solapamientos quedan {len(set(directas)|set(menciones))} temas distintos. La comparación usa palabras inglesas consecutivas normalizadas. Comprueba el contexto y la edición antes de citar.", "",
               f"Se encontraron enlaces específicos o menciones en {len(cubiertos)} de {len(subtemas)} subtemas. Las fuentes generales de área se excluyen. La última columna indica cuántas entradas de cada matriz remiten al área.", "",
               "| Área | Bases transitivas incluidas | Temas con referencia | Temas con menciones | Subtemas con alguna pista | Matrices |", "| --- | ---: | ---: | ---: | ---: | --- |"]
    for a,v in sorted(areas.items(), key=lambda par: int(par[0])):
        ids = set(por_area[a])
        mx = " · ".join(f"[{m}](matrices/{m}.md) {num}" for m,num in sorted(matrices[a].items()))
        informe.append(f'| {a} · {v["t"]} | {len(previas[a])} | {len(ids & directas.keys())} | {len(ids & menciones.keys())} | {len(ids & cubiertos)}/{len(ids & subtemas)} | {mx or "Sin destino"} |')
    informe.extend(["", "## Pendientes sin referencia directa ni coincidencia en el subárbol", ""])
    informe.extend(f'- {n[k]["a"]} · {n[k]["t"]} (`{k}`)' for k in orden if k in subtemas-cubiertos)
    if not subtemas-cubiertos:
        informe.append("Ninguno según este criterio. Una sola mención basta para contar la rama. La revisión académica de las lecturas continúa.")
    return {ROOT/"docs/auditoria.md":"\n".join(informe)+"\n", ROOT/"docs/coincidencias.md":"\n".join(tabla)+"\n"}


if __name__ == "__main__":
    for path, texto in informes().items():
        if "--comprobar" in sys.argv:
            if texto != path.read_text(encoding="utf8"):
                raise SystemExit(f"Desactualizado {path.name}")
        else:
            path.write_text(texto,encoding="utf8")
