"""Regenera métricas sin escribir en las notas ni reemplazar documentos históricos."""
from collections import Counter
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import atlas


def miles(n):
    return f"{n:,}".replace(",", ".")


def informes():
    n, orden = atlas.load()
    fichas, bases, _ = atlas.didactica(n)
    refs = atlas.referencias(n)
    directos = set(fichas) | set(refs)
    fuentes = atlas.fuentes()
    clases = Counter(v["k"] for v in n.values())
    duplicados = Counter(v["t"] for v in n.values() if v["k"] == "concepto")
    c, lecturas = {}, {}
    for k in reversed(orden):
        c[k] = 1 + sum(c[i] for i in n[k]["hijos"])
        lecturas[k] = int(k in directos) + sum(lecturas[i] for i in n[k]["hijos"])
    total = len(n)
    medidas = {
        "Temas sin la raíz": total-1, "Nodos con la raíz": total,
        "Grupos": clases["grupo"], "Áreas": clases["area"], "Subtemas": clases["subtema"],
        "Entradas de nivel": clases["nivel"], "Conceptos": clases["concepto"],
        "Profundidad máxima": max(v["prof"] for v in n.values()),
        "Entradas de nivel con menos de tres hijos": sum(v["k"] == "nivel" and len(v["hijos"]) < 3 for v in n.values()),
        "Nodos con más de 12 hijos": sum(len(v["hijos"]) > 12 for v in n.values()),
        "Subtemas bajo 25 nodos": sum(v["k"] == "subtema" and c[k] < 25 for k,v in n.items()),
        "Subtemas con al menos 60 nodos": sum(v["k"] == "subtema" and c[k] >= 60 for k,v in n.items()),
        "Áreas fuera de 150–600 nodos": sum(v["k"] == "area" and not 150 <= c[k] <= 600 for k,v in n.items()),
        "Apariciones adicionales del mismo título de concepto": sum(x-1 for x in duplicados.values()),
        "Fuentes del catálogo": len(fuentes), "Fichas desarrolladas":len(fichas),
        "Temas con lectura específica editorial":len(directos),
        "Relaciones de prerrequisito explícitas":sum(map(len,bases.values()))
    }
    lines = ["# Tamaño y cobertura actuales", "", "Generado con `python3 herramientas/recuento.py`. Cada rama incluye su cabecera. Las lecturas directas excluyen buscadores, referencias generales de área y sugerencias automáticas.", "", "| Métrica | Cantidad |","| --- | ---: |"]
    lines += [f"| {label} | {miles(x)} |" for label,x in medidas.items()]
    lines += ["","| Área | Rama | Nodos | Con lectura directa |","| --- | --- | ---: | ---: |"]
    for k in orden:
        v=n[k]
        if v["k"] in ("grupo","area","subtema"):
            name = v["t"] if v["k"]=="subtema" else "**"+v["t"]+"**"
            lines.append(f'| {v["a"] or "Grupo"} | {name} | {c[k]} | {lecturas[k]} |')
    out = {ROOT/"docs/conteos.md":"\n".join(lines)+"\n"}
    for p in [ROOT/"README.md", ROOT/"temario/_itinerario.md"]:
        s=p.read_text(encoding="utf8")
        for label,num in [("temas",total-1),("fuentes",len(fuentes)),("áreas",clases["area"]),("grupos",clases["grupo"]),("subtemas",clases["subtema"]),("entradas de nivel",clases["nivel"]),("proyectos integradores",clases["area"])]:
            s=re.sub(r"(?<![\d.])[\d.]+ "+label+r"\b",miles(num)+" "+label,s)
        s=re.sub(r"una nota por tema \([\d.]+\)",f"una nota por tema ({miles(total)} incluyendo la raíz)",s)
        s=re.sub(r"una nota por tema \([\d.]+ incluyendo la raíz\)",f"una nota por tema ({miles(total)} incluyendo la raíz)",s)
        out[p]=s
    return out


if __name__=="__main__":
    for p,s in informes().items():
        if "--comprobar" in sys.argv:
            if p.read_text(encoding="utf8") != s:
                raise SystemExit(f"Desactualizado {p.name}. Ejecuta python3 herramientas/recuento.py")
        else:
            p.write_text(s, encoding="utf8")
