from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
import vault


class Documentos(TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)/"notas"
        self.root.mkdir()
        self.i = vault.Inventario(self.root, {"tcp", "udp"})
        self.p = self.root/"tcp.md"

    def test_asociaciones(self):
        self.p.write_text("antigua")
        (self.root/"otra.md").write_text("---\ntema: [tcp, udp, tcp]\n---\n# Nueva")
        (self.root/"libre.md").write_text("libre")
        self.i.actualizar()
        self.assertCountEqual([n["temas"] for n in self.i.notas.values()], [["tcp"], ["tcp", "udp"], []])
        otro = vault.Inventario(self.root, self.i.temas)
        otro.actualizar()
        self.assertEqual(otro.notas, self.i.notas)

    def test_asignacion_y_movimiento(self):
        original = b"\xef\xbb\xbf---\r\ntema:\r\n  - udp\r\nextra: 01 # conservar\r\n---\r\n# Uno"
        self.p.write_bytes(original)
        vault.identificar(self.root, self.p.name)
        self.assertEqual(self.p.read_bytes(), original)
        vault.identificar(self.root, self.p.name, True)
        self.assertEqual(next(self.root.glob(".*.bak")).read_bytes(), original)
        nuevo = self.p.read_bytes()
        self.assertEqual(nuevo.split(b"\r\n", 2)[2], original.split(b"\r\n", 1)[1])
        vault.identificar(self.root, self.p.name, True)
        self.assertEqual(self.p.read_bytes(), nuevo)
        self.i.actualizar()
        ident = next(iter(self.i.notas))
        d = self.root/"otra"
        d.mkdir()
        self.p.rename(d/"dos.md")
        (d/"dos.md").write_bytes(nuevo.replace(b"Uno", b"Dos"))
        self.i.actualizar()
        self.assertEqual(self.i.notas[ident]["titulo"], "Dos")
        self.assertEqual(self.i.notas[ident]["temas"], ["udp"])
        self.p.write_bytes(nuevo)
        self.i.actualizar()
        self.assertFalse(self.i.notas)
        self.assertEqual(len(self.i.errores), 2)

    def test_limites(self):
        fuera = self.root.parent/"privado.md"
        fuera.write_text("privado")
        self.p.symlink_to(fuera)
        (self.root/".oculta.md").write_text("privado")
        self.i.actualizar()
        self.assertFalse(self.i.notas)
        for nombre in ("tcp.md", "../privado.md", ".oculta.md"):
            with self.assertRaises(ValueError):
                vault.identificar(self.root, nombre, True)

    def test_error_aislado(self):
        self.p.write_text("---\ntema: [")
        (self.root/"normal.md").write_text("sin cabecera")
        self.i.actualizar()
        self.assertEqual(len(self.i.errores), 1)
        self.assertEqual(len(self.i.notas), 1)
        self.p.write_text("corregido")
        self.i.actualizar()
        self.assertFalse(self.i.errores)

    def test_recursos_y_revocacion(self):
        p = self.root/"figura.png"
        p.write_bytes(b"primero")
        (self.root/"prohibido.svg").write_text("<svg/>")
        self.i.actualizar()
        self.assertEqual(len(self.i.adjuntos), 1)
        ident = next(iter(self.i.adjuntos))
        self.assertEqual(self.i.recurso(ident), ("image/png", b"primero"))
        p.write_bytes(b"nuevo")
        with self.assertRaises(OSError):
            self.i.recurso(ident)
        self.i.actualizar()
        with self.assertRaises(KeyError):
            self.i.recurso(ident)
        p.rename(self.root.parent/"fuera.png")
        self.i.actualizar()
        self.assertFalse(self.i.adjuntos)

    def test_busqueda_e_indice_sin_cuerpo(self):
        self.p.write_text("# Título\n\nMARCADOR PRIVADO")
        self.i.actualizar()
        ident = next(iter(self.i.notas))
        self.assertEqual(self.i.buscar("marcador privado"), [ident])
        self.assertNotIn("MARCADOR", repr(vars(self.i)))
        self.p.rename(self.root.parent/"fuera.md")
        self.i.actualizar()
        self.assertEqual(self.i.buscar("marcador"), [])

    def test_original_sin_cabecera(self):
        self.p.write_bytes(b"texto exacto")
        vault.identificar(self.root, self.p.name, True)
        self.assertTrue(self.p.read_bytes().endswith(b"---\ntexto exacto"))
        self.i.actualizar()
        self.assertFalse(next(iter(self.i.notas)).startswith("ruta-"))
