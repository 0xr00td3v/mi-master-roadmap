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

    def test_auditoria_reproducible(self):
        from herramientas import auditar
        for p, texto in auditar.informes().items():
            self.assertEqual(p.read_text(encoding="utf8"), texto, p.name)
        with self.assertRaises(ValueError):
            auditar.rutas({"01":["02"], "02":["01"]})
        with self.assertRaises(ValueError):
            auditar.rutas({"01":["09"]})
        self.assertEqual(auditar.rutas({"1":[], "2":["1"], "3":["2"]})["3"], {"1","2"})

    def test_menciones_separadas_por_pagina(self):
        from herramientas import paginas
        indice = {("virtual","memory"):["memoria"]}
        texto = "virtual\fmemory\fvirtual memory virtual memory\fvirtual mem-\nory"
        self.assertEqual(paginas.localizar(texto, indice), {"memoria":[3,4]})

    def test_destinos_bibliograficos(self):
        datos = atlas.data()
        self.assertEqual(len({f["u"] for f in datos["fuentes"].values()}), len(datos["fuentes"]))
        directas = atlas.referencias(self.nodos)
        self.assertEqual({v["a"] for v in self.nodos.values() if v["k"]=="area"},
                         {self.nodos[k]["a"] for k in directas})
        self.assertIn("pdf", datos["temas"]["probabilidad-condicional"])
        self.assertIn("lecturas", datos["temas"]["probabilidad-condicional"])
