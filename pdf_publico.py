"""Descarga puntual de PDF públicos, sin sesión, proxy general ni acceso a la LAN."""
import http.client
import ipaddress
import re
import socket
import ssl
import time
from urllib.parse import urlsplit, urljoin

MAX_PDF = 32 * 1024 * 1024
REDIRECCIONES = {301, 302, 303, 307, 308}


def destino(url):
    if not isinstance(url, str) or len(url) > 4096 or re.search(r"[\x00-\x20\x7f]", url):
        raise ValueError("Dirección inválida")
    u = urlsplit(url)
    if u.scheme != "https" or not u.hostname or u.username is not None or u.password is not None or u.port not in (None, 443):
        raise ValueError("Solo PDF públicos HTTPS")
    host = u.hostname.rstrip(".").encode("idna").decode("ascii")
    if host.lower().endswith((".local", ".localhost", ".internal", ".onion")) or host.lower() == "localhost":
        raise ValueError("Dirección privada")
    direcciones = []
    for info in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM):
        ip = ipaddress.ip_address(info[4][0])
        if not ip.is_global or ip.is_multicast or ip.is_reserved or ip.is_loopback or ip.is_link_local or ip.is_unspecified or ip.is_private:
            raise ValueError("Dirección no pública")
        # IPv6 de transición puede incorporar IPv4 privado y no se necesita para PDFs.
        if ip.version == 6 and (ip.scope_id is not None or ip.ipv4_mapped is not None or ip.sixtofour is not None or ip.teredo is not None or ip in ipaddress.ip_network('64:ff9b::/96') or ip in ipaddress.ip_network('64:ff9b:1::/48')):
            raise ValueError("Dirección de transición")
        if str(ip) not in direcciones:
            direcciones.append(str(ip))
    if not direcciones:
        raise ValueError("No se resolvió el dominio")
    direcciones.sort(key=lambda s: ipaddress.ip_address(s).version)
    ruta = (u.path or "/") + ("?" + u.query if u.query else "")
    return host, direcciones, ruta


class ConexionPublica(http.client.HTTPSConnection):
    def __init__(self, host, ip, timeout):
        super().__init__(host, port=443, timeout=timeout, context=ssl.create_default_context())
        self.ip = ip

    def connect(self):
        # Se conecta a la IP ya comprobada; TLS sigue verificando el dominio original.
        s = socket.create_connection((self.ip, 443), self.timeout)
        try:
            self.sock = self._context.wrap_socket(s, server_hostname=self.host)
        except BaseException:
            s.close()
            raise


def descargar_pdf(url):
    limite = time.monotonic() + 35
    for _ in range(5):
        host, ips, ruta = destino(url)
        restante = limite - time.monotonic()
        if restante <= 0:
            raise TimeoutError("Tiempo agotado")
        conexion = None
        respuesta = None
        ultimo = None
        for ip in ips[:4]:
            conexion = ConexionPublica(host, ip, min(8, max(1, limite-time.monotonic())))
            try:
                conexion.request("GET", ruta, headers={"Accept": "application/pdf, application/octet-stream;q=0.9",
                                 "Accept-Encoding": "identity", "User-Agent": "Atlas-PDF/1.0 (lector local)"})
                respuesta = conexion.getresponse()
                break
            except (OSError, http.client.HTTPException) as exc:
                ultimo = exc
                conexion.close()
                if time.monotonic() >= limite:
                    break
        if respuesta is None:
            raise OSError("No se pudo conectar al servidor PDF") from ultimo
        try:
            if respuesta.status in REDIRECCIONES:
                ubicacion = respuesta.getheader("Location")
                if not ubicacion:
                    raise ValueError("Redirección inválida")
                url = urljoin(url, ubicacion)
                continue
            if respuesta.status != 200:
                raise OSError("La fuente no entregó un PDF público")
            tamano = respuesta.getheader("Content-Length")
            if tamano is not None and (not tamano.isdigit() or int(tamano) > MAX_PDF):
                raise ValueError("PDF demasiado grande")
            if respuesta.getheader("Content-Encoding", "identity").lower() not in ("identity", ""):
                raise ValueError("Compresión HTTP no admitida")
            cabecera = respuesta.read(1024)
            if b"%PDF-" not in cabecera:
                raise ValueError("La respuesta no es un PDF")
            partes = [cabecera]
            total = len(cabecera)
            while True:
                if time.monotonic() > limite:
                    raise TimeoutError("Tiempo agotado")
                bloque = respuesta.read(min(65536, MAX_PDF-total+1))
                if not bloque:
                    return b"".join(partes)
                total += len(bloque)
                if total > MAX_PDF:
                    raise ValueError("PDF demasiado grande")
                partes.append(bloque)
        except http.client.HTTPException as exc:
            raise OSError("Descarga PDF interrumpida") from exc
        finally:
            respuesta.close()
            conexion.close()
    raise ValueError("Demasiadas redirecciones")
