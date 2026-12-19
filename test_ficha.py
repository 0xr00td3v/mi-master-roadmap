import unittest
from pathlib import Path

from sistema import ficha


class Ficha(unittest.TestCase):
    OBSIDIAN = ("---\nid: puntero\ntitulo: Puntero\naliases:\n  - punteros\n  - \"pointer\"\n"
                "area: fundamentos-de-programacion\nrequiere: [objeto, memoria]\nnucleo: false\n"
                "prueba: '¿Por qué p+3 sí y *(p+3) no?'\nestado_redaccion: revisado\n"
                "autor_esqueleto: propio\n---\n# Puntero\n\nTexto.\n")

    def test_formato_obsidian(self):
        fields, body = ficha.parse(self.OBSIDIAN)
        self.assertEqual(fields["aliases"], ["punteros", "pointer"])
        self.assertEqual(fields["requiere"], ["objeto", "memoria"])
        self.assertIs(fields["nucleo"], False)
        self.assertEqual(ficha.validate(fields, body, "puntero"), [])
        again = ficha.parse(ficha.dump(fields, body))
        self.assertEqual(again, (fields, body))

    def test_rechazos(self):
        for text, expected in [
                ("---\nid: a\nrelaciones:\n  contrasta_con: [b]\n---\n# A\n", "anidados"),
                ("---\nid: a\nid: b\n---\n# A\n", "duplicado"),
                ("id: a\n# A\n", "frontmatter")]:
            with self.subTest(expected=expected), self.assertRaisesRegex(ValueError, expected):
                ficha.parse(text)
        fields, body = ficha.parse(self.OBSIDIAN.replace("autor_esqueleto: propio", "autor_esqueleto: ia")
                                   .replace("estado_redaccion: revisado", "estado_redaccion: sin-revisar"))
        self.assertTrue(any("IA" in e for e in ficha.validate(fields, body, "puntero")))

    def test_todas_las_fichas(self):
        for path in sorted(Path("conceptos").glob("*.md")):
            fields, body = ficha.parse(path.read_text(encoding="utf8"), str(path))
            self.assertEqual(ficha.validate(fields, body, path.stem), [], path)
            self.assertNotIn("Def · ", body, path)


if __name__ == "__main__":
    unittest.main()
