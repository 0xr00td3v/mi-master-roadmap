"""Pruebas de atlas.py: cargador, árbol, datos de la web, Markdown y vista de Obsidian."""
import contextlib
import importlib.util
import io
import json
import re
import tempfile
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("atlas", RAIZ/"atlas.py")
atlas = importlib.util.module_from_spec(spec)
spec.loader.exec_module(atlas)


@contextlib.contextmanager
def temario_temporal(archivos):
    """Un temario mínimo en una carpeta temporal: {ruta relativa: texto}."""
    original = atlas.TEMARIO
    with tempfile.TemporaryDirectory() as d:
        for ruta, texto in archivos.items():
            f = Path(d)/ruta
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(texto, encoding="utf8")
        atlas.TEMARIO = Path(d)
        try:
            yield Path(d)
        finally:
            atlas.TEMARIO = original


AREA = """---
area: 01
prueba: Una prueba.
---
# Área de prueba | Test area

- Subtema | Subtopic
  - 1 · Básico uno | Basic one
    - Concepto | Concept
      - Hoja | Leaf
  - 2 · Intermedio | Intermediate
"""


class Formato(unittest.TestCase):
    def test_slug(self):
        self.assertEqual(atlas.slug("Unidad aritmético-lógica"), "unidad-aritmetico-logica")
        self.assertEqual(atlas.slug("  ¿Qué es C++?  "), "que-es-c")

    def test_parse_line(self):
        self.assertEqual(atlas.parse_line("Puerta NAND | NAND gate {puerta-nand}"), ("Puerta NAND", "NAND gate", "puerta-nand"))
        self.assertEqual(atlas.parse_line("Sin inglés"), ("Sin inglés", "Sin inglés", None))

    def test_markdown(self):
        html = atlas.markdown("## Título\n\n| a | b |\n|---|---|\n| [x](https://x.org) | **y** |\n\n- uno\n- dos")
        self.assertIn("<h3>Título</h3>", html)
        self.assertIn('<a href="https://x.org"', html)
        self.assertIn("<strong>y</strong>", html)
        self.assertIn("<li>dos</li>", html)
        self.assertNotIn("<script", atlas.markdown("<script>alert(1)</script>"))


class Cargador(unittest.TestCase):
    def test_temario_minimo(self):
        with temario_temporal({"01-grupo/_grupo.md": "# Grupo | Group\n", "01-grupo/01-area.md": AREA}):
            nodes, order = atlas.load()
        kinds = {n["k"] for n in nodes.values()}
        self.assertEqual(kinds, {"raiz", "grupo", "area", "subtema", "nivel", "concepto"})
        nivel = next(n for n in nodes.values() if n["k"] == "nivel" and n["n"] == 1)
        self.assertEqual(nivel["t"], "Básico uno")
        self.assertEqual(nodes["hoja"]["prof"], 7 - 1)
        self.assertEqual(order[0], atlas.RAIZ["id"])

    def test_errores(self):
        casos = {
            "sangría impar": AREA + "   - Mal\n",
            "salta un nivel": AREA + "- Otro\n      - Demasiado\n",
            "nivel fuera de sitio": AREA + "- Otro\n  - Algo\n    - 3 · Nivel hundido\n",
            "repetido": AREA + "- Subtema\n",
            "campo desconocido": AREA.replace("prueba:", "inventado: x\nprueba:"),
            "material inexistente": AREA.replace("prueba:", "materiales: 999\nprueba:"),
            "base inexistente": AREA.replace("prueba:", "base: 42\nprueba:"),
        }
        for nombre, texto in casos.items():
            with self.subTest(nombre), temario_temporal({"01-g/_grupo.md": "# G\n", "01-g/01-a.md": texto}):
                with self.assertRaises(SystemExit):
                    atlas.load()

    def test_ids_unicos_con_titulos_repetidos(self):
        texto = AREA + "- Otro subtema\n  - 1 · Algo\n    - Concepto\n"
        with temario_temporal({"01-g/_grupo.md": "# G\n", "01-g/01-a.md": texto}):
            nodes, _ = atlas.load()
        conceptos = [k for k, n in nodes.items() if n["t"] == "Concepto"]
        self.assertEqual(len(conceptos), 2)
        self.assertEqual(len(set(conceptos)), 2)


class TemarioReal(unittest.TestCase):
    """Reglas de calidad sobre el temario del repositorio."""

    @classmethod
    def setUpClass(cls):
        cls.nodes, cls.order = atlas.load()
        cls.fuentes = atlas.fuentes()

    def test_todos_los_niveles_tienen_contenido(self):
        vacios = [n["t"] for n in self.nodes.values() if n["k"] == "nivel" and not n["hijos"]]
        self.assertEqual(vacios, [])

    def test_cada_subtema_tiene_sus_cinco_niveles(self):
        for k, n in self.nodes.items():
            if n["k"] == "subtema":
                niveles = sorted(self.nodes[c]["n"] for c in n["hijos"] if self.nodes[c]["k"] == "nivel")
                self.assertEqual(niveles, [1, 2, 3, 4, 5], n["t"])

    def test_cada_area_tiene_prueba_y_materiales(self):
        for n in self.nodes.values():
            if n["k"] == "area":
                self.assertTrue(n["meta"].get("prueba"), n["t"])
                self.assertTrue(n["meta"].get("materiales"), n["t"])

    def test_fuentes_con_url(self):
        for num, f in self.fuentes.items():
            self.assertRegex(f["u"], r"^https?://", num)

    def test_sin_listados_de_api(self):
        rangos = [n["t"] for n in self.nodes.values() if re.search(r" · .* – ", n["t"])]
        self.assertEqual(rangos, [])

    def test_sin_repetidos_bajo_el_mismo_padre(self):
        for n in self.nodes.values():
            titulos = [atlas.slug(self.nodes[c]["t"]) for c in n["hijos"]]
            self.assertEqual(len(titulos), len(set(titulos)), n["t"])

    def test_arbol_imprime(self):
        class A:
            tema, nivel, hasta = "19", 1, None
        salida = io.StringIO()
        with contextlib.redirect_stdout(salida):
            atlas.tree(A)
        self.assertIn("├── ", salida.getvalue())
        self.assertIn("Arquitectura", salida.getvalue())

    def test_datos_de_la_web(self):
        d = atlas.data()
        json.dumps(d)
        self.assertEqual(len(d["temas"]), len(self.nodes))
        self.assertIn("itinerario", d["paginas"])
        for k, t in d["temas"].items():
            for h in t["h"]:
                self.assertEqual(d["temas"][h]["p"], k)


class Obsidian(unittest.TestCase):
    def test_vista_enlazada(self):
        original = (atlas.EXPLORAR, atlas.ROOT)
        with tempfile.TemporaryDirectory() as d:
            atlas.EXPLORAR, atlas.ROOT = Path(d)/"explorar", Path(d)
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    atlas.obsidian()
                    atlas.obsidian()  # rehacerla no falla
                notas = list(atlas.EXPLORAR.rglob("*.md"))
                nodes, _ = atlas.load()
                self.assertEqual(len(notas), len(nodes))
                nombres = {p.stem for p in notas}
                rotos = set()
                for p in notas:
                    cuerpo = p.read_text(encoding="utf8").split("\n---\n", 1)[-1]  # sin la cabecera YAML
                    for destino in re.findall(r"(?<!\\)\[\[([^\]|]+)", cuerpo):
                        if not destino.startswith("notas/") and destino not in nombres:
                            rotos.add(destino)
                self.assertEqual(rotos, set())
            finally:
                atlas.EXPLORAR, atlas.ROOT = original

    def test_no_borra_una_carpeta_ajena(self):
        original = atlas.EXPLORAR
        with tempfile.TemporaryDirectory() as d:
            atlas.EXPLORAR = Path(d)
            (Path(d)/"mio.md").write_text("no tocar")
            try:
                with self.assertRaises(SystemExit):
                    atlas.obsidian()
                self.assertTrue((Path(d)/"mio.md").exists())
            finally:
                atlas.EXPLORAR = original


class FuentesPorTema(unittest.TestCase):
    def test_se_muestran_en_la_web_y_en_obsidian(self):
        original = (atlas.FUENTES_TEMAS, atlas.EXPLORAR, atlas.ROOT)
        nodes, order = atlas.load()
        k = next(x for x in order if nodes[x]["k"] == "concepto")
        muestra = {k: {"w": {"en": "Arithmetic logic unit", "es": "Unidad aritmético lógica"}, "q": "Q1",
                       "p": [["Un artículo [con corchetes]", 2020, "https://example.org/a", 1]]}}
        with tempfile.TemporaryDirectory() as d:
            atlas.FUENTES_TEMAS = Path(d)/"fuentes.json"
            atlas.FUENTES_TEMAS.write_text(json.dumps(muestra), encoding="utf8")
            atlas.EXPLORAR, atlas.ROOT = Path(d)/"explorar", Path(d)
            try:
                datos = atlas.data()
                temas = datos["temas"]
                self.assertEqual(temas[k]["f"], muestra[k])
                with contextlib.redirect_stdout(io.StringIO()):
                    atlas.obsidian()
                texto = "\n".join(p.read_text(encoding="utf8") for p in atlas.EXPLORAR.rglob("*.md")
                                  if "Fuentes de este tema" in p.read_text(encoding="utf8"))
                self.assertIn("https://en.wikipedia.org/wiki/Arithmetic_logic_unit", texto)
                self.assertIn("https://www.wikidata.org/wiki/Q1", texto)
                self.assertIn("\\[con corchetes\\]", texto)
            finally:
                atlas.FUENTES_TEMAS, atlas.EXPLORAR, atlas.ROOT = original

    def test_sin_archivo_no_falla(self):
        original = atlas.FUENTES_TEMAS
        atlas.FUENTES_TEMAS = Path("/no/existe.json")
        try:
            self.assertEqual(atlas.fuentes_temas(), {})
        finally:
            atlas.FUENTES_TEMAS = original


if __name__ == "__main__":
    unittest.main()
