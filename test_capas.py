"""Integración de las fichas, los recorridos, el calendario y el registro local."""
import contextlib
import io
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import estudio
from sistema import capas
from sistema.motor import roadmap


def cli(*args):
    with patch.object(sys, "argv", ["estudio.py", *args]), contextlib.redirect_stdout(io.StringIO()) as out:
        estudio.main()
    return out.getvalue()


class Atlas(unittest.TestCase):
    def test_actividades_y_explorador(self):
        ideas, _ = capas.graph()
        nodes, _ = roadmap.scan(estudio.ROOT)
        units = capas.activities(nodes, ideas)
        self.assertGreaterEqual(len(ideas), 100)
        self.assertGreaterEqual(len(units), 302)
        self.assertGreaterEqual(len({u["raiz"] for u in units.values()}), 55)
        self.assertGreaterEqual(len({u["metodo"] for u in units.values()}), 55)
        codes = [capas.norm(u["codigo"]+"."+block) for u in units.values() for block in u["temas"]]
        self.assertGreaterEqual(len(codes), 1872)
        self.assertEqual(len(codes), len(set(codes)))
        atlas = (capas.DATA/"Atlas por capas.md").read_text(encoding="utf8")
        for idea in ideas.values():
            if idea["pendiente"]:
                continue
            self.assertIn("\n## "+idea["nombre"]+"\n", atlas)
            self.assertIn(idea["contraste"], atlas)
        for key, unit in units.items():
            note = nodes[key]["path"].read_text(encoding="utf8")
            self.assertIn(unit["actividad"], note, key)
            self.assertIn(unit["raiz"], note, key)
            self.assertIn(unit["metodo"], note, key)
            self.assertIn(capas.ref(ideas[unit["idea"]]), note, key)
        page = (estudio.ROOT/"campus/Capas.html").read_text(encoding="utf8")
        raw = page.split("const [ideas,units]=", 1)[1]
        self.assertEqual(json.JSONDecoder().raw_decode(raw)[0], [ideas, units])

    def test_errores_del_grafo(self):
        def card(key, title, extra=""):
            return (f"---\nid: {key}\ntitulo: {title}\narea: x\n{extra}prueba: P\n"
                    f"estado_redaccion: borrador\nautor_esqueleto: propio\n---\n# {title}\n\nTexto.\n")
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            for b_extra, expected in [
                    ("aliases:\n  - A\n", "ambiguo"), ("requiere:\n  - c\n", "inválida"),
                    ("requiere:\n  - a\n", "Ciclo de base"), ("mecanismos:\n  - a\n", "Ciclo de debajo")]:
                with self.subTest(expected=expected):
                    (folder/"a.md").write_text(card("a", "A", "requiere:\n  - b\nmecanismos:\n  - b\n"))
                    (folder/"b.md").write_text(card("b", "B", b_extra))
                    with self.assertRaisesRegex(SystemExit, expected):
                        capas.graph(folder)

    def test_niveles_ayudas_y_defensa(self):
        plan = cli("requisitos", "DERIVADAS", "--niveles", "2")
        self.assertIn("→ Límite", plan)
        self.assertIn("  → Función", plan)
        self.assertIn("Ayuda opcional", plan)
        one = cli("profundidad", "derivada", "--niveles", "1")
        self.assertIn("→ Límite", one)
        self.assertNotIn("→ Función", one)
        self.assertIn("Gestión de memoria", cli("profundidad", "OS-Memory"))
        self.assertIn("Plan de consulta", cli("profundidad", "SQL"))
        with self.assertRaises(SystemExit):
            cli("profundidad", "SQL", "--niveles", "0")
        answer = capas.graph()[0]["limite"]["contraste"]
        self.assertNotIn(answer, cli("explicar", "limite"))
        self.assertIn(answer, cli("explicar", "límite", "--contraste"))
        self.assertIn("[[derivada|Derivada]]", cli("definir", "derivada"))
        result = cli("detectar", "La derivada, derivadas y el LIMITE")
        self.assertEqual(result.count("[[derivada|Derivada]]"), 1)
        self.assertIn("[[limite|Límite]]", result)
        self.assertIn("Sin términos conocidos", cli("detectar", "derivadamentex"))

    def test_busqueda_por_tema(self):
        result = cli("explicar", "MEL-01.t04")
        self.assertIn("Multiply Whole Numbers", result)
        self.assertIn("con fichas y con símbolos", result)
        self.assertIn("Números y operaciones", result)
        self.assertIn("Propositional Logic", cli("requisitos", "SWE 17.1.t01"))
        self.assertIn("Unidad ·", cli("profundidad", "own-mel-01.t04", "--niveles", "1"))
        self.assertIn("¿Qué cuenta el producto", cli("explicar", "multiplicacion"))
        self.assertIn("Continuidad ·", cli("explicar", "continuidad"))

    def test_proyecto_fuera_de_boveda(self):
        with tempfile.TemporaryDirectory() as tmp:
            dest = Path(tmp)/"caso"
            args = ["proyecto-desde-cero", "Derivada", "--destino", str(dest)]
            cli(*args)
            self.assertIn("Derivada", (dest/"README.md").read_text())
            (dest/"README.md").write_text("Trabajo propio")
            with self.assertRaises(SystemExit):
                cli(*args)
            self.assertEqual((dest/"README.md").read_text(), "Trabajo propio")
            with self.assertRaises(SystemExit):
                cli(*args[:-1], str(estudio.ROOT/"no-crear"))

    def test_laboratorios(self):
        def lab(file):
            return subprocess.check_output(
                [sys.executable, "-B", str(estudio.ROOT/"campus/laboratorios"/file)], text=True)
        result = lab("prestamos.py")
        self.assertEqual(result.count("Ejemplares [(1,), (2,)]"), 2)
        self.assertIn("bytes por página", result)
        replicas = lab("replicas.py")
        self.assertIn("v0 · libre", replicas)
        self.assertIn("v1 · prestado", replicas)
        self.assertIn("sin suficientes respuestas", replicas)

    @unittest.skipUnless(shutil.which("pdftotext"), "Requiere Poppler")
    def test_hojas_imprimibles(self):
        pdf = estudio.ROOT/"campus/papel/Capas.pdf"
        pages = subprocess.check_output(["pdftotext", str(pdf), "-"], text=True).split("\f")
        titles = ["Punto de retorno", "Anatomía", "Demostración matemática", "Modelo y observación",
                  "De la interfaz", "Argumento y fuentes", "Defensa y transferencia"]
        self.assertEqual(len([p for p in pages if p.strip()]), len(titles))
        for title, page in zip(titles, pages):
            self.assertIn(title, page)


class Sesion(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.aula = Path(tmp.name)/"aula"
        shutil.copytree(estudio.AULA, self.aula, ignore=shutil.ignore_patterns("privado", "avance.json"))
        for field, path in [("AULA", self.aula), ("STATE", self.aula/"avance.json")]:
            override = patch.object(estudio, field, path)
            override.start()
            self.addCleanup(override.stop)

    def test_historial_previo_y_validacion(self):
        legacy = {"1": {"etapa": 0, "repaso": "2099-01-01", "historial": [["2026-01-01", True, "caso"]]}}
        estudio.STATE.write_text(json.dumps(legacy))
        self.assertIn("Abre [[F1", cli("hoy", "--privado"))
        self.assertIn("Abre [[F2", cli("listo", "f1", "diagrama"))
        self.assertEqual(json.loads(estudio.STATE.read_text())["1"], legacy["1"])
        (self.aula/"bases/no válido.md").touch()
        with self.assertRaisesRegex(SystemExit, "identificador"):
            estudio.tasks()

    def test_regreso_y_privacidad(self):
        cli("bloqueo", "Mi hipótesis", "--punto", "folio 32", "--pregunta", "¿Cambiar el signo?")
        cli("gap", "Duda personal", "--prioridad", "alta")
        cli("bloqueo", "Pendiente", "--punto", "folio 45")
        self.assertEqual(cli("retomar"), cli("retomar"))
        self.assertIn("Mi hipótesis → Pendiente", cli("hoy", "--privado"))
        self.assertIn("folio 45", (self.aula/"privado/Mi día.md").read_text())
        self.assertNotIn("Mi hipótesis", cli("hoy", "--compartido"))
        self.assertNotIn("folio 45", (self.aula/"Hoy.md").read_text())
        with self.assertRaises(SystemExit):
            cli("retomar", "--cerrar", " ")
        resume = cli("retomar", "--cerrar", "Probé dos signos")
        self.assertIn("folio 32", resume)
        self.assertIn("Duda personal", resume)
        cli("retomar", "--cerrar", "Justificación completa")
        self.assertIn("folio 32", cli("deudas"))
        with self.assertRaises(SystemExit):
            cli("resolver", "2", "equivocado")
        cli("resolver", "1", "Mi prueba")
        self.assertIn("0 dudas abiertas", cli("deudas"))
        with self.assertRaises(SystemExit):
            cli("resolver", "1", "sobreescribir")
        self.assertIn("Mi prueba", cli("deudas", "--todas"))

    def test_prioridades_y_tiempo(self):
        cli("gap", "Curiosidad", "--prioridad", "baja")
        cli("gap", "Para después")
        cli("gap", "Urgente", "--prioridad", "alta")
        self.assertIn("3 · altas 1", cli("estadisticas"))
        plan = cli("semana", "0,25,10,15,0,0,0", "--curso", "Platzi")
        self.assertNotIn("Curiosidad", plan)
        self.assertLess(plan.index("Urgente"), plan.index("En papel · F1"))
        self.assertLess(plan.index("En papel · F1"), plan.index("Para después"))
        self.assertIn("En papel · F2", plan)
        self.assertIn("3 dudas abiertas", cli("deudas"))
        self.assertIn("Urgente", (self.aula/"privado/Semana.ics").read_text())

    def test_no_sobrescribir_registro_danado(self):
        folder = self.aula/"privado"
        folder.mkdir(exist_ok=True)
        path = folder/"pausas.json"
        path.write_text("{")
        with self.assertRaisesRegex(SystemExit, "copia privada"):
            cli("gap", "límite")
        self.assertEqual(path.read_text(), "{")
