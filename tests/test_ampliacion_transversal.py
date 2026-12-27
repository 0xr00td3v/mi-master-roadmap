"""Regresiones de estructura curricular; no comprueban la exhaustividad científica."""
import unittest
import atlas
from aprendizaje import curriculum


class AmpliacionTransversal(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nodos, _ = atlas.load()
        cls.rutas = curriculum(atlas.ROOT/"rutas/global.json", cls.nodos, atlas.fuentes())

    def test_todas_las_ramas_tienen_areas_propias(self):
        def areas(k):
            n = self.nodos[k]
            if n["k"] == "area":
                return [k]
            return [a for c in n["hijos"] for a in areas(c)]
        for k, n in self.nodos.items():
            if n["k"] == "grupo":
                self.assertTrue(areas(k), k)
        for k in self.nodos[atlas.RAIZ["id"]]["hijos"]:
            self.assertTrue(any(int(self.nodos[a]["a"]) >= 106 for a in areas(k)), k)

    def test_nuevas_areas_por_nivel_y_fuentes(self):
        nuevas = [n for n in self.nodos.values() if n["k"] == "area" and int(n["a"]) >= 106]
        self.assertGreaterEqual(len(nuevas), 30)
        for a in nuevas:
            self.assertGreaterEqual(len(a["hijos"]), 2)
            self.assertGreaterEqual(len(a["meta"]["materiales"]), 2)
            for k in a["hijos"]:
                niveles = [self.nodos[c] for c in self.nodos[k]["hijos"]]
                self.assertEqual([n["n"] for n in niveles], [1, 2, 3, 4, 5])
                self.assertTrue(all(n["hijos"] for n in niveles))
        self.assertGreaterEqual(len(self.rutas["recorridos"]), 8)

    def test_secuencia_de_campos(self):
        areas = {n["a"]: k for k,n in self.nodos.items() if n["k"] == "area"}
        for grupo, nums in [
            ("atlas-realidad", ["78","80","81","82","106","83","107","84","108","16"]),
            ("atlas-estadistica", ["90","07","114","115"]),
            ("atlas-quimica", ["85","110","109"]),
            ("atlas-biologia", ["86","111","112"]),
            ("atlas-cs-programacion", ["10","12","14","15"]),
            ("atlas-ce-digital", ["17","18","19"]),
            ("atlas-investigacion", [])]:
            if nums:
                self.assertEqual(self.nodos[grupo]["hijos"], [areas[num] for num in nums])
        self.assertEqual(self.nodos["atlas-disciplinas"]["hijos"],
                         ["atlas-cs","atlas-ce","atlas-se","atlas-is","atlas-it","atlas-ds","atlas-csec"])
