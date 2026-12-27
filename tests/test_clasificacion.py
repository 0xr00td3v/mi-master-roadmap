"""Invariantes de la nueva clasificación sin duplicar el catálogo ni los apuntes."""
import copy
import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

import atlas
from vault import Inventario


class Clasificacion(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.original, _ = atlas.cargar_catalogo()
        cls.nodos, cls.orden = atlas.load()
        cls.raiz = cls.nodos[atlas.RAIZ["id"]]
        cls.config = json.loads((atlas.ROOT/"relaciones/clasificacion.json").read_text())

    def test_portada_y_disciplinas(self):
        self.assertEqual(self.raiz["t"], "Computación")
        self.assertEqual(self.raiz["en"], "Computing")
        self.assertEqual(self.raiz["hijos"], [
            "atlas-fundamentos","atlas-disciplinas","atlas-transversales",
            "atlas-aplicaciones","atlas-tecnologias","atlas-investigacion"])
        self.assertEqual(self.nodos["atlas-disciplinas"]["hijos"], [
            "atlas-cs","atlas-ce","atlas-se","atlas-is","atlas-it","atlas-ds","atlas-csec"])
        self.assertIn("atlas-ingenieria-sistemas", self.nodos["atlas-transversales"]["hijos"])

    def test_conserva_ids_y_contenido(self):
        for k, n in self.original.items():
            if n["k"] in ("raiz","grupo"):
                continue
            nuevo = self.nodos[k]
            for campo in ("t","en","k","a","hijos","meta","n"):
                self.assertEqual(n.get(campo), nuevo.get(campo), (k,campo))
            if n["k"] != "area":
                self.assertEqual(n["padre"], nuevo["padre"])
        self.assertEqual(set(self.orden), set(self.nodos))
        self.assertEqual(len(self.orden), len(set(self.orden)))
        for k, n in self.nodos.items():
            for hijo in n["hijos"]:
                self.assertEqual(self.nodos[hijo]["padre"], k)
                self.assertEqual(self.nodos[hijo]["prof"], n["prof"]+1)

    def test_cruces_sin_copias(self):
        for k, n in self.nodos.items():
            for a in n.get("cruces", []):
                self.assertEqual(self.nodos[a]["k"], "area")
                self.assertNotEqual(self.nodos[a]["padre"], k)
                self.assertIn(k, self.nodos[a]["clasificaciones_relacionadas"])
        areas = {n["a"]: k for k,n in self.nodos.items() if n["k"] == "area"}
        self.assertEqual(self.nodos[areas["78"]]["padre"],"atlas-realidad")
        self.assertEqual(self.nodos[areas["79"]]["padre"],"atlas-filosofia")
        self.assertEqual(self.nodos[areas["59"]]["padre"],"atlas-is")
        self.assertIn(areas["59"],self.nodos["atlas-it"]["cruces"])
        self.assertIn(areas["13"],self.nodos["atlas-cs"]["cruces"])

    def test_fundamentos_y_orden_local(self):
        n = self.nodos
        self.assertEqual(n["atlas-matematicas"]["padre"], "atlas-ciencias-formales")
        self.assertEqual(n["atlas-realidad"]["padre"], "atlas-ciencias-naturales")
        self.assertEqual(n["probabilidad-estadistica-y-causalidad"]["padre"], "atlas-estadistica")
        grupos = n["atlas-matematicas"]["hijos"]
        self.assertEqual(grupos, ["atlas-mat-elementales","atlas-mat-funciones","atlas-logica",
            "atlas-mat-discretas","atlas-mat-algebra","atlas-mat-calculo","atlas-mat-analisis",
            "atlas-mat-computacional","atlas-mat-aplicadas"])
        self.assertEqual(sum(len(n[g]["hijos"]) for g in grupos), 22)
        for tema, padre in [("algebra","prealgebra-y-algebra-elemental-lt93"),
                            ("funciones","funciones-y-precalculo-lt94"),
                            ("ecuaciones-diferenciales","ecuaciones-diferenciales-y-problemas-de-frontera-lt98")]:
            self.assertEqual(n[tema]["padre"], padre)
        self.assertEqual(n["atlas-logica"]["padre"], "atlas-matematicas")
        self.assertEqual(n["aritmetica-algebra-y-funciones"]["t"], "Aritmética y matemáticas básicas")
        for g in n.values():
            areas = [n[k] for k in g["hijos"] if n[k]["k"] == "area"]
            self.assertEqual([a["orden_area"] for a in areas],
                             [f"{i:02d}" for i in range(1, len(areas)+1)])

    def test_clasificacion_invalida(self):
        for cambio in ("area_repetida","area_faltante","fuente_falsa","id_repetido","cruce_inexistente"):
            with self.subTest(cambio=cambio):
                config = copy.deepcopy(self.config)
                base = next(x for g in config["grupos"][0]["grupos"] for x in g["grupos"] if x["id"] == "atlas-realidad")
                if cambio == "area_repetida": base["areas"].append("01")
                if cambio == "area_faltante": base["areas"].remove("78")
                if cambio == "fuente_falsa": base["fuentes"].append("999999")
                if cambio == "id_repetido": base["id"] = config["grupos"][0]["id"]
                if cambio == "cruce_inexistente": base["cruces"].append("999999")
                with self.assertRaises(ValueError):
                    atlas.clasificar(copy.deepcopy(self.original),config,atlas.fuentes())

    def test_indices_anteriores_y_asociaciones(self):
        anteriores = self.raiz["anteriores"]
        for k, n in self.original.items():
            if n["k"] == "grupo":
                self.assertEqual(anteriores[k]["h"], n["hijos"])
        with TemporaryDirectory() as d:
            p = Path(d)/"original.md"
            original = "---\ntema: [fundamentos-filosoficos-y-matematicos, tcp]\n---\n# Mi nota\n"
            p.write_text(original)
            inv=Inventario(Path(d),set(self.nodos)|set(anteriores))
            inv.actualizar()
            self.assertEqual(inv.errores,[])
            self.assertEqual(p.read_text(),original)

    def test_siete_marcos_y_fuentes(self):
        self.assertEqual({m["id"] for m in atlas.marcos()},
                         {"CS2023","CE2016","SE2014","IS2020","IT2017","DS2021","CSEC2017"})
        fuente = atlas.fuentes()
        for n in self.nodos.values():
            for i in n.get("fuentes_clasificacion", []):
                self.assertIn(i, fuente)
