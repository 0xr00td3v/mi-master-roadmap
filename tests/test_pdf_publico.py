import io
import socket
import unittest
from unittest.mock import patch, MagicMock

from pdf_publico import destino, descargar_pdf


def dns(*ips):
    return [(socket.AF_INET6 if ":" in ip else socket.AF_INET,
             socket.SOCK_STREAM, 6, "", (ip, 443)) for ip in ips]


class PDFPublicoTest(unittest.TestCase):
    def test_solo_https_y_dns_publico(self):
        with patch("pdf_publico.socket.getaddrinfo", return_value=dns("93.184.216.34")):
            self.assertEqual(destino("https://example.org/libro.pdf?p=1"), ("example.org", ["93.184.216.34"], "/libro.pdf?p=1"))
            for url in ("http://example.org/libro.pdf", "https://user@example.org/a", "https://example.org:444/a", "https://localhost/a"):
                with self.assertRaises(ValueError):
                    destino(url)
        for ip in ("127.0.0.1", "10.1.1.1", "169.254.169.254", "::1", "fd00::1", "::ffff:127.0.0.1"):
            with patch("pdf_publico.socket.getaddrinfo", return_value=dns("93.184.216.34", ip)):
                with self.assertRaises(ValueError):
                    destino("https://example.org/a")

    def respuesta(self, body, status=200, headers=None):
        r = MagicMock()
        r.status = status
        r.getheader.side_effect = lambda key, default=None: (headers or {}).get(key, default)
        r.read.side_effect = io.BytesIO(body).read
        return r

    @patch("pdf_publico.ConexionPublica")
    @patch("pdf_publico.socket.getaddrinfo", return_value=dns("93.184.216.34"))
    def test_firma_y_limite(self, _dns, con):
        body = b"%PDF-1.7\ncontenido"
        con.return_value.getresponse.return_value = self.respuesta(body)
        self.assertEqual(descargar_pdf("https://example.org/a"), body)
        con.return_value.getresponse.return_value = self.respuesta(b"<html>error</html>")
        with self.assertRaises(ValueError):
            descargar_pdf("https://example.org/a")
        con.return_value.getresponse.return_value = self.respuesta(body, headers={"Content-Length": "999999999"})
        with self.assertRaises(ValueError):
            descargar_pdf("https://example.org/a")

    @patch("pdf_publico.ConexionPublica")
    @patch("pdf_publico.socket.getaddrinfo", side_effect=[dns("93.184.216.34"), dns("127.0.0.1")])
    def test_redireccion_vuelve_a_validar_dns(self, _dns, con):
        con.return_value.getresponse.return_value = self.respuesta(b"", 302, {"Location": "https://privado.example/a"})
        with self.assertRaises(ValueError):
            descargar_pdf("https://example.org/a")
        self.assertEqual(con.call_count, 1)
