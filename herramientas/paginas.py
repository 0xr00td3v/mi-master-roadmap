"""Índice de coincidencias en PDF locales. Uso: paginas.py carpeta (archivos 222.pdf, 4.pdf, ...)."""
from collections import defaultdict
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import atlas


def palabras(texto):
    s = unicodedata.normalize("NFKC", texto).lower()
    return re.findall(r"[a-z0-9]+", re.sub(r"(?<=[a-z])-\s*\n(?=[a-z])", "", s))


def terminos(nodos):
    indice = defaultdict(list)
    for k, v in nodos.items():
        if v["k"] not in {"concepto", "subtema", "nivel"}:
            continue
        nombre = v["en"]
        if not re.fullmatch(r"[a-zA-Z0-9 -]+", nombre):
            continue
        tokens = tuple(palabras(nombre))
        if 2 <= len(tokens) <= 7 and len(nombre) >= 10:
            indice[tokens].append(k)
    return indice


def localizar(texto, indice):
    hits = defaultdict(list)
    for pagina, texto_pagina in enumerate(texto.split("\f"), 1):
        tokens = palabras(texto_pagina)
        vistos = set()
        for i in range(len(tokens)):
            for longitud in range(2, min(7, len(tokens)-i)+1):
                frase = tuple(tokens[i:i+longitud])
                if frase in indice:
                    vistos.update(indice[frase])
        for k in vistos:
            hits[k].append(pagina)
    return hits


def generar(carpeta):
    nodos = atlas.load()[0]
    indice = terminos(nodos)
    catalogo = atlas.fuentes()
    documentos, destinos = {}, defaultdict(list)
    for pdf in sorted(carpeta.glob("*.pdf")):
        f = pdf.stem
        if f not in catalogo or (catalogo[f]["k"] != "PDF" and not catalogo[f].get("pdf")):
            raise ValueError(f"Identificador de PDF desconocido {f}")
        texto = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"]).decode()
        if not texto.strip():
            raise ValueError(f"Sin texto en {pdf}")
        paginas = texto.count("\f") + int(not texto.endswith("\f"))
        documentos[f] = [paginas, hashlib.sha256(pdf.read_bytes()).hexdigest()]
        raw = subprocess.check_output(["pdftotext", "-raw", str(pdf), "-"]).decode()
        segunda = [" "+" ".join(palabras(x))+" " for x in raw.removesuffix("\f").split("\f")]
        if len(segunda) != paginas:
            raise ValueError(f"Paginación inconsistente en {pdf}")
        for k, nums in localizar(texto, indice).items():
            patron = " "+" ".join(palabras(nodos[k]["en"]))+" "
            verificadas = [p for p in nums if patron in segunda[p-1]]
            if verificadas:
                destinos[k].append([f, verificadas])
    if not destinos:
        raise ValueError("Sin coincidencias. Se conserva el índice anterior.")
    return {"documentos":documentos, "temas":destinos}


if __name__ == "__main__":
    datos = generar(Path(sys.argv[1]))
    out = ROOT/"relaciones/paginas.json"
    out.write_text(json.dumps(datos, sort_keys=True, separators=(",",":"))+"\n", encoding="utf8")
    print(len(datos["documentos"]), "documentos", len(datos["temas"]), "temas")
