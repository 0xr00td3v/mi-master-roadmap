import json
import tempfile
import unittest
from pathlib import Path

import atlas
from herramientas import investigar, recuento


class Biblioteca(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nodos, cls.orden = atlas.load()

    def test_recuento_actual(self):
        for p, texto in recuento.informes().items():
            self.assertEqual(p.read_text(encoding="utf8"), texto, p.name)

    def test_forma(self):
        sizes = {}
        for k in reversed(self.orden):
            v = self.nodos[k]
            sizes[k] = 1 + sum(sizes[i] for i in v["hijos"])
            self.assertLessEqual(len(v["hijos"]), 12, k)
            if v["k"] == "nivel":
                self.assertGreaterEqual(len(v["hijos"]), 3, k)
            if v["k"] == "subtema":
                self.assertGreaterEqual(sizes[k], 25, k)
                self.assertTrue(all(self.nodos[x]["k"]=="nivel" for x in v["hijos"]))

    def test_hojas_sin_lecciones(self):
        datos = atlas.data()
        self.assertTrue(datos["temas"]["probabilidad-condicional"]["lecturas"])
        for nodo in datos["temas"].values():
            self.assertNotIn("ficha", nodo)
            self.assertNotIn("prueba", nodo.get("m", {}))
        self.assertFalse(datos["notas"])

    def test_plantilla_vacia(self):
        secciones = atlas.PLANTILLA.split("## ")[1:]
        self.assertEqual([s.strip() for s in secciones],
                         ["Observar", "Cuestionar", "Investigar", "Experimentar", "Comprender"])

    def test_indice_privado(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            db = root/"db"
            archivo = root/"m.md"
            archivo.write_text("Dirección virtual y paginación",encoding="utf8")
            investigar.indexar(root, db)
            rm = investigar.ArchivoLocal(db)
            hallado = rm(["paginacion"])[0]
            self.assertIn("#page=1", hallado["url"])
            self.assertEqual(rm(["paginacion"], [hallado["url"]]), [])
            archivo.unlink()
            with self.assertRaises(ValueError):
                investigar.indexar(root, db)
            self.assertEqual(rm("paginacion")[0], hallado)
