"""Currículo editorial y registro de dominio personal; nunca modifica los apuntes."""
from datetime import datetime, timedelta, timezone
import json
import os
import sqlite3

ESTADOS = ("No estudiado", "Explorado", "Comprendido", "Aplicado", "Consolidado", "Dominado")
EVIDENCIAS = ("apunte", "ejercicio", "demostracion", "experimento", "proyecto", "evaluacion", "autoevaluacion")
UNIDADES = {"subtema", "nivel", "concepto"}
INTERVALOS = (0, 1, 3, 7, 14, 30)


def curriculum(path, nodos, fuentes):
    """Índice de rutas revisable, sin añadir temas ni fabricar dependencias."""
    config = json.loads(path.read_text(encoding="utf8"))
    if config.get("version") != 1 or not isinstance(config.get("etapas"), list):
        raise ValueError("Versión de currículo inválida")
    areas = {k for k, n in nodos.items() if n["k"] == "area"}
    vistos, etapas = set(), set()
    for e in config["etapas"]:
        if (not isinstance(e["id"], str) or not e["id"] or e["id"] in etapas
                or not isinstance(e["titulo"], str) or not e["titulo"] or not e["esenciales"]):
            raise ValueError("Etapa inválida o repetida")
        etapas.add(e["id"])
        for k in e["esenciales"] + e["ampliaciones"]:
            if k not in areas or k in vistos:
                raise ValueError(f"Área inválida o duplicada en ruta global: {k}")
            vistos.add(k)
        if not e["fuentes"] or len(set(e["fuentes"])) != len(e["fuentes"]) or any(f not in fuentes for f in e["fuentes"]):
            raise ValueError(f"Fuentes inválidas de etapa: {e['id']}")
    if vistos != areas:
        raise ValueError("Áreas sin ubicación en la ruta global")
    recorridos = config.get("recorridos", [])
    if not isinstance(recorridos, list):
        raise ValueError("Recorridos temáticos inválidos")
    ids = set()
    for r in recorridos:
        if (not isinstance(r.get("id"), str) or not r["id"] or r["id"] in ids
                or not isinstance(r.get("titulo"), str) or not r["titulo"]
                or not isinstance(r.get("pasos"), list) or len(r["pasos"]) < 2
                or len(set(r["pasos"])) != len(r["pasos"])
                or any(p not in nodos or nodos[p]["k"] in {"raiz", "grupo"} for p in r["pasos"])
                or not r.get("fuentes") or len(set(r["fuentes"])) != len(r["fuentes"])
                or any(f not in fuentes for f in r["fuentes"])):
            raise ValueError("Recorrido temático inválido")
        ids.add(r["id"])
    return config


def _conexion(path):
    # Los nombres son internos, nunca elegidos por una petición.
    if path.is_symlink() or path.parent.is_symlink():
        raise OSError("Ruta de progreso no válida")
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    if path.exists() and path.stat().st_nlink != 1:
        raise OSError("Archivo de progreso compartido")
    db = sqlite3.connect(path, timeout=5)
    os.chmod(path, 0o600)
    db.row_factory = sqlite3.Row
    db.executescript("""
        CREATE TABLE IF NOT EXISTS dominio (
            tema TEXT PRIMARY KEY, estado INTEGER NOT NULL CHECK(estado BETWEEN 0 AND 5),
            tipo TEXT NOT NULL, evidencia TEXT NOT NULL, fecha TEXT NOT NULL, repaso TEXT
        );
        CREATE TABLE IF NOT EXISTS historial (
            id INTEGER PRIMARY KEY, tema TEXT NOT NULL, estado INTEGER NOT NULL,
            tipo TEXT NOT NULL, evidencia TEXT NOT NULL, fecha TEXT NOT NULL, repaso TEXT
        );
    """)
    return db


def consultar(path, permitidos, cambio=None):
    """Lee o registra una autoevaluación explícita. El valor 0 permite reiniciar."""
    if cambio is None and not path.exists():
        return {"dominio": {}, "historial": []}
    if cambio is not None:
        if not isinstance(cambio, dict) or set(cambio) != {"tema", "estado", "tipo", "evidencia"}:
            raise ValueError("Registro inválido")
        tema, estado = cambio["tema"], cambio["estado"]
        tipo, evidencia = cambio["tipo"], cambio["evidencia"]
        if (not isinstance(tema, str) or tema not in permitidos or type(estado) is not int
                or not 0 <= estado <= 5 or tipo not in EVIDENCIAS
                or not isinstance(evidencia, str) or len(evidencia.strip()) > 320
                or (estado >= 2 and not evidencia.strip())):
            raise ValueError("Tema, dominio o evidencia inválidos")
        evidencia = evidencia.strip()
    db = _conexion(path)
    try:
        with db:
            if cambio is not None:
                ahora = datetime.now(timezone.utc)
                fecha = ahora.isoformat(timespec="seconds")
                repaso = (ahora + timedelta(days=INTERVALOS[estado])).isoformat(timespec="seconds") if estado else None
                fila = (tema, estado, tipo, evidencia, fecha, repaso)
                db.execute("""INSERT INTO dominio VALUES (?,?,?,?,?,?)
                    ON CONFLICT(tema) DO UPDATE SET estado=excluded.estado, tipo=excluded.tipo,
                    evidencia=excluded.evidencia, fecha=excluded.fecha, repaso=excluded.repaso""", fila)
                db.execute("INSERT INTO historial(tema,estado,tipo,evidencia,fecha,repaso) VALUES (?,?,?,?,?,?)", fila)
            dominio = {r["tema"]: dict(r) for r in db.execute("SELECT * FROM dominio") if r["tema"] in permitidos}
            historial = [dict(r) for r in db.execute("SELECT * FROM historial ORDER BY id DESC LIMIT 100") if r["tema"] in permitidos]
        return {"dominio": dominio, "historial": historial}
    finally:
        db.close()
