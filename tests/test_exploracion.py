import csv
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
from xml.etree import ElementTree as ET

import atlas
import exportar


class Exploracion(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Requiere Node")
    def test_busqueda_con_catalogo_real(self):
        prueba = """
          import {crearBusqueda} from './web/busqueda.mjs'
          import {readFileSync} from 'node:fs'
          import assert from 'node:assert/strict'
          const buscar = crearBusqueda(JSON.parse(readFileSync(0, 'utf8')))
          for (const [q,id] of Object.entries({
            'NS DNS':'ns-a22', 'NS ICMPv6':'ns', 'id:constructor':'constructor',
            'id:null':'null', 'C++':'c-a51-2', 'RAM':'memoria-de-acceso-aleatorio',
            'self attention':'autoatencion', 'autoatencoin':'autoatencion',
            'autor:Vaswani':'215', 'doi:10.48550/arXiv.1706.03762':'215',
            'fuente:98':'98', 'LLM':'modelo-de-lenguaje-grande'
          })) assert.equal(buscar(q)[0]?.r.id,id,q)
          const filtrados = buscar('area:20 nivel:intermedio tipo:concepto')
          assert.ok(filtrados.length)
          assert.ok(filtrados.every(({r})=>r.area==='20' && r.nivel==='2' && r.tipo==='concepto'))
          assert.ok(!buscar('nivel:2').some(({r})=>['area','raiz','grupo'].includes(r.tipo)))
          assert.ok(buscar('universidad:stanford').length > 10)
          const pdf = buscar('pdf:215 atención')
          assert.ok(pdf.length)
          assert.ok(pdf.every(({r}) => r.pdf.every(([id])=>id==='215')))
          assert.ok(buscar('tcp -udp').every(({r})=>!r.texto.includes('udp')))
          assert.equal(buscar('id:no-existe').length,0)
        """
        subprocess.run(["node", "--input-type=module", "-e", prueba], cwd=atlas.ROOT, check=True,
                       input=json.dumps(atlas.data()), text=True)

    @patch("vault.Inventario.actualizar", side_effect=AssertionError("No leer notas"))
    def test_exportacion_privada_excluida(self, _):
        with tempfile.TemporaryDirectory() as tmp:
            carpeta = exportar.generar(atlas, "autoatencion", Path(tmp))
            datos = json.loads((carpeta/"atlas.json").read_text())
            self.assertEqual(datos["temas"][0]["padre"], "")
            self.assertNotIn("vault", datos)
            self.assertNotIn("notas", datos)
            self.assertIn("@215", datos["fuentes"])
            self.assertIn("Autoatención", (carpeta/"temario.md").read_text())
            for nombre in ("temas", "fuentes", "relaciones"):
                with (carpeta/(nombre+".csv")).open() as f:
                    self.assertEqual(len(list(csv.DictReader(f))), len(datos[nombre]))
            xml = ET.parse(carpeta/"atlas.graphml")
            ids = {n.get("id") for n in xml.findall(".//{*}node")}
            for edge in xml.findall(".//{*}edge"):
                self.assertIn(edge.get("source"), ids)
                self.assertIn(edge.get("target"), ids)

    def test_exportacion_completa(self):
        datos = exportar.seleccion(atlas)
        ids = {n["id"] for n in datos["temas"]} | set(datos["fuentes"])
        for a, _, b, _ in datos["relaciones"]:
            self.assertIn(a, ids)
            self.assertIn(b, ids)
        for filas in datos["paginas"].values():
            for fuente, _ in filas:
                self.assertIn("@"+fuente, ids)

    def test_corpus_privado(self):
        from herramientas import investigar
        with tempfile.TemporaryDirectory() as tmp:
            raiz = Path(tmp)
            db = raiz/"indice.sqlite"
            (raiz/"local.txt").write_text("memoria virtual · privado " * 200, encoding="utf8")
            investigar.indexar(raiz, db)
            self.assertEqual(atlas.buscar_corpus("memoria virtual", db),
                             [{"documento": "local.txt", "pagina": 1}])
            self.assertEqual(atlas.buscar_corpus("virtual memoria", db), [])
            for invalido in (None, "", "a"*257):
                with self.assertRaises(ValueError):
                    atlas.buscar_corpus(invalido, db)

    def test_rama_inexistente(self):
        with self.assertRaises(ValueError):
            exportar.seleccion(atlas, "no-existe")
