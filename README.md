# Atlas · Ciencias de la Computación

Una biblioteca de investigación: el temario completo de una carrera de Ciencias de la Computación, desglosado como un árbol de directorios, desde los números y el transistor hasta la investigación. Atlas no explica nada. Ordena el campo, te dice dónde investigar cada tema y guarda lo que tú descubres.

## Cómo se estudia

Elige un tema del árbol y recórrelo en cinco pasos, escribiendo en tu nota de Obsidian:

1. **Observar.** Mira el fenómeno antes de la teoría: un diagrama, una demostración o algo en tu propio Linux.
2. **Cuestionar.** Escribe tus preguntas.
3. **Investigar.** Busca respuestas en las fuentes enlazadas (Wikipedia, arXiv, MIT OCW, libros abiertos) y anota cuáles usaste.
4. **Experimentar.** Compruébalo con tus manos: un programa, un circuito simulado o un cálculo en papel.
5. **Comprender.** Explícalo con tus palabras, sin mirar, y anota lo que todavía no sabes explicar.

## Comandos

```bash
python3 atlas.py web                 # la biblioteca en http://127.0.0.1:4321/
python3 atlas.py tree                # el árbol completo, como `tree` en Unix
python3 atlas.py tree "Unidad central de procesamiento" -L 2
python3 atlas.py validar             # comprueba el temario
python3 atlas.py construir           # web/dist/index.html, un archivo suelto
```

La web necesita Node.js 22+ la primera vez, para instalar sus dos dependencias. Abre esta carpeta en Obsidian como bóveda: tus notas van en `notas/`.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `temario/NN-rama.md` | Una rama por archivo, como lista anidada: `- Título en español \| English title` |
| `notas/<id>.md` | Tus notas, una por tema, con las cinco secciones |
| `atlas.py` | Valida el temario, imprime el árbol y sirve la web |
| `web/` | La web, al estilo de la documentación del kernel de Linux |

Para ampliar el temario, edita los archivos de `temario/`: dos espacios por nivel y el nombre en inglés tras `|`, que sirve para buscar las fuentes. Si dos temas comparten título, añade al final un id propio, por ejemplo `{puerta-nand-digital}`. Después ejecuta `python3 atlas.py validar`.

La versión anterior, con lecciones, actividades y el inventario Atlas 3, se conserva en la rama `feature/HU-archivo-atlas-cursos-01`.

Tux, el pingüino, es obra de Larry Ewing, creado con The GIMP.
