"""Expedientes privados de bibliografía. Ningún resultado actualiza el Atlas."""
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
import json
import re
import tempfile
import unicodedata

import atlas
from herramientas.catalogos import ficha, federar, limpio


def normal(s):
    texto = "".join(c for c in unicodedata.normalize("NFKD", s.casefold()) if not unicodedata.combining(c))
    return " ".join(re.findall(r"\w+[+#]*", texto))


def agrupar(filas):
    # Dos DOI distintos pueden corresponder a versiones diferentes.
    grupos = {}
    por_titulo = defaultdict(set)
    for f in filas:
        clave = f["doi"] or f["url"]
        grupos.setdefault(clave, []).append(f)
        por_titulo[normal(f["titulo"])].add(clave)
    obras = []
    for clave, registros in grupos.items():
        valores = {}
        for campo in ("titulo", "anio", "autores"):
            opciones = [f[campo] for f in registros if f[campo]]
            if len({normal(str(v)) for v in opciones}) > 1:
                valores[campo] = opciones
        similares = set()
        for f in registros:
            similares.update(por_titulo[normal(f["titulo"])] - {clave})
        obras.append(dict(id=clave, registros=registros, discrepancias=valores,
                          mismo_titulo=sorted(similares)))
    return obras


def candidatos(obras, nodes, consulta):
    # Cada título bibliográfico distinto aporta como máximo un voto por expresión.
    existentes = {normal(n[c]) for n in nodes.values() for c in ("t", "en")}
    existentes.add(normal(consulta))
    existentes.discard("")
    comunes = set("a an and are as at by for from in is of on or the to via with using based "
                  "through toward from between into under is not the versus de del con el en la las los para por un una y".split())
    terminos = defaultdict(dict)
    for obra in obras:
        f = obra["registros"][0]
        if (f["tipo"] in ("entidad", "web", "repositorio", "component")
                or not any(r.get("coincide_titulo") for r in obra["registros"])):
            continue
        titulo = normal(f["titulo"])
        for r in obra["registros"]:
            for palabra in r.get("palabras", []):
                termino = normal(palabra)
                if termino and termino not in existentes and len(termino) >= 4:
                    terminos[termino][titulo] = obra["id"]
        palabras = titulo.split()[:60]
        for tam in (2, 3):
            for i in range(len(palabras) - tam + 1):
                fragmento = palabras[i:i+tam]
                frase = " ".join(fragmento)
                if (frase not in existentes and len(set(fragmento)) == tam
                        and not set(normal(consulta).split()).intersection(fragmento)
                        and not comunes.intersection(fragmento)
                        and all(len(w) > 1 and not w.isdigit() for w in fragmento)):
                    terminos[frase][titulo] = obra["id"]
    return [dict(termino=t, obras=sorted(ids.values())) for t, ids in
            sorted(terminos.items(), key=lambda item: (-len(item[1]), item[0])) if len(ids) >= 2][:30]


def fuentes_directas(nodes):
    refs = atlas.referencias(nodes)
    for a, r, b, _ in atlas.red_semantica(nodes, refs)["aristas"]:
        if r in ("define", "documenta"):
            num = int(b[1:])
            if num not in refs.setdefault(a, []):
                refs[a].append(num)
    return refs


def locales(k, nodes, consulta, refs, pdf):
    catalogo = atlas.fuentes()
    motivos = defaultdict(list)
    for i in refs.get(k, []):
        motivos[str(i)].append("referencia directa")
    paginas = dict(pdf.get(k, []))
    for i in paginas:
        motivos[i].append("coincidencia PDF")
    destino = nodes[k]["padre"]
    while destino:
        if refs.get(destino):
            for i in refs[destino]:
                motivos[str(i)].append("contexto · " + destino)
            break
        destino = nodes[destino]["padre"]
    for i in nodes[k].get("meta", {}).get("materiales", []):
        motivos[str(i)].append("material del área")
    for i, f in catalogo.items():
        if len(normal(consulta)) >= 4 and " "+normal(consulta)+" " in " "+normal(f["t"])+" ":
            motivos[i].append("título del catálogo")
    for i, razones in motivos.items():
        f = catalogo[i]
        yield ficha(f.get("titulo", f["t"]), f["u"], f["k"], f.get("autores", []),
                    f.get("anio"), f.get("doi"), origen="atlas", numero=i, motivos=razones, parte=f.get("parte", ""),
                    paginas_pdf=paginas.get(i, []), pdf=(f.get("pdf") or f["u"]).split("#")[0])


def vacios(nodes, k, refs, pdf):
    pila = [k]
    while pila:
        x = pila.pop()
        pila.extend(reversed(nodes[x]["hijos"]))
        if nodes[x]["k"] == "concepto" and x not in refs:
            yield dict(id=x, titulo=nodes[x]["t"], coincidencias_pdf=len(pdf.get(x, [])))


def armar(k, nodes, apis, limite, consulta, ubicaciones):
    q = (consulta or nodes[k]["en"] or nodes[k]["t"]).strip()
    if not 1 <= len(q) <= 260:
        raise ValueError("Usa una consulta de 1 a 260 caracteres")
    refs, pdf = fuentes_directas(nodes), atlas.coincidencias(nodes)
    filas = list(locales(k, nodes, q, refs, pdf))
    estado, externas = federar(apis, q, limite)
    for f in filas + externas:
        f["coincide_titulo"] = bool(normal(q)) and " "+normal(q)+" " in " "+normal(f["titulo"])+" "
    externas.sort(key=lambda f: (f["tipo"] == "entidad", not f["coincide_titulo"]))
    obras = agrupar(filas + externas)
    return dict(tema=k, consulta=q, fecha=datetime.now(timezone.utc).isoformat(),
                proveedores=estado, obras=obras, corpus=ubicaciones,
                posibles_terminos=candidatos(obras, nodes, q),
                sin_referencia_directa=list(vacios(nodes, k, refs, pdf)))


def ris(obras):
    tipos = {"book": "BOOK", "libro": "BOOK", "book-chapter": "CHAP", "chapter": "CHAP",
             "journal-article": "JOUR", "article": "JOUR", "proceedings-article": "CONF",
             "web": "ELEC", "preprint": "UNPB"}
    for obra in obras:
        f = obra["registros"][0]
        if f["tipo"] == "entidad":
            continue
        campos = [("TY", tipos.get(f["tipo"], "GEN")), ("TI", f["titulo"])]
        campos.extend(("AU", a) for a in f["autores"])
        campos.extend([("PY", f["anio"]), ("DO", f["doi"]), ("UR", f["url"]),
                       ("N1", f.get("parte")), ("T2", f.get("obra")), ("SP", f.get("paginas"))])
        for tag, valor in campos:
            if valor:
                yield f"{tag}  - {limpio(valor)}\n"
        yield "ER  - \n\n"


def guardar(informe, base):
    base.mkdir(exist_ok=True, parents=True)
    destino = base / (datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")+"-"+informe["tema"])
    with tempfile.TemporaryDirectory(dir=base) as d:
        tmp = Path(d)/"lote"
        tmp.mkdir(mode=0o700)
        (tmp/"lecturas.txt").write_text(resumen(informe), encoding="utf8")
        (tmp/"expediente.json").write_text(json.dumps(informe, ensure_ascii=False, indent=2), encoding="utf8")
        (tmp/"zotero.ris").write_text("".join(ris(informe["obras"])), encoding="utf8")
        tmp.rename(destino)
    return destino


def resumen(informe):
    lineas = [informe["tema"], informe["consulta"], informe["fecha"], ""]
    for api, estado in informe["proveedores"].items():
        lineas.append(f"{api} · {estado.get('error', estado.get('resultados'))}")
    secciones = defaultdict(list)
    for i, obra in enumerate(informe["obras"], 1):
        f = obra["registros"][0]
        if f["origen"] == "atlas":
            seccion = "Catálogo del Atlas"
        elif f["tipo"] == "entidad":
            seccion = "Entidades por desambiguar"
        elif f["coincide_titulo"]:
            seccion = "Consulta literal en el título normalizado"
        else:
            seccion = "Otras coincidencias por revisar"
        bloque = secciones[seccion]
        bloque.append(f"{i}. {f['titulo']}")
        for r in obra["registros"]:
            datos = [r["origen"], r["tipo"], r["anio"], r.get("obra"), r.get("parte"),
                     r.get("paginas"), ", ".join(r.get("motivos", []))]
            bloque.append("   " + " · ".join(limpio(d) for d in datos if d))
            if r["autores"]:
                bloque.append("   " + " · ".join(r["autores"]))
            bloque.append("   " + r["url"])
            if r.get("paginas_pdf"):
                bloque.append("   Coincidencias de texto, revisa el contexto")
                bloque.extend(f"   {r['pdf']}#page={p}" for p in r["paginas_pdf"])
        if obra["discrepancias"]:
            bloque.append("   Metadatos en desacuerdo · " + ", ".join(obra["discrepancias"]))
        if obra["mismo_titulo"]:
            bloque.append("   Posibles versiones · " + ", ".join(obra["mismo_titulo"]))
        bloque.append("")
    for titulo, lineas_seccion in secciones.items():
        lineas.extend(["", titulo, "", *lineas_seccion])
    for motor in ("storm", "costorm"):
        if motor in informe:
            lineas.extend([motor, *informe[motor]["consultas"]])
            for lugar in informe[motor]["corpus"]:
                lineas.append("Corpus local · " + lugar["url"])
    for lugar in informe["corpus"]:
        lineas.append("Corpus local · " + lugar["url"])
    for termino in informe["posibles_terminos"]:
        lineas.append("Candidato · " + termino["termino"] + " · " + ", ".join(termino["obras"]))
    lineas.append(f"Conceptos sin referencia directa · {len(informe['sin_referencia_directa'])}")
    return "\n".join(lineas) + "\n"
