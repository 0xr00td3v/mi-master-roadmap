import contextlib
import io
import json
import re
import shutil
import subprocess
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

import estudio
from sistema import campus
from sistema.motor import roadmap


class Campus(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.tmp = Path(tmp.name)

    def cli(self, *args):
        return subprocess.check_output(
            ["python3", "-B", str(estudio.ROOT/"estudio.py"), *args],
            text=True, cwd=self.tmp)

    def test_wiki(self):
        self.assertIn("wikipedia.org", self.cli("definir", "señal", "nocturna"))
        self.assertIn("C%2B%2B", self.cli("wiki", "C++"))
        self.assertIn("Caché —", self.cli("definir", "cache"))
        response = io.BytesIO(json.dumps({"query": {"pages": {"1": {
            "title": "Ejemplo", "extract": "Prueba de API", "fullurl": "https://example.org/"
        }}}}).encode())
        with patch.object(campus,"urlopen",return_value=response), contextlib.redirect_stdout(io.StringIO()) as out:
            campus.wikipedia("prueba", read=True)
        self.assertIn("Prueba de API", out.getvalue())

    def test_calendar(self):
        topics = {"C": [{"nota": 1}]}
        state = {"1": {"repaso":"2026-01-02"}}
        plan = list(campus.schedule([0,75,20,0,10,0,0], date(2026,1,1), state,
                                    {"1":"Uno","2":"Dos"}, topics, "Física"*25))
        self.assertFalse(plan[0][1])
        self.assertEqual([15,25,35], [m for m,_ in plan[1][1]])
        self.assertIn("Uno",plan[1][1][0][1])
        with contextlib.redirect_stdout(io.StringIO()):
            campus.write_plan(self.tmp,plan,estudio.save)
        raw=(self.tmp/"Semana.ics").read_bytes()
        self.assertEqual(raw.count(b"BEGIN:VEVENT"),3)
        self.assertTrue(all(len(x)<=75 for x in raw.split(b"\r\n")))
        self.assertIn("Física"*25,raw.decode().replace("\r\n ",""))

    def test_journal(self):
        from argparse import Namespace
        a = Namespace(cmd="sesion",tema="C",minutos=45,nota=1,evidencia="p. 12")
        with contextlib.redirect_stdout(io.StringIO()) as out:
            campus.planner(a,self.tmp,{}, {}, date.today(),estudio.save)
            a.cmd="semana"
            a.minutos="10,0,0,0,0,0,0"
            a.curso="Platzi"
            campus.planner(a,self.tmp,{}, {}, date.today(),estudio.save)
        self.assertIn("Rehacer caso básico · C",out.getvalue())
        self.assertIn("0.75 h",out.getvalue())

    def test_import(self):
        item={"title":"Fuente nueva","DOI":"10.0000/ejemplo"}
        path=self.tmp/"fuentes.json"
        path.write_text(json.dumps([item,item,{"title":"Sin enlace"}]))
        (self.tmp/"fuentes").mkdir()
        with patch.object(estudio,"AULA",self.tmp), contextlib.redirect_stdout(io.StringIO()):
            campus.import_zotero(path,estudio.sources,estudio.add_source)
            campus.import_zotero(path,estudio.sources,estudio.add_source)
            self.assertEqual(list(estudio.sources(False)),
                             [("Zotero","Fuente nueva","https://doi.org/10.0000/ejemplo")])

    @unittest.skipUnless(shutil.which("pdftotext"), "Requiere Poppler")
    def test_pdf(self):
        self.assertIn("Cuaderno.pdf · p. 4",self.cli("pdf","prediccion",str(estudio.ROOT/"campus/papel")))

    @unittest.skipUnless(shutil.which("make") and shutil.which("git"), "Requiere Git y make")
    def test_repo(self):
        dest=self.tmp/"demo"
        self.cli("proyecto",str(dest))
        self.assertIn("3 casos correctos", subprocess.check_output(["make","test"],cwd=dest,text=True))
        with self.assertRaises(SystemExit):
            campus.project(dest,estudio.ROOT)
        with self.assertRaises(SystemExit):
            campus.project(estudio.ROOT/"demo",estudio.ROOT)

    def test_materiales(self):
        nodes,_ = roadmap.scan(estudio.ROOT)
        units = [n for n in nodes.values() if n["tipo"]=="unidad"]
        self.assertGreaterEqual(len(units),302)
        for area in nodes.values():
            if area["tipo"] == "area":
                self.assertTrue(area["hijos"], area["id"])
        for unit in units:
            self.assertTrue(unit["temas"])
            s=unit["path"].read_text(encoding="utf8")
            self.assertEqual(s.count("%% taller:inicio %%"),1)
            self.assertEqual(s.count("%% taller:fin %%"),1)
        lesson=(estudio.ROOT/"campus/ingenieria/Laboratorios de sistemas.md").read_text(encoding="utf8")
        code=re.search(r"```python\n(.*?)```",lesson,re.S)[1]
        result = subprocess.check_output(["python3","-c",code],text=True,cwd=self.tmp)
        self.assertIn("por_id",result)
