"""Comprueba una copia local sin reescribir el trabajo del estudiante."""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)/"boveda"
        shutil.copytree(ROOT, root, ignore=shutil.ignore_patterns(
            ".git", ".obsidian", "__pycache__", "privado", "avance.json", ".venv", "node_modules", "dist", ".build-*"))

        def run(*args):
            print("→", *args, flush=True)
            result = subprocess.run([sys.executable, "-B", *args], cwd=root)
            if result.returncode:
                raise SystemExit(result.returncode)

        run("-m", "unittest", "-q")
        run("estudio.py", "validar")
        run("sistema/motor/roadmap.py", "--check")
        run("sistema/motor/validar.py")
        run("sistema/talleres.py")
        for file in [*root.glob("roadmap/**/*.md"), root/"campus/Seminarios por área.md",
                     root/"aula/capas/Atlas por capas.md", root/"campus/Capas.html"]:
            relative = file.relative_to(root)
            if file.read_bytes() != (ROOT/relative).read_bytes():
                raise SystemExit(f"Regenera los talleres. Hay diferencias en {relative}")
        print("Comprobaciones locales terminadas. Las URL externas se revisan por separado.")


if __name__ == "__main__":
    check()
