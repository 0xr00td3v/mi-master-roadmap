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
                # Los índices científicos nuevos se amplían por contenido, no para alcanzar una cuota artificial.
                minimo = 3 if int(v["a"]) <= 79 and "-lt" not in k else 1
                self.assertGreaterEqual(len(v["hijos"]), minimo, k)
            if v["k"] == "subtema":
                if int(v["a"]) <= 79 and "-lt" not in k:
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
                self.assertNotIn("prueba-privada", html)
                indice = web.consultar("/api/indice")
                nota = indice["notas"][0]
                self.assertEqual(nota["estado"], "comprendido")
                self.assertNotIn("texto", nota)
                ruta = "/api/notas/" + nota["id"]
                self.assertIn("prueba-privada", web.consultar(ruta)["html"])
                f.write_text("estado: comprendido\nTexto cambiado")
                self.assertEqual(web.consultar("/api/indice")["notas"][0]["estado"], "anotado")
                self.assertIn("Texto cambiado", web.consultar(ruta)["html"])
                f.unlink()
                with self.assertRaises(KeyError):
                    web.consultar(ruta)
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


class Aislamiento(unittest.TestCase):
    def test_compilacion_sin_boveda(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(atlas, 'NOTAS', Path(tmp)):
            (Path(tmp)/'tcp.md').write_text('# TEST-TITULO-4882\n\nTEST-CUERPO-4882')
            with patch('vault.Inventario.actualizar', side_effect=AssertionError('Acceso a la bóveda')):
                pagina = atlas.build(out=Path(tmp)/'publico.html').read_text()
            for marca in ('TEST-TITULO-4882', 'TEST-CUERPO-4882', 'id="datos-locales"', str(atlas.ROOT)):
                self.assertTrue(marca not in pagina, marca)

    def test_articulo_solo_documento_pedido(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(atlas, 'NOTAS', Path(tmp)):
            p = Path(tmp)/'tcp.md'
            p.write_text('---\ntema: tcp\nextra: MARCA-CABECERA\n---\n# TCP\n\n[[otro]]\n\nMARCA-TCP')
            (Path(tmp)/'otro.md').write_text('MARCA-OTRO')
            web = atlas.PaginaLocal()
            indice = web.consultar('/api/indice')
            self.assertNotIn('MARCA-', json.dumps(indice))
            ruta = '/api/notas/' + next(n['id'] for n in indice['notas'] if n['temas'])
            art = web.consultar(ruta)['html']
            self.assertIn('MARCA-TCP', art)
            self.assertIn('#/-/nota?id=', art)
            self.assertNotIn('MARCA-OTRO', art)
            self.assertNotIn('MARCA-CABECERA', art)
            p.rename(Path(tmp)/'.retirada.md')
            with self.assertRaises(KeyError):
                web.consultar(ruta)
            self.assertEqual(web.consultar('/api/buscar', 'MARCA-TCP')['ids'], [])
