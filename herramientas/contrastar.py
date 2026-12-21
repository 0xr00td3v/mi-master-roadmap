"""Contrasta cada destino con una segunda extracción del PDF, en orden de contenido."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from collections import defaultdict

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import atlas
from herramientas.paginas import palabras


def verificar(folder):
    docs = json.loads((ROOT/"relaciones/paginas.json").read_text(encoding="utf8"))["documentos"]
    n, _ = atlas.load()
    indice = defaultdict(list)
    for tema, docs_tema in atlas.coincidencias(n).items():
        for fuente, paginas in docs_tema:
            for p in paginas:
                indice[fuente, p].append(tema)
    fallos = defaultdict(list)
    for fuente, (total, huella) in docs.items():
        archivo = folder/f"{fuente}.pdf"
        if hashlib.sha256(archivo.read_bytes()).hexdigest() != huella:
            raise ValueError(f"Edición distinta del PDF {fuente}")
        texto = subprocess.check_output(["pdftotext", "-raw", str(archivo), "-"]).decode()
        paginas = texto.removesuffix("\f").split("\f")
        if len(paginas) != total:
            raise ValueError(f"Paginación distinta en {fuente}")
        for p, original in enumerate(paginas,1):
            tokens = " "+" ".join(palabras(original))+" "
            for k in indice[fuente,p]:
                if " "+" ".join(palabras(n[k]["en"]))+" " not in tokens:
                    fallos[k].append([fuente,p])
    return {"comprobadas":sum(map(len, indice.values())), "diferencias":fallos}


if __name__=="__main__":
    print(json.dumps(verificar(Path(sys.argv[1])),sort_keys=True))
