"""Prepara dependencias externas fijadas. Solo se ejecuta a petición."""
import hashlib
import json
from pathlib import Path
import subprocess
import urllib.request

BASE = Path(__file__).resolve().parents[1]
VENDOR = BASE / ".motores"
REV = "602b43ac2c3b17ca7afcd6a2649ead84bec6054f"


def preparar():
    VENDOR.mkdir(exist_ok=True)
    cir = VENDOR / "circuit"
    if not cir.exists():
        subprocess.run(["git", "init", "-q", str(cir)], check=True)
    if not (cir/"ts/main.ts").exists():
        subprocess.run(["git", "fetch", "--depth=1", "https://github.com/pfalstad/circuitjs1.git", REV], cwd=cir, check=True)
        subprocess.run(["git", "checkout", "--detach", REV], cwd=cir, check=True)
    if subprocess.check_output(["git","rev-parse","HEAD"], cwd=cir).decode().strip()!=REV:
        raise SystemExit("Revisión de CircuitJS inesperada")
    lock=json.loads((BASE/"node_modules/pyodide/pyodide-lock.json").read_text())
    for paquete in ("mpmath","sympy"):
        info=lock["packages"][paquete]
        destino=VENDOR/info["file_name"]
        if not destino.exists():
            url="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"+destino.name
            with urllib.request.urlopen(url, timeout=90) as respuesta:
                datos=respuesta.read()
        else:
            datos=destino.read_bytes()
        if hashlib.sha256(datos).hexdigest()!=info["sha256"]:
            raise SystemExit("Paquete no válido: "+paquete)
        destino.write_bytes(datos)


if __name__=="__main__":
    preparar()
