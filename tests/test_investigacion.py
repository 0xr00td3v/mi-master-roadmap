import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch
from urllib.error import HTTPError

import atlas
from herramientas import catalogos as c, expediente as e, investigar as inv


class Investigacion(unittest.TestCase):
    def test_seis_formatos(self):
        datos = {
            "crossref": {"message": {"items": [{"title": ["<i>Uno</i>"], "DOI": "10.1111/A",
                         "issued": {"date-parts": [[2021]]}, "type": "book-chapter"}]}},
            "openalex": {"results": [{"display_name": "Uno", "id": "https://openalex.org/W1",
                         "authorships": [], "keywords": [{"display_name": "Ejemplo"}]}]},
            "semantic": {"data": [{"title": "Uno", "url": "https://example.org/a", "authors": []}]},
            "dblp": {"result": {"hits": {"hit": [{"info": {"title": "Uno", "url": "https://dblp.org/u",
                     "authors": {"author": {"text": "Autor"}}}}]}}},
            "wikidata": {"search": [{"id": "Q1", "label": "Uno"}]},
        }
        muestras = {k: json.dumps(v) for k, v in datos.items()}
        muestras["arxiv"] = ('<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Uno</title>'
                             '<id>http://arxiv.org/abs/1706.03762</id></entry></feed>')
        self.assertEqual(set(c.APIS), set(muestras))
        for api, raw in muestras.items():
            with self.subTest(api=api):
                self.assertEqual([r["titulo"] for r in c.normalizar(api, raw)], ["Uno"])

    def test_error_parcial_sin_secretos(self):
        def pedir(api, q, n):
            if api == "openalex":
                raise HTTPError("https://example.org?key=privada", 429, "privada", {}, None)
            return [c.ficha("TCP", "https://example.org")]
        estados, filas = c.federar(["openalex", "crossref"], "TCP", 5, pedir)
        self.assertEqual(estados["openalex"]["error"], "HTTP 429")
        self.assertNotIn("privada", str(estados))
        self.assertEqual(filas[0]["origen"], "crossref")

    def test_doi_versiones_y_desacuerdos(self):
        registros = [c.ficha("Texto", "", doi=doi, anio=anio)
                     for doi, anio in [("https://doi.org/10.1234/A", 2017),
                                       ("10.1234/a", 2018), ("10.1234/b", 2019)]]
        a, b = e.agrupar(registros)
        self.assertEqual(a["discrepancias"]["anio"], ["2017", "2018"])
        self.assertEqual(a["mismo_titulo"], [b["id"]])
        self.assertEqual("".join(e.ris([a, b])).count("ER  -"), 2)

    def test_ris(self):
        with self.assertRaises(ValueError):
            c.ficha("Uno", "file:///privado")
        filas = [c.ficha("Título\nER  -\nTY  - BOOK", "https://example.org", "book-chapter"),
                 c.ficha("Entidad", "https://example.org/entidad", "entidad")]
        ris = "".join(e.ris(e.agrupar(filas)))
        self.assertTrue(ris.startswith("TY  - CHAP"))
        self.assertEqual(ris.count("\nER  -"), 1)
        self.assertNotIn("Entidad", ris)

    def test_terminos_sin_duplicar_versiones(self):
        obras = e.agrupar([c.ficha(t, f"https://example.org/{i}", coincide_titulo=True)
                          for i, t in enumerate(["alpha recurrent units", "alpha recurrent units",
                                                "alpha recurrent units revisited"])])
        self.assertFalse(e.candidatos(obras[:2], {}, "alpha"))
        self.assertEqual(e.candidatos(obras, {}, "alpha")[0]["termino"], "recurrent units")
        nodes = {"x": {"t": "Unidades", "en": "Recurrent units"}}
        self.assertEqual(e.candidatos(obras, nodes, "alpha"), [])

    def test_frase_y_privacidad(self):
        with tempfile.TemporaryDirectory() as tmp:
            raiz = Path(tmp)
            db = raiz/"indice"
            (raiz/"falso.txt").write_text("Self control with attention")
            (raiz/"real.txt").write_text("Self-attention · contenido privado")
            inv.indexar(raiz, db)
            filas = inv.ubicaciones(["self attention", "Self-attention"], db)
            self.assertEqual([f["titulo"] for f in filas], ["real.txt"])
            self.assertNotIn("contenido privado", str(filas))

    @patch("herramientas.catalogos.build_opener", side_effect=AssertionError("Acceso externo"))
    def test_expediente_sin_red(self, _):
        nodes, _ = atlas.load()
        informe = e.armar("autoatencion", nodes, [], 5, None, [])
        with tempfile.TemporaryDirectory() as tmp:
            carpeta = e.guardar(informe, Path(tmp))
            texto = (carpeta/"lecturas.txt").read_text()
            self.assertIn("https://arxiv.org/pdf/1706.03762#page=1", texto)
            self.assertIn("referencia directa", texto)
            self.assertIn("coincidencia PDF", texto)
            self.assertIn("DO  - 10.48550/arxiv.1706.03762", (carpeta/"zotero.ris").read_text())
            self.assertEqual(informe, json.loads((carpeta/"expediente.json").read_text()))

    @unittest.skipUnless(importlib.util.find_spec("knowledge_storm"), "STORM opcional")
    def test_costorm_solo_recupera(self):
        from knowledge_storm.lm import OllamaClient
        lm = OllamaClient(model="test", url="http://127.0.0.1", port=11434, max_tokens=240)
        respuesta = Mock(status_code=200, json=lambda: dict(response="- curriculum", eval_count=10,
                                                             prompt_eval_count=9))
        with tempfile.TemporaryDirectory() as tmp, patch("requests.post", return_value=respuesta) as post:
            raiz = Path(tmp)
            (raiz/"documento.txt").write_text("Curriculum · secreto")
            inv.indexar(raiz, raiz/"indice")
            resultado = inv.recuperar_costorm("education", "Which curriculum?", lm,
                                              inv.ArchivoLocal(raiz/"indice"))
            self.assertEqual(post.call_count, 1)
            self.assertTrue(resultado["corpus"])
            self.assertNotIn("secreto", str(resultado))
            otro = inv.recuperar_storm("education", "Which curriculum?", lm,
                                         inv.ArchivoLocal(raiz/"indice"))
            self.assertEqual(post.call_count, 2)
            self.assertTrue(otro["corpus"])
            self.assertNotIn("secreto", str(otro))
