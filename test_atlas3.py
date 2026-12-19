"""Pruebas de aceptación de la integración de Atlas 3 (01_CLAUDE §8)."""
import csv
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from sistema import atlas, catalogo, ficha, lector  # noqa: E402

SECTIONS = ("## Entender", "## Hacer", "## Profundizar", "## Evaluación", "## Fuentes")


def cards():
    out = {}
    for p in sorted((ROOT/"conceptos").glob("*.md")):
        out[p.stem] = ficha.parse(p.read_text(encoding="utf8"), p.name)
    return out


class Inventario(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cards = cards()
        cls.inv = catalogo.concepts()

    def test_validador_del_paquete(self):
        out = subprocess.run([sys.executable, str(ROOT/"atlas3/verificar.py"), str(ROOT/"atlas3/ATLAS.json")],
                             capture_output=True, text=True, check=True).stdout
        self.assertIn("Correcto", out)

    def test_cada_concepto_del_inventario_tiene_ficha(self):
        self.assertGreaterEqual(len(self.inv), 1175)
        self.assertEqual(set(self.inv) - set(self.cards), set())
        for k, c in self.inv.items():
            self.assertEqual(self.cards[k][0].get("modulo"), c["modulo"], k)

    def test_rutas_originales_siguen_funcionando(self):
        rows = list(csv.DictReader((ROOT/"docs/atlas-3/08_ORIGINALES.csv").read_text(encoding="utf-8-sig").splitlines()))
        self.assertEqual(len(rows), 93)
        for r in rows:
            key = r["ruta"].removeprefix("#/")
            self.assertIn(key, self.cards, r["ruta"])
            self.assertNotEqual(self.cards[key][0].get("desarrollo"), "pendiente", key)
        self.assertEqual(self.cards["logica"][0]["titulo"], "Proposición")
        self.assertEqual(self.cards["algebra"][0]["titulo"], "Ecuación")
        self.assertEqual(self.cards["numero"][0]["titulo"], "Número natural")

    def test_grafo_sin_ciclos_ni_bases_huerfanas(self):
        edges = {k: f.get("requiere", []) for k, (f, _) in self.cards.items()}
        self.assertEqual({b for v in edges.values() for b in v} - set(edges), set())
        catalogo.check_graph(edges)

    def test_de_atencion_a_operaciones_elementales(self):
        edges = {k: f.get("requiere", []) for k, (f, _) in self.cards.items()}
        seen, stack = set(), ["atencion"]
        while stack:
            k = stack.pop()
            for b in edges[k]:
                if b not in seen:
                    seen.add(b)
                    stack.append(b)
        for base in ("softmax", "promedio-ponderado", "producto-escalar", "vector", "exponencial", "producto", "suma"):
            self.assertIn(base, seen)
        self.assertNotIn("atencion", seen)

    def test_roadmap_por_niveles_y_modulos(self):
        road = lector.read_roadmap()
        self.assertEqual([n["nivel"][:7] for n in road["niveles"]], ["Nivel 1", "Nivel 2", "Nivel 3", "Nivel 4"])
        modules = [r["modulo"] for n in road["niveles"] for r in n["ramas"]]
        self.assertEqual(modules, catalogo.load()["secuencia"])
        metas = [k for n in road["niveles"] for r in n["ramas"] for k in r["metas"]]
        self.assertEqual(len(metas), len(set(metas)))
        self.assertTrue(set(road["activas"]) <= {r["rama"] for n in road["niveles"] for r in n["ramas"]})

    def test_diagnostico_y_metas(self):
        data = lector.catalog_data()
        for d in data["diagnostico"]:
            self.assertIn(d["recuperar"], self.cards)
            self.assertTrue(set(d["saltar"]) <= set(data["modulos"]))
            self.assertEqual(len(d["preguntas"]), 2, d["id"])  # un acierto no basta para saltar
            for q in d["preguntas"]:
                self.assertEqual(sum(o["correcta"] for o in q["opciones"]), 1)
                self.assertTrue(all(o["correcta"] or o.get("ayuda") for o in q["opciones"]))
        for m in data["metas"]:
            if "objetivo" in m:
                self.assertIn(m["objetivo"], self.cards)
            for mode in m.get("modos", []):
                self.assertTrue(all(k in self.cards for k in mode.get("pasos", [])))
                if "ir" in mode:
                    self.assertIn(mode["ir"].split("#")[0], self.cards)

    def test_lecciones_completas_y_citadas(self):
        lessons = [k for k, (f, _) in self.cards.items() if f.get("desarrollo") == "leccion"]
        self.assertGreaterEqual(len(lessons), 15)
        for k in lessons:
            body = self.cards[k][1]
            for s in SECTIONS:
                self.assertIn("\n" + s, body, f"{k} sin {s}")
            sources = body.split("\n## Fuentes")[1].split("\n## Mis notas")[0]
            listed = {int(n) for n in re.findall(r"^(\d+)\. \[", sources, re.M)}
            prose = re.sub(r"`[^`\n]*`", "", re.sub(r"```.*?```", "", body.split("\n## Fuentes")[0], flags=re.S))
            cited = {int(n) for n in re.findall(r"\[(\d+)\]", prose)}
            self.assertTrue(cited, k)
            self.assertTrue(cited <= listed, f"{k}: cita {cited - listed} sin fuente")
            self.assertIn("[!success]-", body, f"{k} sin solución separada")
            self.assertIn("Error frecuente", body, k)
            # Lectura en frío: el resumen técnico va después de la explicación, no antes.
            self.assertGreater(body.index("[!abstract]"), body.index("## Entender"), k)

    def test_bloques_de_python_compilan(self):
        import ast
        for k, (f, body) in self.cards.items():
            if f.get("desarrollo") != "leccion":
                continue
            for meta, code in re.findall(r"```python (ejercicio|ejecutable)\n(.*?)```", body, re.S):
                for part in code.split("# --- pruebas"):
                    ast.parse(part, filename=k)  # un error de sintaxis aquí sería del material, no del estudiante
                if meta == "ejercicio":
                    self.assertIn("# --- pruebas", code, k)
                    self.assertIn("assert", code.split("# --- pruebas")[1], k)

    def test_siete_mas_uno_en_c(self):
        if not shutil.which("cc"):
            self.skipTest("sin compilador de C")
        body = self.cards["acarreo"][1]
        code = re.search(r"```c\n(.*?)```", body, re.S).group(1).replace("\n> ", "\n").replace("\n>", "\n")
        with tempfile.TemporaryDirectory() as tmp:
            exe = Path(tmp)/"a"
            subprocess.run(["cc", "-std=c17", "-Wall", "-Wextra", "-Werror", "-x", "c", "-", "-o", str(exe)],
                           input=code, text=True, check=True)
            self.assertEqual(subprocess.check_output([str(exe)], text=True), "8\n0\n")

    def test_codigo_de_atencion(self):
        body = self.cards["atencion"][1]
        code = re.search(r"```python\n(.*?)```", body, re.S).group(1)
        out = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True, check=True).stdout
        self.assertEqual(out.strip(), "32.03")


class Migracion(unittest.TestCase):
    def test_doble_importacion_conserva_datos_y_progreso(self):
        def digest():
            h = hashlib.sha256()
            for p in sorted((ROOT/"conceptos").glob("*.md")):
                h.update(p.name.encode() + p.read_bytes())
            h.update((ROOT/"Roadmap.md").read_bytes())
            return h.hexdigest()
        rows = list(csv.DictReader((ROOT/"docs/atlas-3/08_ORIGINALES.csv").read_text(encoding="utf-8-sig").splitlines()))
        keys = [r["ruta"].removeprefix("#/") for r in rows]
        events = [atlas.event(k, f"ensayo {i}", i % 3 != 0, "2026-01-01") for i, k in enumerate(keys)]
        before_states = atlas.states(events)
        first = digest()
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
        for _ in range(2):
            subprocess.run([sys.executable, str(ROOT/"sistema/migraciones/m003_atlas3.py")], check=True,
                           capture_output=True, env=env)
        self.assertEqual(digest(), first, "la migración no es idempotente")
        self.assertEqual(atlas.states(events), before_states)
        self.assertEqual(len({k for k in before_states}), len(set(keys)))


if __name__ == "__main__":
    unittest.main()
