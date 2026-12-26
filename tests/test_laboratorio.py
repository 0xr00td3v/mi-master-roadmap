from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
from laboratorio import operar
from vault import Inventario


class Laboratorio(TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.inv = Inventario(root/"notas", {"tcp"}, root/"recursos")
        self.inv.raiz.mkdir()
        self.p = self.inv.raiz/"tcp.md"
        self.original = b"\xef\xbb\xbf---\r\ntema: tcp\r\n---\r\n# Texto\r\n`$codigo$` $x$\r\n"
        self.p.write_bytes(self.original)
        self.inv.actualizar()
        self.id = next(iter(self.inv.notas))

    def pedir(self, accion="guardar", **datos):
        return operar(self.inv, dict(accion=accion, id=self.id, version=self.inv.version, **datos))

    def test_editar(self):
        self.assertEqual(len(self.pedir("listar")["items"]), 1)
        self.pedir(pos=0, tipo="formula", valor="x^2")
        self.assertEqual(self.p.read_bytes(), self.original.replace(b"$x$",b"$x^2$"))
        self.assertEqual(next(self.p.parent.glob(".*bak")).read_bytes(), self.original)

    def test_conflicto(self):
        self.p.write_bytes(b"Desde Obsidian")
        with self.assertRaises(FileExistsError):
            self.pedir(pos=0, tipo="formula", valor="z")
        self.assertEqual(self.p.read_bytes(), b"Desde Obsidian")

    def test_reabrir(self):
        for tipo, valor in (("grafica",'{"a":2,"f":"cos"}'), ("python","print(1)"),
                            ("mermaid","graph TD; A-->B"), ("simbolo","x^2")):
            self.pedir(tipo=tipo,valor=valor)
            self.inv.actualizar()
            item = self.pedir("listar")["items"][-1]
            self.assertEqual((item["tipo"],item["valor"]), (tipo,valor))
        self.assertTrue(self.p.read_bytes().startswith(self.original))

    def test_escena(self):
        valor = '{"type":"excalidraw","elements":[]}'
        self.pedir(tipo="dibujo",valor=valor)
        original = self.p.read_bytes()
        self.inv.actualizar()
        clave, ruta = next(iter(self.pedir("listar")["escenas"].items()))
        self.assertIn(ruta.encode(),original)
        self.pedir(tipo="dibujo",escena=clave,valor=valor+" ")
        self.assertEqual(self.p.read_bytes(),original)
        self.assertEqual((self.inv.raiz.parent/ruta).read_text(),valor+" ")

    def test_limites(self):
        for datos in (dict(tipo="formula",pos=-1,valor="x"),dict(tipo="python",pos=0,valor="x"),
                      dict(tipo="python",valor="x\n```\ntexto"),dict(tipo="modelo",valor="{}"),
                      dict(tipo="dibujo",escena="../a",valor='{"type":"excalidraw","elements":[]}')):
            with self.assertRaises(ValueError):
                self.pedir(**datos)
        self.assertEqual(self.p.read_bytes(),self.original)
