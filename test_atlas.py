import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from sistema import atlas, sitio, recursos


class Programa(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = sitio.make_index()
        cls.cards = cls.data["fichas"]

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path = Path(temp.name)
        for change in (patch.dict(os.environ, ATLAS_HOME=temp.name), patch.object(atlas, "ROOT", self.path)):
            change.start()
            self.addCleanup(change.stop)

    def test_prerrequisitos(self):
        steps = [k for stage in self.data["etapas"] for k in stage["pasos"]]
        self.assertEqual(len(steps),len(set(steps)))
        self.assertEqual(len(self.data["piloto"]),15)
        verify = {k for stage in self.data["etapas"] for k in stage["verificar"]}
        for i,k in enumerate(steps):
            self.assertEqual(self.cards[k]["revision"]=="borrador", k in verify, k)
            self.assertTrue(set(self.cards[k]["requiere"]) <= set(steps[:i]))
        for stage in self.data["etapas"]:
            self.assertEqual(stage["pendientes"], [], stage["etapa"])
        with self.assertRaises(ValueError):
            atlas.order({"a":{"requiere":["b"]},"b":{"requiere":["a"]}},["a"])

    def test_migracion_y_transaccion(self):
        path = self.path/"aula/avance.json"
        path.parent.mkdir()
        raw = '{"F1":{"historial":[["2020-01-01",true,"folio 1"]]}}'
        path.write_text(raw)
        rows = atlas.store(self.cards)
        self.assertEqual(rows[0]["concepto"],"reto-F1")
        self.assertEqual(atlas.store(self.cards,rows),rows)
        self.assertEqual(path.read_text(),raw)
        with self.assertRaises(ValueError):
            atlas.store(self.cards,[atlas.event("limite","prueba",True),atlas.event("objeto","",False)])
        self.assertEqual(atlas.store(self.cards),rows)
        with self.assertRaises(ValueError):
            atlas.store(self.cards,[dict(rows[0],evidencia="cambiada")])

    def test_repasos(self):
        def state(days):
            return atlas.states([atlas.event("objeto","folio",True,"2020-01-"+day) for day in days])["objeto"]
        self.assertEqual(state(["01","01"])["repaso"],"2020-01-02")
        self.assertEqual(state(["01","02","15"])["estado"],"Demostrado")
        self.assertEqual(state(["01","02","16"])["estado"],"Consolidado")
        self.assertEqual(atlas.next_step(self.data,{}),"objeto")
        self.assertEqual(atlas.next_step(self.data,{"objeto":state(["01"])}),"objeto")

    def test_repaso_adelantado_no_avanza(self):
        def state(days):
            return atlas.states([atlas.event("objeto","folio",True,"2020-01-"+day) for day in days])["objeto"]
        seguidos = state(["01","02","03","04","05"])
        self.assertEqual(seguidos["etapa"],2)
        self.assertEqual(seguidos["repaso"],"2020-01-12")
        self.assertEqual(seguidos["practicas"],2)
        self.assertNotEqual(state(["01","02","05","12"])["estado"],"Consolidado")
        self.assertEqual(state(["01","02","05","12"])["etapa"],3)
        fallo = atlas.states([atlas.event("objeto","x",True,"2020-01-01"),
                              atlas.event("objeto","x",False,"2020-01-02")])["objeto"]
        self.assertEqual((fallo["etapa"],fallo["estado"],fallo["repaso"]),(-1,"En curso","2020-01-03"))

    def test_apuntes_en_disco(self):
        for i in range(12):
            result = sitio.save_notes({"notes": {"derivada": f"nota {i}"}, "states": {}})
        self.assertEqual(result["notas"], 1)
        saved = json.loads((self.path/"apuntes-web.json").read_text(encoding="utf8"))
        self.assertEqual(saved["notes"]["derivada"], "nota 11")
        self.assertLessEqual(len(list((self.path/"apuntes-web").glob("*.json"))), 10)
        with self.assertRaises(ValueError):
            sitio.save_notes(["no es un perfil"])

    def test_cuaderno_obsidian(self):
        source = self.path/"apuntes.json"
        source.write_text(json.dumps({"notes": {"idea-puntero": "p+3 se forma, *(p+3) no", "vacia": " "}}))
        self.assertEqual(atlas.import_notes(source, self.data), 1)
        self.assertEqual(atlas.import_notes(source, self.data), 0)
        note = (self.path/"cuaderno/notas/puntero.md").read_text(encoding="utf8")
        self.assertIn('conceptos: ["[[puntero]]"]', note)
        self.assertTrue((self.path/"cuaderno/plantillas/experimento.md").exists())
        import tarfile
        with tarfile.open(atlas.backup()) as tar:
            self.assertIn("cuaderno/notas/puntero.md", tar.getnames())

    def test_wikipedia_local(self):
        fixture = {"query":{"pages":[dict(title="Derivada",extract="Cambio instantáneo",
                                          lastrevid=33,pageprops={"wikibase_item":"Q1"},
                                          langlinks=[dict(title="Derivative",lang="en")])]}}
        with patch.object(recursos,"request",return_value=fixture) as query:
            item = recursos.wiki(self.cards["derivada"],"es")
            self.assertEqual(item["en"],"Derivative")
            self.assertEqual(recursos.wiki(self.cards["derivada"],"es"),item)
            query.assert_called_once()
            self.assertIn("oldid=33",item["url"])
            self.assertIn("CC BY-SA",item["licencia"])
        self.assertNotIn("oldid=33",json.dumps(self.data))

    def test_laboratorio(self):
        text=self.data["pages"]["idea-implementacion-c"]["text"]
        code=text.split("```c\n")[1].split("```")[0]
        exe=self.path/"paso"
        subprocess.run(["cc","-std=c17","-Wall","-Wextra","-Werror","-x","c","-","-lm","-o",str(exe)],
                       input=code,text=True,check=True)
        rows=subprocess.check_output([str(exe)],text=True).splitlines()
        self.assertEqual(rows[1],"1,13,1,0")
        self.assertEqual(rows[2],"0.25,12.0625,0.0625,0")
