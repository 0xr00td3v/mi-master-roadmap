"""Prueba opcional del HTML generado con Playwright y Chromium."""
import argparse
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from shutil import which

from playwright.sync_api import sync_playwright, expect


@contextmanager
def endpoint():
    # Misma subruta que un sitio de proyecto en GitHub Pages.
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path.startswith("/pyodide/"):  # como estudio.py web: Python sin conexión
                f = Path(__file__).parent/"node_modules/pyodide"/self.path.removeprefix("/pyodide/")
                if not f.is_file():
                    return self.send_error(404)
                self.send_response(200)
                self.send_header("Content-Type", {".wasm": "application/wasm", ".zip": "application/zip",
                                                  ".json": "application/json"}.get(f.suffix, "text/javascript"))
                self.end_headers()
                self.wfile.write(f.read_bytes())
                return
            if self.path != "/mi-master-roadmap/":
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write((Path(__file__).parent/"dist/index.html").read_bytes())

        def log_message(self, *args):
            pass
    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/mi-master-roadmap/"
        finally:
            server.shutdown()
            thread.join()


def esperar(caja, texto, segundos=120):
    """Sin evaluar JavaScript: la política de seguridad de la página no permite eval."""
    import time
    fin = time.time() + segundos
    while time.time() < fin:
        if texto in caja.locator(".py-estado").inner_text():
            return
        time.sleep(0.3)
    raise AssertionError(f"no llegó «{texto}»: {caja.locator('.py-estado').inner_text()}")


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
        page.wait_for_timeout(250)

    # Portada: tres puertas, sin vocabulario técnico.
    visit()
    expect(page.locator(".puerta")).to_have_count(3)
    expect(page.locator(".puerta").first).to_contain_text("Empezar desde cero")
    portada = page.locator("main").inner_text().lower()
    for palabra in ("prerrequisito", "epistemolog", "correspondencia uno a uno", "abstracción", "firma"):
        assert palabra not in portada, palabra
    assert page.locator("textarea, [contenteditable=true]").count() == 0, "la web no edita fichas"
    check("portada")

    # Actividad 1 con teclado: emparejar, fallar, recibir ayuda y acertar en el segundo intento.
    page.locator(".puerta").first.click()
    expect(page.locator("main h1")).to_have_text("¿Alcanza una taza para cada persona?")
    for t in ("1", "2", "3"):
        page.focus(f".taza[data-t='{t}']")
        page.keyboard.press("Enter")
        page.focus(".persona:not([disabled])")
        page.keyboard.press("Enter")
    expect(page.locator(".parejas")).to_contain_text("Sin pareja: Leo")
    page.locator(".opcion", has_text="Nada").click()
    expect(page.locator("#respuesta")).to_contain_text("Todavía no")
    expect(page.locator(".opcion", has_text="Nada")).to_be_disabled()
    page.locator(".opcion", has_text="Una persona").focus()
    page.keyboard.press("Enter")
    expect(page.locator("#respuesta")).to_contain_text("correspondencia uno a uno")
    expect(page.locator(".solucion")).not_to_have_attribute("open", "")
    check("actividad")

    # Recarga y atrás conservan el lugar y lo resuelto.
    page.reload()
    page.wait_for_timeout(250)
    expect(page.locator("main h1")).to_have_text("¿Alcanza una taza para cada persona?")
    visit("-/empezar/11")
    expect(page.locator("main pre")).to_contain_text("print(personas - tazas)")
    page.go_back()
    page.wait_for_timeout(250)
    expect(page.locator("main h1")).to_have_text("¿Alcanza una taza para cada persona?")
    visit("")
    expect(page.locator(".puerta").first).to_contain_text("Seguir desde cero")

    # Ya sé algo: dos casos distintos para saltar; un fallo lleva al concepto concreto.
    visit("-/diagnostico")
    page.click("button.empezar-diag[data-id=representacion]")
    page.locator("#d-representacion .opcion", has_text="255").click()
    expect(page.locator("#d-representacion .diag-res")).to_contain_text("prueba otro caso")
    page.locator("#d-representacion .diag-res button").click()
    page.locator("#d-representacion .opcion", has_text="512").click()
    expect(page.locator("#d-representacion")).to_contain_text("Puedes saltar")
    page.click("button.empezar-diag[data-id=razonamiento]")
    page.locator("#d-razonamiento .opcion", has_text="Sí, es la misma").click()
    expect(page.locator("#d-razonamiento a[data-c=imp]")).to_be_visible()
    check("diagnostico")

    # Aprender algo concreto: una pregunta cotidiana y un término técnico llevan al mismo sitio.
    visit("-/aprender")
    page.fill("#meta-q", "cómo se guarda una foto")
    page.press("#meta-q", "Enter")
    expect(page.locator("#meta-res")).to_contain_text("¿Cómo guarda una foto mi celular?")
    page.fill("#meta-q", "píxel")
    page.press("#meta-q", "Enter")
    expect(page.locator("#meta-res a[data-c=pixel]").first).to_be_visible()
    page.locator("#meta-res a[data-c=pixel]").first.click()
    expect(page.locator("main h1")).to_contain_text("Píxel")
    expect(page.locator("main h1 .etiqueta")).to_have_text("Lección")

    # Transformer: elegir el modo de cálculo, bajar a una base y volver.
    visit("-/meta/transformer")
    expect(page.locator(".puerta")).to_have_count(4)
    page.locator(".puerta", has_text="Hacer el cálculo").click()
    expect(page.locator("ol.pasos li")).to_have_count(6)
    page.locator("ol.pasos a[data-c=softmax]").click()
    expect(page.locator(".regreso")).to_contain_text("Quiero entender un Transformer")
    page.locator(".regreso a.volver").click()
    expect(page.locator("main h1")).to_have_text("Quiero entender un Transformer")
    visit("-/antes/atencion")
    expect(page.locator(".bases-tabla")).to_contain_text("Producto escalar")
    expect(page.locator(".bases-tabla")).to_contain_text("Softmax")
    page.locator(".boton.primario").first.click()
    expect(page.locator(".regreso")).to_contain_text("Transformer")  # la pregunta original se conserva
    page.locator("#soltar").click()
    expect(page.locator(".regreso")).to_have_count(0)
    check("transformer")

    # Una lección tiene sus tres profundidades y sus fuentes; una pendiente no finge serlo.
    visit("atencion")
    for h in ("entender", "hacer", "profundizar", "fuentes"):
        expect(page.locator(f"main h2#{h}")).to_have_count(1)
    expect(page.locator("main")).to_contain_text("arXiv:1706.03762v7")
    visit("resolucion-de-imagen")
    expect(page.locator("main h1 .etiqueta")).to_have_text("Pendiente")
    expect(page.locator("main .callout-todo")).to_contain_text("todavía no tiene explicación propia")

    # Python en el navegador: las pruebas dicen qué falla, y una solución correcta las pasa todas.
    if not movil:
        visit("funcion-con-parametros")
        caja = page.locator(".py.ejercicio").first
        caja.locator(".py-run").click()
        esperar(caja, "pruebas")
        expect(caja.locator(".py-estado")).to_have_text("1 de 4 pruebas pasan")
        expect(caja.locator(".py-salida")).to_contain_text("sobran 3")
        caja.locator("textarea").fill("def sobran(grupo, disponibles):\n    return max(disponibles - grupo, 0)")
        caja.locator(".py-run").click()
        esperar(caja, "4 de 4")
        caja.locator("textarea").fill("while True:\n    pass")
        caja.locator(".py-run").click()
        esperar(caja, "Detenido", 20)
        check("python")

    # Rutas originales y catálogo.
    for route, title in (("logica", "Proposición"), ("algebra", "Ecuación"), ("numero", "Número natural")):
        visit(route)
        expect(page.locator("main h1")).to_contain_text(title)
    visit("-/areas")
    expect(page.locator("section.area")).to_have_count(9)
    expect(page.locator(".rama-area")).to_have_count(60)
    visit("-/m/3B")
    expect(page.locator(".ficha")).to_contain_text("al menos una de")
    visit("-/roadmap")
    expect(page.locator("section.nivel")).to_have_count(4)
    visit("-/grafo")
    expect(page.locator("canvas.grafo-global")).to_be_visible()
    visit("grafo")
    expect(page.locator("main h1")).to_contain_text("Grafo")
    expect(page.locator(".ficha")).to_contain_text("módulo")

    # En móvil el árbol se abre con su botón.
    if movil:
        expect(page.locator("#arbol")).to_be_hidden()
        page.click("#ver-arbol")
        expect(page.locator("#arbol")).to_be_visible()
    check("catalogo")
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
