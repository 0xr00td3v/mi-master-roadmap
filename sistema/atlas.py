"""Programa, conceptos públicos y bitácora privada de Atlas."""
import hashlib
import json
import os
import re
import sqlite3
import uuid
from contextlib import closing
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STEPS = (1, 3, 7, 14, 30)
PILOT = ("objeto propiedad identidad conjunto relacion funcion numero operacion algebra "
         "limite derivada diferenciacion-numerica movimiento simulacion implementacion-c").split()


def home():
    folder = Path(os.environ.get("ATLAS_HOME") or Path.home()/".local/share/atlas").expanduser()
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    return folder


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def concept(path):
    head, body = path.read_text(encoding="utf8").removeprefix("---\n").split("\n---\n", 1)
    fields = {}
    for line in head.splitlines():
        name, raw = line.split(": ", 1)
        if name in fields:
            raise ValueError(f"{path}: campo duplicado {name}")
        fields[name] = json.loads(raw)
    key = path.stem
    if (fields.get("id") != key or not re.fullmatch("[a-z][a-z0-9-]*", key)
            or not all(isinstance(fields.get(f), str) and fields[f].strip()
                       for f in ("titulo","unidad","principal","prueba","pagina"))
            or not isinstance(fields.get("requiere"), list)
            or fields.get("revision") not in ("heredado","borrador","revisado")
            or fields.get("origen") not in ("archivo","ia","propio","importado")
            or fields["origen"] == "ia" and fields["revision"] == "heredado"
            or not body.startswith("# "+fields["titulo"]+"\n")
            or not body.partition("\n")[2].strip()
            or re.search(r"^## (Mi recorrido|Mis preguntas|Mi trabajo|Mis notas de lectura|Mis registros)\b", body, re.M)):
        raise ValueError(f"Ficha incompleta o privada · {key}")
    return fields, body.partition("\n")[2].strip()


def order(cards, goals):
    seen, active, result = set(), set(), []

    def visit(key):
        if key in active or key not in cards:
            raise ValueError(f"Ciclo o requisito desconocido · {key}")
        if key in seen:
            return
        active.add(key)
        for dep in cards[key]["requiere"]:
            visit(dep)
        active.remove(key)
        seen.add(key)
        result.append(key)
    for key in goals:
        visit(key)
    return result


def program(cards, stages):
    order(cards, cards)
    scheduled = set()
    for stage in stages:
        stage["pasos"], stage["pendientes"] = [], []
        for k in order(cards, stage["metas"]):
            if k in scheduled:
                continue
            if cards[k]["revision"] == "borrador" or not scheduled.issuperset(cards[k]["requiere"]):
                stage["pendientes"].append(k)
                continue
            scheduled.add(k)
            stage["pasos"].append(k)
        stage["pasos"].extend("reto-"+r for r in stage["retos"])
    return stages


def integrate(paths, pages, names, ideas):
    cards = {}
    page_ids = set()
    for path in paths:
        if path.parts[0] != "conceptos":
            continue
        c, body = concept(ROOT/path)
        k, page = c["id"], c["pagina"]
        if page in page_ids or pages.get(c["unidad"], {}).get("kind") != "unidad":
            raise ValueError(f"Unidad o página inválida · {k}")
        page_ids.add(page)
        if page not in pages:
            if page != "idea-"+k:
                raise ValueError("Identificador de página incorrecto · "+k)
            pages[page] = dict(kind="idea", idea=k, stem=c["titulo"])
        if pages[page]["kind"] not in ("idea","definicion"):
            raise ValueError("Página reservada · "+page)
        pages[page].update(text=body, title=c["titulo"], aliases=c["alias"],
                           path=path.as_posix(), ficha=k)
        names[path.as_posix()] = page
        if page == "idea-"+k:
            from sistema.capas import wiki
            row = ideas.setdefault(k, dict(id=k, ayuda=[], debajo=[]))
            row.update(nombre=c["titulo"], base=c["requiere"], alias=c["alias"],
                       wiki=wiki(c["titulo"]), **{f:c[f] for f in ("problema","mecanismo","prueba","contraste")})
        cards[k] = c
    for key, c in cards.items():
        source = c["principal"]
        if source not in pages and not re.fullmatch(r"https://[^\s]+", source):
            raise ValueError("Fuente inválida · "+key)
        for group, targets in c["relaciones"].items():
            if (group not in ("contrasta_con","parte_de","se_aplica_en","ver_tambien")
                    or not isinstance(targets, list) or any(t not in cards or t == key for t in targets)):
                raise ValueError("Relación inválida · "+key)
    stages = program(cards, read(ROOT/"rutas/principal.yml"))
    for page, p in pages.items():
        if p["kind"] == "practica":
            key = "reto-"+(p["code"].lstrip("0"))
            p["ficha"] = key
            cards[key] = dict(id=key, titulo=p["title"], pagina=page, principal=page,
                              prueba="Resuelve la variante y registra tu defensa sin apuntes.",
                              revision="heredado", requiere=[], relaciones={})
    for index, stage in enumerate(stages):
        if "proyecto" in stage:
            key = f"proyecto-e{index}"
            page = stage["proyecto"]["pagina"]
            if pages[page]["kind"] != "laboratorio":
                raise ValueError("Laboratorio desconocido · "+page)
            pages[page]["ficha"] = key
            cards[key] = dict(id=key, titulo=pages[page]["title"], pagina=page, principal=page,
                              prueba=stage["proyecto"]["prueba"], revision="heredado",
                              requiere=[], relaciones={})
            stage["pasos"].append(key)
    sequence = [k for s in stages for k in s["pasos"]]
    if len(set(sequence)) != len(sequence):
        raise ValueError("Hay una actividad repetida")
    series = read(ROOT/"rutas/especializaciones/series.json")
    for _, steps in series:
        order(cards, steps)
    for k in PILOT + [k for stage in stages for k in stage["pasos"]]:
        if k not in cards:
            raise ValueError("Falta la ficha "+k)
    return dict(fichas=cards, etapas=stages, series=series, piloto=PILOT)


def event(key, evidence, passed, day=None, uid=None):
    return dict(id=uid or uuid.uuid4().hex, concepto=key, fecha=str(day or date.today()),
                resultado=passed, evidencia=evidence.strip())


def store(cards, batch=()):
    """Transacción idempotente. La migración nunca altera el JSON de origen."""
    with closing(sqlite3.connect(home()/"progreso.db")) as conn, conn as db:
        db.execute("CREATE TABLE IF NOT EXISTS eventos (id TEXT PRIMARY KEY, dato TEXT NOT NULL)")
        db.execute("CREATE TABLE IF NOT EXISTS migraciones (nombre TEXT PRIMARY KEY)")
        old = ROOT/"aula/avance.json"
        pending = []
        if old.exists() and not db.execute("SELECT 1 FROM migraciones WHERE nombre='v1'").fetchone():
            for code, v in read(old).items():
                for i, (day, passed, proof) in enumerate(v["historial"]):
                    uid = hashlib.sha256(f"{code}/{i}/{day}/{proof}".encode()).hexdigest()
                    pending.append(event("reto-"+code, proof, passed, day, uid))
            db.execute("INSERT OR IGNORE INTO migraciones VALUES ('v1')")
        if not isinstance(batch, (tuple,list)):
            raise ValueError("Formato de eventos incorrecto")
        for e in [*pending, *batch]:
            if (not isinstance(e, dict) or set(e) != {"id","concepto","fecha","resultado","evidencia"}
                    or e["concepto"] not in cards or not re.fullmatch("[a-zA-Z0-9-]{8,80}",e["id"])
                    or type(e["resultado"]) is not bool or not isinstance(e["evidencia"],str)
                    or not 1 <= len(e["evidencia"].strip()) <= 4000
                    or e["fecha"] != date.fromisoformat(e["fecha"]).isoformat()
                    or date.fromisoformat(e["fecha"]) > date.today()):
                raise ValueError("Revisa la fecha, el concepto y la evidencia")
            raw = json.dumps(e, sort_keys=True)
            prior = db.execute("SELECT dato FROM eventos WHERE id=?", (e["id"],)).fetchone()
            if prior and prior[0] != raw:
                raise ValueError("Conflicto de identificador")
            db.execute("INSERT OR IGNORE INTO eventos VALUES (?,?)", (e["id"],raw))
        return [json.loads(r[0]) for r in db.execute("SELECT dato FROM eventos ORDER BY rowid")]


def states(events):
    """Un éxito solo avanza la etapa si llega en la fecha prevista o después.

    Los éxitos anteriores al repaso previsto cuentan como práctica: quedan en el
    historial, pero no adelantan el calendario ni la consolidación.
    """
    result = {}
    for e in sorted(events, key=lambda e:e["fecha"]):
        r = result.setdefault(e["concepto"], dict(historial=[], etapa=-1, repasos=[], practicas=0))
        day, ok = date.fromisoformat(e["fecha"]), e["resultado"]
        r["historial"].append([str(day),ok,e["evidencia"]])
        if not ok:
            r.update(etapa=-1, repasos=[], estado="En curso")
            r["repaso"] = str(day+timedelta(days=STEPS[0]))
        elif r["etapa"] < 0 or str(day) >= r["repaso"]:
            r["etapa"] = min(len(STEPS)-1, r["etapa"]+1)
            if r["etapa"]:
                r["repasos"].append(day)
            r["estado"] = ("Consolidado" if len(r["repasos"])>=2 and
                           (day-r["repasos"][0]).days >= 14 else "Demostrado")
            r["repaso"] = str(day+timedelta(days=STEPS[r["etapa"]]))
        else:
            r["practicas"] += 1
        r["ultimo"] = str(day)
    return result


def next_step(data, progress):
    due = sorted((r["repaso"],k) for k,r in progress.items() if r["repaso"]<=str(date.today()))
    if due:
        return due[0][1]
    return next((k for s in data["etapas"] for k in s["pasos"]
                 if progress.get(k,{}).get("etapa",-1)<0), None)


def panel(data, events):
    progress = states(events)
    k = next_step(data,progress)
    if not k:
        return "# Hoy\n\nRuta al día. Consulta tu calendario de repaso."
    c = data["fichas"][k]
    page = data["pages"][c["pagina"]]
    ref = data["pages"].get(c["principal"],{}).get("path",c["principal"])
    code = k.removeprefix("reto-")
    target = page["path"].removesuffix(".md")
    return (f"# Hoy\n\nAbre [[{target}|{c['titulo']}]] · {k}\n\n{c.get('problema','')}\n\n"
            f"Lectura · {ref}\n\n{c['prueba']}\n\n"
            f'`python3 estudio.py listo {code} "tu evidencia"`')



def execute(args, data):
    from sistema import recursos
    cards = data["fichas"]
    if args.cmd in ("indexar","consultar","wikipedia","wikidata","openalex"):
        return recursos.run(args,data)
    if args.cmd == "proponer":
        from sistema.sitio import slug
        k = slug(args.titulo)
        if (not re.fullmatch("[a-z][a-z0-9-]*",k) or k in cards or
                data["pages"].get(args.unidad,{}).get("kind") != "unidad" or
                not re.fullmatch(r"https://[^\s]+",args.fuente)):
            raise ValueError("Revisa título único, unidad y fuente HTTPS")
        draft = dict(id=k,titulo=args.titulo,alias=[],unidad=args.unidad,requiere=[],relaciones={},
                     nucleo=False,principal=args.fuente,prueba="Explica la idea con un caso nuevo.",
                     contraste="",problema="",mecanismo="",origen="propio",revision="borrador",pagina="idea-"+k)
        folder = home()/"bandeja"
        folder.mkdir(exist_ok=True)
        path = folder/(k+".md")
        with path.open("x",encoding="utf8") as out:
            print("---",file=out)
            for field,value in draft.items():
                print(field+": "+json.dumps(value,ensure_ascii=False),file=out)
            print("---\n# "+args.titulo+"\n",file=out)
        return print(path)
    if args.cmd == "programa":
        for stage in data["etapas"]:
            print(stage["etapa"], "→", stage["salida"])
            print(" · ".join(stage["pasos"]))
            if stage["pendientes"]:
                print("En revisión ·",", ".join(stage["pendientes"]))
        return
    batch = []
    if args.cmd=="importar-eventos":
        batch=read(args.archivo)
    if args.cmd in ("listo","reintentar"):
        k=str(args.numero)
        if k.upper().startswith("F") and k[1:].isdigit():
            k=k.upper()
        if k.isdecimal():
            k=str(int(k))
        if k not in cards:
            k="reto-"+k
        batch.append(event(k,args.evidencia,args.cmd=="listo"))
    notebook=home()/"cuaderno"
    notebook.mkdir(exist_ok=True)
    if args.cmd=="obsidian":
        inbox=notebook/"Entradas.md"
        if not inbox.exists():
            inbox.write_text("# Evidencias\n\nFormato en línea nueva · - [x] concepto | AAAA-MM-DD | prueba\n"
                             "Usa la casilla vacía para un intento fallido. Conserva las líneas procesadas.\n",
                             encoding="utf8")
        for line in inbox.read_text(encoding="utf8").splitlines():
            if line.startswith("- ["):
                match=re.fullmatch(r"- \[([ xX])\] ([a-zA-Z0-9-]+) *\| *([0-9-]+) *\| *(.+)",line)
                if not match:
                    raise ValueError("Revisa la entrada de Obsidian · "+line)
                status,k,day,text=match.groups()
                batch.append(event(k,text,status.lower()=="x",day,hashlib.sha256(line.encode()).hexdigest()))
    events=store(cards,batch)
    if args.cmd=="exportar-eventos":
        return print(json.dumps(events,ensure_ascii=False,indent=2))
    progress=states(events)
    if args.cmd=="progreso":
        if not progress:
            k = next_step(data, progress)
            print("Sin evidencias todavía. Siguiente paso:",
                  data["fichas"][k]["titulo"] if k else "ruta al día",
                  f'· python3 estudio.py listo {k} "tu evidencia"' if k else "")
        for k,r in progress.items():
            extra = f' · {r["practicas"]} práctica(s) antes de fecha' if r.get("practicas") else ""
            print(k,r["estado"],"repaso",r["repaso"],"·",r["historial"][-1][2]+extra)
        return
    if args.cmd in ("semana","estadisticas","sesion"):
        from estudio import tasks, save, AULA, campus
        state={k[5:]:v for k,v in progress.items() if k.startswith("reto-")}
        campus.planner(args,AULA,state,tasks(),date.today(),save)
    text=panel(data,events)
    if args.cmd in ("hoy","repasar"):
        from sistema import pausas
        pauses = pausas.load(ROOT/"aula")
        if pauses["hilo"] or pausas.opened(pauses):
            text+="\n\n## Retomar la investigación\n\n"+pausas.context(pauses)
    if getattr(args,"privado",False):
        folder=ROOT/"aula/privado"
        folder.mkdir(exist_ok=True)
        (folder/"Mi día.md").write_text(text+"\n",encoding="utf8")

    if args.cmd=="obsidian":
        text+="\n\n## Registro\n\n"+"\n".join(f"- {k} · {r['estado']} · repasar {r['repaso']}" for k,r in progress.items())
        print(notebook)
    (notebook/"Hoy.md").write_text(text+"\n",encoding="utf8")
    print(text)
