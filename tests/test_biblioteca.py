import json
import tempfile
import unittest
from unittest.mock import patch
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
        self.assertNotIn("## ", atlas.PLANTILLA)
        self.assertIn("tema: {id}", atlas.PLANTILLA)

    def test_recarga_notas_sin_recompilar(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(atlas, "NOTAS", Path(tmp)):
            def compilar(out):
                out.write_bytes(b'<script id="datos" type="application/json">{}</script>')
                return out

            with patch.object(atlas, "build", side_effect=compilar) as construir:
                web = atlas.PaginaLocal()
                self.assertNotIn(b"prueba-privada", web.render())
                f = Path(tmp)/"tcp.md"
                f.write_text("---\nestado: comprendido\n---\nprueba-privada </script> Á")
                html = web.render().decode()
                self.assertIn("prueba-privada", html)
                self.assertIn("comprendido", html)
                self.assertNotIn("prueba-privada </script>", html)
                f.write_text("estado: comprendido\nTexto cambiado")
                self.assertEqual(atlas.notes()["tcp"]["estado"], "anotado")
                self.assertIn(b"Texto cambiado", web.render())
                f.unlink()
                self.assertNotIn(b"Texto cambiado", web.render())
                construir.assert_called_once()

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

    def test_referencias_por_subtema(self):
        refs = atlas.referencias(self.nodos)
        for k, nodo in self.nodos.items():
            if nodo["k"] == "subtema":
                self.assertTrue(refs.get(k), k)

    def test_sentidos_sin_fusionar_rutas(self):
        grupos = atlas.sentidos(self.nodos)
        self.assertEqual(grupos["NS"][0], "sentidos distintos")
        self.assertEqual(len(grupos["SELECT"][1]), 3)
        for nombre, (categoria, ids) in grupos.items():
            self.assertEqual(len(ids), len(set(ids)))
            self.assertEqual({self.nodos[k]["t"] for k in ids}, {nombre})
        copia = self.nodos.copy()
        copia.pop(grupos["NS"][1][0])
        with self.assertRaises(ValueError):
            atlas.sentidos(copia)

    def test_doi_y_pdf(self):
        catalogo = atlas.fuentes()
        doi = [f["doi"] for f in catalogo.values() if f.get("doi")]
        self.assertTrue(doi)
        self.assertEqual(len(doi), len(set(doi)))
        self.assertEqual(catalogo["215"]["pdf"], "https://arxiv.org/pdf/1706.03762")
        self.assertEqual(catalogo["340"]["anio"], 2006)
        self.assertIn("215", dict(atlas.coincidencias(self.nodos)["autoatencion"]))

    def test_descarta_mencion_que_depende_de_columnas(self):
        from herramientas import paginas
        from unittest.mock import patch
        with tempfile.TemporaryDirectory() as tmp:
            carpeta = Path(tmp)
            (carpeta/"222.pdf").write_bytes(b"muestra")
            with patch.object(paginas.subprocess, "check_output",
                              side_effect=[b"virtual memory\fvirtual memory\f",
                                           b"virtual unrelated memory\fvirtual memory\f"]):
                datos = paginas.generar(carpeta)
                self.assertEqual(datos["temas"]["memoria-virtual"], [["222",[2]]])
