import subprocess
import tempfile
import unittest
from datetime import date
from pathlib import Path
from shutil import copytree, ignore_patterns

import estudio


class Aula(unittest.TestCase):
    def test_intervalos(self):
        data = {}
        for day, expected, passed in [(1, 2, True), (2, 5, True), (5, 6, False), (6, 7, True)]:
            estudio.record(data, "1", "prueba", date(2026, 1, day), passed)
            self.assertEqual(data["1"]["repaso"], str(date(2026, 1, expected)))
        self.assertEqual(len(data["1"]["historial"]), 4)
        self.assertIn("Abre [[Uno]]", estudio.dashboard({"1": "Uno"}, data, date(2026, 1, 7)))

    def test_flujo(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ("aula", "biblioteca", "roadmap", "sistema", "conceptos"):
                copytree(estudio.ROOT / name, root / name, ignore=ignore_patterns("privado", "avance.json"))
            (root / "aula/avance.json").unlink(missing_ok=True)
            (root / "estudio.py").write_bytes(Path(estudio.__file__).read_bytes())

            def cli(*args, ok=True):
                result = subprocess.run(["python3", "-B", "estudio.py", *args], cwd=root,
                                        text=True, capture_output=True)
                self.assertEqual(result.returncode == 0, ok, result.stderr)
                return result.stdout

            (root/"aula/privado/panel-local").unlink(missing_ok=True)
            (root/"aula/Hoy.md").write_text("Panel compartido")
            self.assertIn("Abre [[F1", cli("hoy", "--privado"))
            for i in range(1, 8):
                following = f"F{i+1}" if i < 7 else "01"
                self.assertIn("Abre [[" + following, cli("listo", f"F{i}", "diagrama"))
            self.assertIn("Abre [[02", cli("listo", "1", "salida 6"))
            self.assertEqual((root/"aula/Hoy.md").read_text(), "Panel compartido")
            self.assertIn("Abre [[02", (root/"aula/privado/Mi día.md").read_text())
            cli("hoy", "--compartido")
            self.assertIn("Abre [[02", (root/"aula/Hoy.md").read_text())
            cli("reintentar", "2", "revisar índices")
            cli("listo", "9999", "inválido", ok=False)
            args = ("fuente", "Ábaco", "https://example.org/abaco", "Historia")
            cli(*args)
            cli(*args, ok=False)
            self.assertIn("Ábaco", cli("buscar", "abaco"))
            cli("validar")
            self.assertIn("Puntero —", cli("definir", "POINTER"))
            self.assertIn("Página —", cli("definir", "pagina"))
            note = root / "conceptos/prueba-local.md"
            content = ("---\nid: prueba-local\ntitulo: Prueba local\narea: logica-y-demostracion\n"
                       "requiere: []\nprueba: ¿Qué la distingue?\nestado_redaccion: borrador\n"
                       "autor_esqueleto: propio\n---\n# Prueba local\n\nUna definición propia.\n")
            note.write_text(content.replace("titulo: Prueba local\n", ""), encoding="utf8")
            cli("definir", "prueba local", ok=False)
            note.write_text(content, encoding="utf8")
            self.assertIn("definición propia", cli("definir", "prueba local"))
            self.assertEqual(note.read_text(encoding="utf8"), content)

    def test_primer_programa(self):
        note = next((estudio.AULA / "retos").glob("01 *.md")).read_text(encoding="utf8")
        code = note.split("```c\n")[1].split("```")[0]
        with tempfile.TemporaryDirectory() as folder:
            for limit, answer in [(4, 6), (1, 0), (0, 0)]:
                subprocess.run(["cc", "-std=c17", "-Wall", "-Wextra", "-x", "c", "-", "-o", "cuenta"],
                               cwd=folder, input=code.replace("< 4", f"< {limit}"), text=True, check=True)
                self.assertEqual(subprocess.check_output(["./cuenta"], cwd=folder, text=True), f"{answer}\n")
