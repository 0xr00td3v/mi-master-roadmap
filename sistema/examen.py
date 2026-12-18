"""Banco compartido por el generador de talleres y la práctica en terminal."""
import csv
import json
import random
import unicodedata
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def normalize(text):
    return "".join(c for c in unicodedata.normalize("NFD", text.casefold())
                   if not unicodedata.combining(c))


def bank(nodes, path=ROOT/"campus/preguntas.tsv"):
    expected = {key for key, n in nodes.items() if n["tipo"] == "unidad"}
    result = {}
    seen = set()
    with path.open(encoding="utf8", newline="") as stream:
        for i, row in enumerate(csv.DictReader(stream, delimiter="\t"), 2):
            key, q, a = [str(row.get(k) or "").strip()
                         for k in ("unidad", "pregunta", "contraste")]
            if None in row or not q or not a or key not in expected or key in result or q in seen:
                raise SystemExit(f"Revisa {path.name}, línea {i} ({key})")
            seen.add(q)
            result[key] = (q, a)
    if expected - result.keys():
        raise SystemExit("Faltan preguntas para " + ", ".join(sorted(expected - result.keys())))
    return result


def candidates(nodes, questions, query, history, today):
    """Vencidas, luego inéditas. Se admite repetir un tema concreto antes de plazo."""
    matches = []
    phrase = normalize(query.strip())
    for key in questions:
        unit = nodes[key]
        area = nodes[unit["padre"]]
        fields = (key, unit["codigo"], unit["titulo"], area["titulo"], area["id"])
        if phrase and not any(phrase in normalize(field) for field in fields):
            continue
        last = history.get(key)
        if last and last["vence"] > str(today) and not phrase:
            continue
        exact = bool(phrase) and any(phrase == normalize(field) for field in fields[:3])
        priority = 1 if not last else (0 if last["vence"] <= str(today) else 2)
        matches.append(((not exact, priority, last["vence"] if last else ""), key))
    random.shuffle(matches)
    matches.sort(key=lambda pair: pair[0])
    return [key for _, key in matches]


def grade(history, key, score, today):
    previous = history.get(key, {})
    streak = previous.get("racha", 0) + 1 if score >= 2 else 0
    delay = (1, 3, 7, 14, 30)[min(streak, 4)]
    history[key] = dict(racha=streak, nota=score, fecha=str(today),
                        intentos=previous.get("intentos", 0)+1,
                        vence=str(today + timedelta(days=delay)))


def practice(args, save):
    from sistema.motor import roadmap
    nodes, _ = roadmap.scan(ROOT)
    questions = bank(nodes)
    path = ROOT/"aula/privado/examen.json"
    history = json.loads(path.read_text(encoding="utf8")) if path.exists() else {}
    today = date.today()
    if args.resumen:
        due = sum(x["vence"] <= str(today) for x in history.values())
        ok = sum(x["nota"] >= 2 for x in history.values())
        print(f"{len(history)}/{len(questions)} intentadas · {ok} autónomas · {due} vencidas")
        for k, v in sorted(history.items(), key=lambda item: item[1]["vence"]):
            print(v["vence"], k, "nota", v["nota"], "intentos", v["intentos"])
        return
    if args.cantidad <= 0:
        raise SystemExit("Elige una cantidad positiva")
    keys = candidates(nodes, questions, args.tema, history, today)
    if not keys:
        print("No hay coincidencias o repasos pendientes. Prueba con --tema y un código de unidad.")
        return
    for key in keys[:args.cantidad]:
        q, answer = questions[key]
        n = nodes[key]
        print(f"\n{n['codigo']} · {n['titulo']}\n{q}")
        print(n["path"].relative_to(ROOT))
        if args.papel:
            continue
        try:
            if input("Responde en papel. Intro para contrastar, s para salir > ").strip().lower() == "s":
                break
            print(answer)
            while True:
                score = input("0 sin resolver, 1 con ayuda, 2 solo, 3 con variante, s salir > ").strip()
                if score.lower() == "s":
                    return
                if score in ("0", "1", "2", "3"):
                    break
        except EOFError:
            return
        grade(history, key, int(score), today)
        path.parent.mkdir(exist_ok=True)
        save(path, json.dumps(history, ensure_ascii=False, indent=2)+"\n")
        print("Repaso", history[key]["vence"])
