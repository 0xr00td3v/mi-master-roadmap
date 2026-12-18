import io
import re
import subprocess
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

import estudio
from sistema import arxiv
from sistema.motor import roadmap


class Articulos(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.aula = Path(temp.name)
        (self.aula/"fuentes").mkdir()

    def run_cli(self, *args):
        with patch.object(estudio, "AULA", self.aula), patch.object(sys, "argv", [
                "estudio.py", "arxiv", *args]), redirect_stdout(io.StringIO()) as out:
            estudio.main()
        return out.getvalue()

    def test_areas(self):
        nodes, _ = roadmap.scan(estudio.ROOT)
        self.assertEqual(set(arxiv.topics()), {k for k, n in nodes.items() if n["tipo"] == "area"})
        for category, phrase in arxiv.topics().values():
            self.assertRegex(category, "^"+arxiv.CATEGORY+"$")
            self.assertTrue(phrase.strip())

    def test_local(self):
        with patch.object(arxiv, "urlopen") as online:
            out = self.run_cli("buscar", "virtual memory", "--categoria", "cs.OS")
            self.assertIn("virtual+memory", out)
            self.assertIn("cs.OS/recent", out)
            self.assertIn("abs/hep-th/9901001v2", self.run_cli("ficha", "arXiv:hep-th/9901001v2"))
            for key in ("../../archivo", "https://example.org/abs/1706.03762v1", "1706.03762"):
                with self.assertRaises(SystemExit):
                    self.run_cli("ficha", key, "--guardar")
            online.assert_not_called()
        self.assertFalse((self.aula/"privado").exists())

    def test_ficha(self):
        self.run_cli("ficha", "https://arxiv.org/pdf/1706.03762v1.pdf", "--guardar")
        note = self.aula/"privado/arxiv/1706.03762v1.md"
        self.assertIn("/abs/1706.03762v1", note.read_text())
        note.write_text("Mi evidencia")
        self.run_cli("ficha", "1706.03762v1", "--guardar")
        self.assertEqual(note.read_text(), "Mi evidencia")
        self.assertFalse((self.aula/"Catálogo.md").exists())
        self.run_cli("ficha", "1706.03762v1", "--catalogo", "--titulo", "Atención")
        self.assertIn("Atención · arXiv", (self.aula/"Catálogo.md").read_text())

    def test_atom(self):
        feed = b"""<feed xmlns="http://www.w3.org/2005/Atom"><entry>
        <title>Atencion</title><published>2017-06-12T00:00:00Z</published>
        <id>http://arxiv.org/abs/1706.03762v1</id></entry></feed>"""
        with patch.object(arxiv, "urlopen", return_value=io.BytesIO(feed)) as online:
            args = ("buscar", "attention", "--categoria", "cs.CL", "--consultar")
            self.assertIn("2017-06-12 Atencion", self.run_cli(*args))
            self.assertIn("cat%3Acs.CL+AND+all%3A%22attention%22", online.call_args.args[0].full_url)
            with self.assertRaisesRegex(SystemExit, "tres segundos"):
                self.run_cli(*args)
            online.assert_called_once()

    def test_ejemplo(self):
        note = estudio.ROOT/"campus/investigacion/Del PDF a la ecuación.md"
        code = re.search(r"```python\n(.*?)```", note.read_text(), re.S)[1]
        out = subprocess.check_output([sys.executable, "-B", "-c", code], cwd=self.aula, text=True)
        self.assertIn("6.8265", out)
