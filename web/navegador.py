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
    page=browser.new_page(viewport={"width":width, "height":900})
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:160]) if m.type=="error" else None)
    page.set_default_timeout(4800)
    def visit(view):
        page.goto(base+"#/"+view)
        page.wait_for_timeout(150)
        assert not errors,errors
    def check(suffix):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(suffix,width)
        assert not errors,errors
        if captures:
            page.screenshot(path=str(captures/f"{width}-{suffix}.png"))
    def search(text):
        page.click("#open-search")
        page.fill("#q",text)
        page.press("#q","Enter")
    visit("idea-derivada")
    expect(page.locator("h1")).to_have_text("Derivada")
    page.evaluate("document.fonts.ready")
    check("derivada")
    assert page.locator(".legend").bounding_box()["height"]<75
    assert page.locator(".katex-display").count()>=2
    page.locator("input[type=range]").fill("-1")
    expect(page.locator("output")).to_contain_text("−2")
    page.click("#theme")
    assert page.evaluate("getComputedStyle(document.body).backgroundColor")=="rgb(0, 0, 0)"
    check("oscuro")
    page.click("[data-action=bookmark]")
    if width>760:
        page.click('.minimap a[href="#/idea-limite"]')
    else:
        page.click('#prose a[href="#/idea-limite"]')
    expect(page.locator("h1")).to_have_text("Límite")
    page.locator("input[type=range]").fill("0.5")
    check("limite")
    page.click("[data-action=volver]")
    expect(page.locator("h1")).to_have_text("Derivada")
    expect(page.locator('input[type=range]')).to_have_value('-1')
    page.click("#theme")
    if width>760:
        page.hover('#prose a[href="#/idea-funcion"]')
        expect(page.locator('#peek')).to_be_visible()
        page.mouse.move(0,0)
        page.click("header [data-action=notebook]")
        page.click("[data-action=pin]")
        page.click('#prose a[href="#/idea-funcion"]')
        expect(page.locator("h1")).to_have_text("Función")
        expect(page.locator("#pad h3")).to_have_text("Derivada")
        page.click("[data-action=closepad]")
        page.go_back()
        expect(page.locator("h1")).to_have_text("Derivada")
    page.click("header [data-action=notebook]")
    page.fill("#editor","Mi prueba privada $x^2$ y [[Def · Función]]")
    page.select_option("#template","Mapa mental")
    page.click("[data-action=preview]")
    expect(page.locator("#preview .network")).to_have_count(1)
    expect(page.locator("#preview .katex")).to_have_count(1)
    check("apunte")
    page.click("[data-action=closepad]")
    page.reload()
    page.click("header [data-action=notebook]")
    assert "Mi prueba privada" in page.input_value("#editor")
    page.select_option('#pad-progress','dominado')
    page.click("[data-action=closepad]")
    with page.expect_download() as download:
        visit("apuntes")
        page.click("[data-action=backup]")
    assert "Mi prueba privada" in download.value.path().read_text()
    search("MEL-01.t04")
    expect(page.locator("h1")).to_have_text("Números y operaciones")
    expect(page.locator("#t04")).to_be_in_viewport()
    check("tema")
    search("Cómo contrastar un modelo")
    expect(page.locator('[data-plot=pendulo]')).to_have_count(1)
    page.locator('[data-plot=pendulo] input').fill("4")
    expect(page.locator("output")).to_contain_text("4,01")
    visit("grafo/derivada")
    check("grafo")
    page.click('[data-zoom="1.3"]')
    page.select_option("#graphmode","global")
    expect(page.locator("#stage a")).to_have_count(len(list((Path(__file__).parents[1]/"conceptos").glob("*.md"))))
    check("global")
    page.select_option("#graphmode","areas")
    expect(page.locator("#stage a")).to_have_count(55)
    page.select_option("#graphmode","base")
    page.click('#stage a[href="#/idea-limite"]')
    expect(page.locator("h1")).to_have_text("Límite")
    for view in ("conceptos","rutas","ruta-fundamentos","plan/derivada","biblioteca","mapas",
                 "laboratorios","estudio","apuntes","nota-antes-de-programar","nota-campus","archivo/Capas.pdf"):
        visit(view)
        check(view.split('/')[0])
    visit("portada")
    check("inicio")
    page.fill("#consulta","derivada")
    page.press("#q","Enter")
    expect(page.locator("h1")).to_have_text("Derivada")
    page.select_option("#nivel","Difícil")
    page.click(".listas summary")
    page.fill("#nueva input[required]","Repaso <uno>")
    page.click("#nueva button")
    page.reload()
    expect(page.locator("#nivel")).to_have_value("Difícil")
    expect(page.locator("[data-list]")).to_be_checked()
    page.locator(".lecturas summary").last.click()
    expect(page.locator(".fuentes a[href*='arxiv.org/search']")).to_be_visible()
    page.click('.minimap a[href="#/idea-limite"]')
    expect(page.locator("h1")).to_have_text("Límite")
    visit("own-mel-01")
    page.locator(".block-id + input").first.check()
    expect(page.locator(".barra .meter")).to_contain_text("1/")
    page.click(".barra a.btn")
    expect(page.locator(".curso")).to_contain_text("Paso 2 de")
    check("curso")
    page.click("#aprobar")
    expect(page.locator(".curso")).to_contain_text("Paso 3 de")
    visit("portada")
    page.click(".retomar a")
    expect(page.locator(".curso")).to_contain_text("Paso 3 de")
    page.click("#repetir")
    expect(page.locator("main")).to_contain_text("Repaso <uno>")
    visit("ruta-fundamentos")
    check("progreso")
    expect(page.locator(".barra .meter")).to_contain_text("2/")
    visit("plan/derivada")
    page.click('a[href^="#/curso/bases-derivada/"]')
    expect(page.locator(".curso")).to_contain_text("Fundamentos de Derivada")
    page.click(".curso details > summary >> nth=0")
    page.click(".curso details > summary >> text=Ponlo")
    page.click("header [data-action=notebook]")
    expect(page.locator("#pad h3")).to_have_text(page.locator("main h1").inner_text())
    visit("portada")
    page.click('.diario a[href="#/programa"]')
    expect(page.locator(".programa details:has(summary .meter)")).to_have_count(8)
    check("programa")
    page.locator('.programa a[href="#/idea-objeto"]').first.click()
    page.click("[data-evidence=objeto]")
    page.fill("#evidence textarea","Cuaderno p. 7, distingo edición y copia")
    page.check("#evidence input")
    page.click("#evidence button")
    expect(page.locator(".diario h2")).to_contain_text("Propiedad")
    page.reload()
    expect(page.locator(".diario h2")).to_contain_text("Propiedad")
    check("hoy")
    visit("estudio")
    expect(page.locator("main")).to_contain_text("Cuaderno p. 7")
    page.close()
    print(f"✓ {width} px",flush=True)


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
