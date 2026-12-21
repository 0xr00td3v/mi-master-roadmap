import json
import shutil
import subprocess
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

import atlas
import semantica


class Red(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nodes, _ = atlas.load()
        cls.red = atlas.red_semantica(cls.nodes)
        cls.edges = cls.red["aristas"]

    def test_progresiones(self):
        for k, n in self.nodes.items():
            if n["k"] == "subtema":
                niveles = [v for v in n["hijos"] if self.nodes[v]["k"] == "nivel"]
                ruta = semantica.ruta(self.edges, niveles[-1:], True)
                self.assertEqual([v for v in ruta if v in niveles], niveles)
                self.assertEqual(len(ruta), len(set(ruta)))
        self.assertEqual(semantica.ruta(self.edges, ["comparar-estimadores-bayesianos"]),
                         ["comparar-estimadores-bayesianos"])
        ruta = semantica.ruta(self.edges, ["contrastar-tasas-de-convergencia"], True)
        self.assertLess(ruta.index("gradiente"), ruta.index("descenso-de-gradiente"))

    def test_ciclo_con_sugerencia(self):
        aristas = [("a", "requiere", "b", ""), ("b", "recomienda", "a", "")]
        self.assertEqual(semantica.ruta(aristas, ["a"]), ["b", "a"])
        with self.assertRaisesRegex(ValueError, "a → b → a"):
            semantica.ruta(aristas, ["a"], True)

    def test_invalidas(self):
        temas = {"x": {"k": "concepto"}, "y": {"k": "concepto"}}
        with TemporaryDirectory() as tmp:
            f = Path(tmp)/"grafo.json"
            for r, b in [("requiere", "x"), ("define", "@999"), ("inventa", "y"),
                         ("autor", "z"), ("define", "y"), ("requiere", "y")]:
                f.write_text(json.dumps([["x", r, b, None]] * (2 if r == "requiere" else 1)))
                with self.assertRaises(ValueError):
                    semantica.construir(temas, {}, {}, {}, f)

    def test_cobertura(self):
        areas = {k for k, n in self.nodes.items() if n["k"] == "area"}
        self.assertEqual(areas, {a for a, r, b, _ in self.edges if r == "aplica" and a in areas})
        ids = {fila[1] for fila in semantica.cobertura(self.nodes, self.red)}
        self.assertEqual(ids, {k for k, v in self.nodes.items() if v["k"] == "concepto"})

    def test_sentidos(self):
        pares = {frozenset([a, b]) for a, r, b, _ in self.edges if r in ("comparte", "contexto")}
        for tipo, ids in atlas.sentidos(self.nodes).values():
            self.assertEqual(frozenset(ids[:2]) in pares, tipo != "sentidos distintos")

    @unittest.skipUnless(shutil.which("node"), "Se necesita Node para comparar motores")
    def test_web_y_terminal(self):
        metas = list(dict.fromkeys(a for a, r, _, _ in self.edges if r in semantica.ORDEN))
        temas = {k: {campo: t.get(campo) for campo in ("a", "k", "n")} | {"p": t["padre"]}
                 for k, t in self.nodes.items()}
        prueba = """
          import {indexar, explorar, ordenar} from './web/red.mjs'
          import {readFileSync} from 'node:fs'
          import assert from 'node:assert/strict'
          const [T, aristas, metas] = JSON.parse(readFileSync(0, 'utf8'))
          const red = indexar(T, aristas)
          const ver = (tema, vista, profundidad, area) => explorar(red, {tema,vista,profundidad,area})
          assert.ok(ver('vector','usos',2).some(e => e.b === 'autoatencion'))
          assert.ok(!ver('vector','usos',1).some(e => e.b === 'autoatencion'))
          assert.ok(ver('transformer','bases',5,'06').some(e => e.b === 'vector'))
          assert.ok(ver('alan-turing','historia',1).some(e => e.inversa && e.r === 'autor'))
          assert.ok(ver('http','local',1).some(e => e.b === '@251'))
          assert.ok(ver('autoatencion','cruces',1).every(e => T[e.a].a !== T[e.b].a))
          console.log(JSON.stringify(metas.map(k => [false,true].map(s => ordenar(red,k,s)))))
        """
        salida = subprocess.check_output(["node", "--input-type=module", "-e", prueba],
                                         input=json.dumps([temas, self.edges, metas]), text=True,
                                         cwd=atlas.ROOT)
        for k, rutas in zip(metas, json.loads(salida), strict=True):
            for sugeridas, ruta in enumerate(rutas):
                self.assertEqual(semantica.ruta(self.edges, [k], sugeridas), ruta, k)
