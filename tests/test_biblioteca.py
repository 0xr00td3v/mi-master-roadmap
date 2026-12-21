import json
import math
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import atlas
from herramientas import investigar, recuento
from laboratorios import pilotos as lab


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

    def test_cobertura_y_referencias(self):
        fichas, bases, sigue = atlas.didactica(self.nodos)
        atlas.referencias(self.nodos)
        grupos = set()
        for k, f in fichas.items():
            self.assertIn("## ", f["original"])
            for b in bases[k]:
                self.assertIn(k, sigue[b])
            while self.nodos[k]["k"] != "grupo":
                k = self.nodos[k]["padre"]
            grupos.add(k)
        self.assertEqual(grupos, set(self.nodos[atlas.RAIZ["id"]]["hijos"]))

    def test_ciclo(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            for name in ("conocimiento", "relaciones"):
                (root/name).mkdir()
            texto = "# Pregunta\n\nReto\n\nTexto\n\n## Evidencia de dominio\n\nPrueba"
            (root/"conocimiento/tcp.md").write_text(texto)
            d = {"tcp":{"refs":[{"id":"1","seccion":"1"}],"bases":["tcp"]}}
            (root/"relaciones/lecturas.json").write_text(json.dumps(d))
            with patch.object(atlas, "TEMARIO", root/"temario"), patch.object(atlas,"fuentes",return_value={"1":{}}):
                with self.assertRaisesRegex(ValueError,"circular"):
                    atlas.didactica(self.nodos)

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

    def test_binario(self):
        for a in range(16):
            for b in range(16):
                self.assertEqual(lab.sumar(a,b), ((a+b)%16,(a+b)//16))

    def test_paginas(self):
        tabla = {3:(9,False)}
        self.assertEqual(lab.traducir(0x3A7C,tabla),0x9A7C)
        with self.assertRaises(PermissionError):
            lab.traducir(0x3A7C,tabla,True)
        with self.assertRaises(KeyError):
            lab.traducir(0x4000,tabla)
        self.assertEqual([lab.aciertos([3,4,3,5,4],c) for c in (2,3)],[1,2])

    def test_flujo(self):
        s = b"\x03ABC\x03DEF"
        for i in range(len(s)+1):
            self.assertEqual(list(lab.mensajes([s[:i],s[i:]])),[b"ABC",b"DEF"])
        with self.assertRaises(EOFError):
            list(lab.mensajes([s[:-1]]))

    def test_prefijo_causal(self):
        for fin, esperado in [(10,8),(14,11)]:
            a,b = lab.causal([[1],[1]], [[0],[math.log(3)]], [2,fin])
            self.assertEqual(a,2)
            self.assertAlmostEqual(b,esperado)
