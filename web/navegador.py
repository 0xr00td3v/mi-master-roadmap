"""Prueba opcional del HTML generado con Playwright y Chromium."""
import argparse
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import threading
from shutil import which

from playwright.sync_api import sync_playwright, expect


@contextmanager
def endpoint():
    # Misma subruta que un sitio de proyecto en GitHub Pages.
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != "/mi-master-roadmap/":
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write((Path(__file__).parent/"dist/index.html").read_bytes())

        def log_message(self, *args):
            pass
    with HTTPServer(("127.0.0.1", 0), Handler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/mi-master-roadmap/"
        finally:
            server.shutdown()
            thread.join()


def test_width(browser, width, base, captures):
    page = browser.new_page(viewport={"width": width, "height": 900})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: m.type == "error" and errors.append(m.text))
    movil = width < 760

    def check(name):
        assert not errors, errors
        if captures:
            page.screenshot(path=captures/f"{width}-{name}.png")

    def visit(route=""):
        page.goto(base + "#/" + route)
        page.wait_for_timeout(300)

    # Portada: un solo roadmap, de cero hacia arriba.
    visit()
    expect(page.locator("main h1")).to_have_text("Roadmap")
    expect(page.locator("table.rama").first).to_contain_text("Objeto")
    assert page.locator("table.rama").count() >= 10
    assert page.locator("textarea, [contenteditable=true], input[type=checkbox]").count() == 0, "la web es de solo lectura"
    check("roadmap")

    # El árbol abre un concepto en sus bases.
    if movil:
        expect(page.locator("#arbol")).to_be_hidden()
        page.click("#ver-arbol")
    page.locator("#arbol .nodo:has(a[data-c=identidad]) button.abre").first.click()
    expect(page.locator("#arbol a[data-c=propiedad]")).to_have_count(2)
    page.locator("#arbol a[data-c=identidad]").first.click()
    expect(page.locator("main h1")).to_have_text("Identidad")
    check("arbol")

    # Ficha con resumen citado, fuentes, bases y grafo local.
    visit("puntero")
    expect(page.locator("main h1")).to_have_text("Puntero")
    expect(page.locator("main .callout-abstract")).to_contain_text("[2]")
    expect(page.locator("main h2#fuentes + ol")).to_contain_text("Wikipedia")
    expect(page.locator(".ficha")).to_contain_text("Dirección de memoria")
    expect(page.locator("#margen")).to_contain_text("Lista enlazada")
    assert page.locator("#margen canvas.lienzo").bounding_box()["height"] > 100
    expect(page.locator("main")).not_to_contain_text("Mis notas")
    expect(page.locator("main")).to_contain_text("Investigar")
    check("ficha")

    # Búsqueda con teclado.
    page.fill("#q", "deriv")
    page.press("#q", "Enter")
    expect(page.locator("main h1")).to_have_text("Derivada")

    # Grafo global: no choca con el concepto «Grafo».
    visit("-/grafo")
    expect(page.locator("main h1")).to_have_text("Grafo")
    expect(page.locator("canvas.grafo-global")).to_be_visible()
    visit("grafo")
    expect(page.locator(".ficha")).to_contain_text("Matemáticas discretas")
    visit("-/indice")
    expect(page.locator(".indice a")).to_have_count(len(page.evaluate("Object.keys(JSON.parse(document.getElementById('datos').textContent).conceptos)")))
    check("grafo")
    page.close()
    print(f"✓ {width} px", flush=True)


if __name__=="__main__":
    args=argparse.ArgumentParser()
    args.add_argument("--capturas",type=Path)
    config=args.parse_args()
    if config.capturas:
        config.capturas.mkdir(parents=True,exist_ok=True)
    with endpoint() as base,sync_playwright() as api:
        browser=api.chromium.launch(executable_path=which("chromium"))
        for width in (1360,390):
            test_width(browser,width,base,config.capturas)
        browser.close()
