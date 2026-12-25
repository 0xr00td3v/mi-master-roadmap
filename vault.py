"""Inventario local reconstruible. Ningún cuerpo se conserva en el índice."""
import hashlib
import os
import re
import tempfile
import uuid
from collections import Counter
from pathlib import Path

import yaml

CABECERA = re.compile(r"\A---[ \t]*\r?\n(.*?)^---[ \t]*(?:\r?\n|$)", re.M | re.S)
RECURSOS = {".excalidraw": "application/x-excalidraw", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
            ".webp": "image/webp", ".gif": "image/gif", ".csv": "text/csv",
            ".json": "application/json", ".pdf": "application/pdf"}


def huella(datos):
    return hashlib.sha256(datos).hexdigest()


def propiedades(texto):
    m = CABECERA.match(texto)
    if not m:
        if re.match(r"^---[ \t]*(?:\r?\n|$)", texto):
            raise ValueError("Cabecera sin cerrar")
        return {}, texto
    try:
        # BaseLoader conserva identificadores como 01 y no construye objetos.
        nodo = yaml.compose(m[1], Loader=yaml.BaseLoader)
        if nodo is None:
            return {}, texto[m.end():]
        if not isinstance(nodo, yaml.MappingNode):
            raise ValueError("Se esperaba un mapa YAML")
        datos = {}
        for clave, valor in nodo.value:
            if clave.value not in ("atlas_id", "tema", "estado", "aliases", "alias", "cobertura"):
                continue
            if clave.value in datos:
                raise ValueError("Propiedad duplicada")
            if isinstance(valor, yaml.ScalarNode):
                datos[clave.value] = valor.value
            elif (clave.value in ("tema", "aliases", "alias", "cobertura")
                  and isinstance(valor, yaml.SequenceNode)
                  and all(isinstance(x, yaml.ScalarNode) for x in valor.value)):
                datos[clave.value] = [x.value for x in valor.value]
            else:
                raise ValueError("Formato de propiedad incorrecto")
        return datos, texto[m.end():]
    except (yaml.YAMLError, RecursionError) as exc:
        raise ValueError("Cabecera YAML inválida") from exc


def lista(valor):
    return list(dict.fromkeys(x for x in (valor if isinstance(valor, list) else [valor]) if x))


def firma(p):
    st = p.stat()
    return st.st_dev, st.st_ino, st.st_size, st.st_mtime_ns, st.st_ctime_ns


def autorizado(p, raiz):
    if not p.is_relative_to(raiz) or raiz.is_symlink():
        return False
    partes = p.relative_to(raiz).parts
    actual = raiz
    for parte in partes:
        actual = actual / parte
        if parte.startswith(".") or actual.is_symlink():
            return False
    return p.is_file() and p.stat().st_nlink == 1


def leer(p, raiz, esperada):
    if not autorizado(p, raiz) or firma(p) != esperada:
        raise OSError("Documento cambiado")
    datos = p.read_bytes()
    if firma(p) != esperada or not autorizado(p, raiz):
        raise OSError("Lectura inestable")
    return datos


def ficha(p, ruta, texto, temas):
    meta, cuerpo = propiedades(texto)
    ident = "ruta-" + huella(ruta.encode())
    if "atlas_id" in meta:
        try:
            ident = str(uuid.UUID(meta["atlas_id"]))
        except ValueError as exc:
            raise ValueError("atlas_id inválido") from exc
    titulo = re.search(r"^#\s+(.+)$", cuerpo, re.M)
    legado = p.stem if "/" not in ruta and p.stem in temas else ""
    return dict(id=ident, ruta=ruta, titulo=titulo[1].strip() if titulo else p.stem,
                cobertura=lista(meta.get("cobertura", [])), estado=meta.get("estado") or "anotado", temas=lista(meta.get("tema", legado)),
                aliases=lista(meta.get("aliases", meta.get("alias", []))))


class Inventario:
    def __init__(self, raiz, temas, recursos=None):
        self.raiz = raiz
        self.temas = temas
        self.recursos = recursos
        self.version = None
        self.cache = {}

    def archivos(self):
        resultado = {}
        for base in (self.raiz, self.recursos):
            if base is None or base.is_symlink() or not base.is_dir():
                continue
            for carpeta, dirs, nombres in os.walk(base):
                d = Path(carpeta)
                dirs[:] = sorted(x for x in dirs if not x.startswith(".") and not (d/x).is_symlink())
                for nombre in sorted(nombres):
                    p = d/nombre
                    nota = base == self.raiz and p.suffix.lower() == ".md" and not nombre.endswith(".excalidraw.md")
                    if p == self.raiz/"README.md":
                        continue
                    if (nota or nombre.endswith(".excalidraw.md") or p.suffix.lower() in RECURSOS) and autorizado(p, base):
                        resultado[p] = (base, firma(p))
        return resultado

    def actualizar(self):
        archivos = self.archivos()
        version = huella(repr(sorted(archivos.items())).encode())
        if version == self.version:
            return
        notas, adjuntos, errores, cache = [], {}, [], {}
        for p, (base, marca) in archivos.items():
            ruta = p.relative_to(base).as_posix()
            extension = ".excalidraw" if ruta.endswith(".excalidraw.md") else p.suffix.lower()
            if extension != ".md":
                clave = huella(f"{base.name}/{ruta}/{marca}".encode())
                adjuntos[clave] = dict(id=clave, ruta=f"{base.name}/{ruta}", tipo=RECURSOS[extension], fecha=marca[3]//1000000)
                continue
            try:
                llave = (p, marca)
                if llave in self.cache:
                    f = self.cache[llave]
                else:
                    f = ficha(p, ruta, leer(p, base, marca).decode("utf-8-sig"), self.temas)
                cache[llave] = f
                notas.append(f)
            except ValueError as exc:
                errores.append(f"{ruta} · {exc}")
        conteo = Counter(f["id"] for f in notas)
        indice = {}
        for f in notas:
            if conteo[f["id"]] > 1:
                errores.append(f"{f['ruta']} · atlas_id duplicado")
                continue
            if any(t not in self.temas for t in f["temas"]):
                errores.append(f"{f['ruta']} · asociación desconocida")
            indice[f["id"]] = f
        if archivos != self.archivos():
            raise OSError("Inventario inestable")
        self.notas, self.adjuntos, self.errores = indice, adjuntos, errores
        self.cache, self.firmas, self.version = cache, archivos, version

    def documento(self, ident):
        p = self.raiz / self.notas[ident]["ruta"]
        return leer(p, *self.firmas[p]).decode("utf-8-sig")

    def buscar(self, consulta):
        # Lectura local explícita. No mantener un segundo corpus de apuntes.
        frase = consulta.strip().casefold()
        return [ident for ident in self.notas if frase in self.documento(ident).casefold()]

    def recurso(self, ident):
        recurso = self.adjuntos[ident]
        nombre, ruta = recurso["ruta"].split("/", 1)
        base = self.raiz if nombre == self.raiz.name else self.recursos
        p = base / ruta
        if p.stat().st_size > 32 * 1024 * 1024:
            raise ValueError("Recurso de más de 32 MiB")
        return recurso["tipo"], leer(p, *self.firmas[p])


def identificar(raiz, ruta, aplicar=False):
    """Única operación de escritura personal, explícita y con respaldo exclusivo."""
    p = raiz / ruta
    if (not autorizado(p, raiz) or p.suffix.lower() != ".md" or p == raiz/"README.md"
            or p.name.endswith(".excalidraw.md")):
        raise ValueError("Indica un apunte dentro de notas/")
    previa = firma(p)
    original = leer(p, raiz, previa)
    texto = original.decode("utf-8-sig")
    meta, _ = propiedades(texto)
    if "atlas_id" in meta:
        return "Ya tiene atlas_id. Sin cambios."
    if not aplicar:
        return "Se añadiría atlas_id. Usa --aplicar para guardar con respaldo."
    ident = str(uuid.uuid4())
    salto = "\r\n" if "\r\n" in texto else "\n"
    linea = f"atlas_id: {ident}{salto}"
    m = CABECERA.match(texto)
    if m:
        nuevo = texto[:m.start(1)] + linea + texto[m.start(1):]
    else:
        nuevo = "---" + salto + linea + "---" + salto + texto
    if propiedades(nuevo)[0] != {**meta, "atlas_id": ident}:
        raise ValueError("No se puede conservar la cabecera")
    respaldo = p.with_name(f".{p.name}.{ident}.bak")
    with os.fdopen(os.open(respaldo, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600), "wb") as salida:
        salida.write(original)
    with tempfile.TemporaryDirectory(dir=p.parent, prefix=".atlas-") as d:
        tmp = Path(d)/"nota"
        codificacion = "utf-8-sig" if original.startswith(b"\xef\xbb\xbf") else "utf-8"
        tmp.write_bytes(nuevo.encode(codificacion))
        tmp.chmod(p.stat().st_mode & 0o777)
        if leer(p, raiz, previa) != original:
            raise OSError("El archivo cambió durante la operación")
        tmp.replace(p)
    return f"atlas_id {ident} · Respaldo {respaldo.name}"
