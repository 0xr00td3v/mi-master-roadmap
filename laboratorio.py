"""Edición local explícita. El cliente no elige rutas ni envía Markdown libre."""
import json
import os
import re
import tempfile
import uuid
from pathlib import Path

from vault import huella, leer, propiedades

TIPOS = {"geometria", "grafica", "tres", "datos", "mermaid", "python", "simbolo", "circuito", "modelo"}
BLOQUE = re.compile(r"(?ms)^(?P<cierre>`{3,}|~{3,})(?P<lang>[^\r\n]*)\r?\n(?P<codigo>.*?)^(?P=cierre)[ \t]*(?=\r?$)|(?P<literal>`[^`\n]*`)|(?<![\\$])(?P<delim>\$\$?)(?![\s$])(?P<formula>[^$\r\n]+?)(?<![\s\\])(?P=delim)(?!\$)")


def elementos(texto):
    _, cuerpo = propiedades(texto)
    inicio = len(texto)-len(cuerpo)
    for m in BLOQUE.finditer(cuerpo):
        if m["literal"]:
            continue
        if m["delim"]:
            tipo, valor = "formula", m["formula"]
        elif m["lang"].strip() in ("atlas-lab", "atlas-modelo", "mermaid", "python"):
            tipo, valor = m["lang"].strip(), m["codigo"].rstrip()
            if tipo == "atlas-modelo":
                tipo = "modelo"
            if tipo == "atlas-lab":
                try:
                    obj = json.loads(valor)
                    tipo, valor = obj["tipo"], obj["valor"]
                    if not isinstance(tipo,str) or tipo not in TIPOS or not isinstance(valor,str):
                        continue
                except (ValueError, TypeError, KeyError):
                    continue
        else:
            continue
        yield dict(tipo=tipo, valor=valor, inicio=inicio+m.start(), fin=inicio+m.end(),
                   delim=m["delim"], lang=m["lang"])


def reemplazar(p, base, firma, anterior, nuevo):
    if nuevo == anterior:
        return
    with tempfile.TemporaryDirectory(dir=p.parent,prefix=".atlas-") as directorio:
        tmp = Path(directorio)/"nuevo"
        tmp.write_bytes(nuevo)
        tmp.chmod(p.stat().st_mode & 0o777)
        if leer(p,base,firma)!=anterior:
            raise FileExistsError()
        backup = p.with_name(".atlas-"+uuid.uuid4().hex+".bak")
        with os.fdopen(os.open(backup, os.O_CREAT|os.O_EXCL|os.O_WRONLY,0o600),"wb") as f:
            f.write(anterior)
            f.flush()
            os.fsync(f.fileno())
        if leer(p,base,firma)!=anterior:
            raise FileExistsError()
        tmp.replace(p)


def operar(inv, solicitud):
    if not isinstance(solicitud,dict) or not isinstance(solicitud.get("id"),str):
        raise ValueError()
    inv.actualizar()
    ident = solicitud["id"]
    if ident not in inv.notas or solicitud.get("version")!=inv.version:
        raise FileExistsError()
    p = inv.raiz/inv.notas[ident]["ruta"]
    base, marca = inv.firmas[p]
    original = leer(p,base,marca)
    texto = original.decode("utf-8-sig")
    items = list(elementos(texto))
    escenas = {k:r for k,r in inv.adjuntos.items()
               if r["ruta"].endswith(".excalidraw") and re.search(r"\[\[" + re.escape(r["ruta"]) + r"(?:\||\]\])", texto)}
    if solicitud.get("accion")=="listar":
        return dict(items=[dict(tipo=i["tipo"],valor=i["valor"],clave="bloque-"+huella((i["tipo"]+"\n"+i["valor"]).encode())) for i in items],
                    escenas={k:r["ruta"] for k,r in escenas.items()})
    if solicitud.get("accion")!="guardar":
        raise ValueError()
    tipo, valor = solicitud.get("tipo"), solicitud.get("valor")
    if not isinstance(valor,str) or not valor.strip() or not isinstance(tipo,str):
        raise ValueError()
    pos = solicitud.get("pos")
    if pos is not None and (type(pos)!=int or pos<0 or pos>=len(items) or items[pos]["tipo"]!=tipo):
        raise ValueError()
    item = items[pos] if pos is not None else None
    salto = "\r\n" if "\r\n" in texto else "\n"
    creada = None
    if tipo == "dibujo":
        escena = json.loads(valor)
        if not isinstance(escena,dict) or escena.get("type")!="excalidraw" or not isinstance(escena.get("elements"),list):
            raise ValueError()
        clave = solicitud.get("escena")
        if clave:
            if clave not in escenas:
                raise ValueError()
            ruta = escenas[clave]["ruta"].split("/",1)
            archivo = (inv.raiz if ruta[0]==inv.raiz.name else inv.recursos)/ruta[1]
            raiz, firma = inv.firmas[archivo]
            reemplazar(archivo,raiz,firma,leer(archivo,raiz,firma),valor.encode())
            return {"ok":True}
        if inv.recursos.is_symlink():
            raise ValueError()
        inv.recursos.mkdir(exist_ok=True)
        creada = inv.recursos/("dibujo-"+uuid.uuid4().hex+".excalidraw")
        bloque = "![[recursos/"+creada.name+"]]"
    elif tipo=="formula":
        delim = item["delim"] if item else "$$"
        if "$" in valor or "\n" in valor or "\r" in valor:
            raise ValueError()
        bloque = delim + valor + delim
    elif tipo in TIPOS:
        if tipo in ("modelo","python","mermaid") and (not item or item["lang"].strip()!="atlas-lab"):
            if re.search(r"(?m)^[ \t]*(?:`{3}|~{3})",valor):
                raise ValueError()
            if tipo=="modelo":
                modelo=json.loads(valor)
                if (not isinstance(modelo,dict) or modelo.get("modelo")!="lineal-v1"
                        or not all(type(modelo.get(k)) in (float,int) and abs(modelo[k])<=1e6
                                   for k in ("pendiente","intercepto","desde","hasta"))
                        or modelo["hasta"]-modelo["desde"]<1e-6
                        or type(modelo.get("pasos"))!=int or not 2<=modelo["pasos"]<=500):
                    raise ValueError()
            lang="atlas-modelo" if tipo=="modelo" else tipo
            bloque=f"```{lang}\n{valor}\n```"
        else:
            bloque="```atlas-lab\n"+json.dumps(dict(tipo=tipo,valor=valor),ensure_ascii=False)+"\n```"
    else:
        raise ValueError()
    bloque=bloque.replace("\r\n","\n").replace("\n",salto)
    resultado=(texto[:item["inicio"]]+bloque+texto[item["fin"]:] if item else
               texto+salto*2+bloque+salto)
    if creada:
        with creada.open("xb") as f:
            f.write(valor.encode())
    encoding="utf-8-sig" if original.startswith(b"\xef\xbb\xbf") else "utf-8"
    reemplazar(p,base,marca,original,resultado.encode(encoding))
    return {"ok":True}
