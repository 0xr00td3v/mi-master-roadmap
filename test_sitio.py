import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from sistema import sitio


class PlantillaPublica(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.index = sitio.make_index()

    def test_cobertura(self):
        pages = self.index["pages"]
        self.assertGreaterEqual(len(self.index["ideas"]), 100)
        self.assertGreaterEqual(len(self.index["roots"]), 7)
        self.assertGreaterEqual(sum(p["kind"] == "ruta" for p in pages.values()), 34)
        self.assertGreaterEqual(sum(p["kind"] == "unidad" for p in pages.values()), 302)
        self.assertGreaterEqual(sum(len(p.get("topics", {})) for p in pages.values()), 1872)
        self.assertGreaterEqual(len(self.index["assets"]), 202)
        self.assertIn("web:grafica tangente", pages["idea-derivada"]["text"])
        self.assertIn("web:grafica limite", pages["idea-limite"]["text"])
        self.assertEqual(self.index["names"]["Def · Derivada"], "idea-derivada")
        self.assertEqual(pages["own-mel-01"]["topics"]["t04"], "Multiply Whole Numbers (Prealgebra §1.4)")
        for p in pages.values():
            for step in p.get("steps", []):
                self.assertIn(step.split("/")[0], pages)
            if p["kind"] == "unidad":
                self.assertIn(p["idea"], self.index["ideas"])
                self.assertIn("Taller de la unidad", p["text"])

    def test_secciones_personales(self):
        private = "solo-para-mi-029"
        example = """---
tipo: unidad
titulo: Ejemplo
estado: solo-para-mi-029
---
# Ejemplo
%% gen:inicio %%
Principios
%% gen:fin %%
%% taller:inicio %%
Trabajo del curso
%% taller:fin %%
## Mis preguntas
solo-para-mi-029
"""
        path = Path("roadmap/prueba.md")
        title, body, _ = sitio.public_note(path, example)
        self.assertNotIn(private, title + body)
        self.assertEqual(body, "Principios\n\nTrabajo del curso")
        with self.assertRaises(SystemExit):
            sitio.public_note(path, example.replace("%% taller:fin %%", ""))
        for bad in ("aula/Hoy.md", "aula/privado/", "aula/fuentes/Mis fuentes.md", "aula/avance.json",
                    "trabajo/diario/", ".obsidian/workspace.json", "aula/Bitácora de laboratorio.md"):
            self.assertNotIn(bad, [p["path"] for p in self.index["pages"].values()])

    def test_no_se_publica_un_archivo_nuevo_por_accidente(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root/"campus").mkdir()
            (root/"aula").mkdir()
            (root/"aula/privado").mkdir()
            (root/"campus/Guía.md").write_text("Guía")
            (root/"campus/Diario.md").write_text("No aprobado")
            (root/"aula/privado/Mi día.md").write_text("Mi día")
            (root/"campus/enlace.md").symlink_to(root/"campus/Diario.md")
            manifest = root/"lista.txt"
            manifest.write_text("campus/Guía.md\n")
            with patch.object(sitio, "ROOT", root), patch.object(sitio, "MANIFEST", manifest):
                self.assertEqual(list(sitio.public_paths()), [Path("campus/Guía.md")])
                for path in ("campus/enlace.md", "aula/privado/Mi día.md", "campus/../campus/Guía.md",
                             "trabajo/otro.md", "/etc/passwd", "campus/Guía.md\ncampus/Guía.md"):
                    manifest.write_text(path)
                    with self.subTest(path=path), self.assertRaises(SystemExit):
                        list(sitio.public_paths())

    def test_datos_reproducibles(self):
        serialized = json.dumps(self.index, ensure_ascii=False)
        self.assertNotIn(str(sitio.ROOT), serialized)
        self.assertEqual(self.index, sitio.make_index())
