import copy
import json
import tempfile
import unittest
from pathlib import Path
import atlas
import aprendizaje


class Aprendizaje(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nodos, _ = atlas.load()
        cls.fuentes = atlas.fuentes()
        cls.rutas = aprendizaje.curriculum(atlas.TEMARIO.parent/"rutas/global.json", cls.nodos, cls.fuentes)

    def test_ruta_completa_sin_duplicaciones(self):
        ids = [k for e in self.rutas["etapas"] for k in e["esenciales"] + e["ampliaciones"]]
        self.assertEqual(set(ids), {k for k, n in self.nodos.items() if n["k"] == "area"})
        self.assertGreaterEqual(len(ids), 135)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(len(self.rutas["etapas"]), 8)
        self.assertLess(sum(len(e["esenciales"]) for e in self.rutas["etapas"]), len(ids))
        config = copy.deepcopy(self.rutas)
        config["etapas"][1]["esenciales"].append(ids[0])
        with tempfile.TemporaryDirectory() as d:
            f = Path(d)/"global.json"
            f.write_text(json.dumps(config))
            with self.assertRaises(ValueError):
                aprendizaje.curriculum(f, self.nodos, self.fuentes)

    def test_recorrido_tematica(self):
        r = self.rutas["recorridos"][0]
        self.assertEqual(r["pasos"][0], "materia-constitucion-a78")
        self.assertEqual(r["pasos"][-1], "cpu")
        self.assertIn("atomo-a83", r["pasos"])
        self.assertIn("electron-a16", r["pasos"])
        config = copy.deepcopy(self.rutas)
        config["recorridos"][0]["pasos"].append("inexistente")
        with tempfile.TemporaryDirectory() as d:
            f = Path(d)/"global.json"
            f.write_text(json.dumps(config))
            with self.assertRaises(ValueError):
                aprendizaje.curriculum(f, self.nodos, self.fuentes)

    def test_progreso_privado_y_reapertura(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d)/"progreso/aprendizaje.sqlite3"
            permitidos = {"tcp"}
            self.assertEqual(aprendizaje.consultar(path, permitidos), {"dominio": {}, "historial": []})
            self.assertFalse(path.exists())
            registro = dict(tema="tcp", estado=2, tipo="ejercicio", evidencia="ejercicio 01")
            r = aprendizaje.consultar(path, permitidos, registro)
            self.assertEqual(r["dominio"]["tcp"]["estado"], 2)
            self.assertEqual(len(r["historial"]), 1)
            self.assertTrue(r["dominio"]["tcp"]["repaso"])
            self.assertEqual(aprendizaje.consultar(path, permitidos), r)
            r = aprendizaje.consultar(path, permitidos, dict(registro, estado=0, evidencia=""))
            self.assertEqual(r["dominio"]["tcp"]["estado"], 0)
            self.assertIsNone(r["dominio"]["tcp"]["repaso"])
            self.assertEqual(len(r["historial"]), 2)
            self.assertEqual(aprendizaje.consultar(path, set())["dominio"], {})

    def test_valida_estado_evidencia_y_id(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d)/"progreso/aprendizaje.sqlite3"
            r = dict(tema="tcp", estado=2, tipo="ejercicio", evidencia="referencia")
            for cambio in [dict(r, estado=6), dict(r, estado=True), dict(r, tema="x"), dict(r, evidencia=""),
                           dict(r, tipo="invalido"), dict(r, evidencia="x"*321), dict(r, otro="no")]:
                with self.subTest(cambio=cambio):
                    with self.assertRaises(ValueError):
                        aprendizaje.consultar(path, {"tcp"}, cambio)
            self.assertFalse(path.exists())
