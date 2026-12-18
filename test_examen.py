import io
import json
import shutil
import subprocess
import tempfile
import unittest
from argparse import Namespace
from contextlib import redirect_stdout
from datetime import date, timedelta
from pathlib import Path
from unittest.mock import patch

import estudio
from sistema import campus, examen
from sistema.motor import roadmap


class Examen(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nodes, _ = roadmap.scan(estudio.ROOT)
        cls.bank = examen.bank(cls.nodes)
        cls.units = [unit for area in cls.nodes.values() if area["tipo"] == "area"
                     for unit in area["hijos"]]

    def test_cobertura(self):
        self.assertEqual(set(self.bank), {u["id"] for u in self.units})
        self.assertEqual(len(self.bank), len(self.units))
        for unit in self.units:
            question, key = self.bank[unit["id"]]
            text = unit["path"].read_text(encoding="utf8")
            self.assertIn(question, text)
            self.assertIn("> " + key, text)

    def test_banco_incompleto_o_repetido(self):
        with tempfile.TemporaryDirectory() as directory:
            data = Path(directory)/"parcial.tsv"
            for n in (1, 2):
                data.write_text("unidad\tpregunta\tcontraste\n" + "cs-os-memory\tQ\tA\n"*n)
                with self.assertRaisesRegex(SystemExit, "Faltan" if n == 1 else "Revisa"):
                    examen.bank(self.nodes, data)

    def test_repaso_y_busqueda(self):
        today = date(2026, 3, 1)
        state = {}
        key = "cs-os-memory"

        def find(query=""):
            return examen.candidates(self.nodes, self.bank, query, state, today)

        self.assertEqual(find("OS-Memory")[0], key)
        self.assertEqual(set(find("algebra lineal")), set(find("ÁLGEBRA LINEAL")))
        self.assertTrue(find("ÁLGEBRA LINEAL"))
        for score, delay in [(2, 3), (3, 7), (2, 14), (3, 30), (2, 30), (1, 1), (2, 3)]:
            examen.grade(state, key, score, today)
            self.assertNotIn(key, find())
            self.assertEqual(find(key)[0], key)
            today += timedelta(days=delay)
            self.assertEqual(state[key]["vence"], str(today))
            self.assertEqual(find()[0], key)

    def test_sesion_aislada(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root/"aula").mkdir()
            shutil.copytree(estudio.ROOT/"roadmap", root/"roadmap")
            path = root/"aula/privado/examen.json"
            args = Namespace(resumen=False, cantidad=1, tema="OS-Memory", papel=True)
            question, answer = self.bank["cs-os-memory"]
            with patch.object(examen, "ROOT", root), redirect_stdout(io.StringIO()) as out:
                examen.practice(args, estudio.save)
                self.assertIn(question, out.getvalue())
                self.assertNotIn(answer, out.getvalue())
                args.papel = False
                with patch("builtins.input", side_effect=["", "s"]):
                    examen.practice(args, estudio.save)
                self.assertFalse(path.exists())
                with patch("builtins.input", side_effect=["", "9", "2"]):
                    examen.practice(args, estudio.save)
                self.assertEqual(json.loads(path.read_text())["cs-os-memory"]["nota"], 2)
                args.resumen = True
                examen.practice(args, estudio.save)
                self.assertIn("1 autónomas", out.getvalue())

    def test_plan_con_curso(self):
        due = {"cs-os-memory": {"vence": "2026-04-02"}}
        days = [30, 45, 0, 60, 10, 0, 0]
        plan = list(campus.schedule(days, date(2026, 4, 1), {}, {"1":"Uno"}, {}, "Platzi", due))
        self.assertEqual([sum(m for m, _ in tasks) for _, tasks in plan], days)
        self.assertIn("Platzi", plan[0][1][0][1])
        self.assertIn("examen --tema cs-os-memory", plan[1][1][0][1])
        self.assertEqual([40, 20], [m for m, _ in plan[3][1]])

    @unittest.skipUnless(shutil.which("pdftotext"), "Requiere Poppler")
    def test_paginacion(self):
        for side, name in enumerate(("Preguntas", "Contrastes")):
            path = estudio.ROOT/"campus/papel"/(name+".pdf")
            pages = subprocess.check_output(["pdftotext", "-enc", "UTF-8", str(path), "-"],
                                            text=True).split("\f")
            for i, unit in enumerate(self.units):
                page = "".join(pages[1+i//6].split())
                self.assertIn("".join(self.bank[unit["id"]][side].split()), page, unit["id"])
