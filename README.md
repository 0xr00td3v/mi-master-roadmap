# Biblioteca de investigación de Ciencias de la Computación

Una biblioteca de investigación: el temario completo de una carrera de Ciencias de la Computación, desglosado como un árbol de directorios, desde los números y el transistor hasta la investigación. Son 11 grupos, 77 áreas y 491 subtemas. Cada subtema sube por cinco niveles (básico, intermedio, avanzado, especialización e investigación) y se desglosa en conceptos: 18.806 temas en total, con 550 fuentes. La biblioteca no explica nada. Ordena el campo, te dice dónde investigar cada tema y guarda lo que tú descubres.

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
python3 atlas.py tree 19 -L 2           # un área por su número
python3 atlas.py tree CPU --hasta 2     # solo los niveles 1 y 2 de estudio
python3 atlas.py validar             # comprueba el temario
python3 atlas.py construir           # web/dist/index.html, un archivo suelto
```

La web necesita Node.js 22+ la primera vez, para instalar sus dos dependencias. Abre esta carpeta en Obsidian como bóveda: tus notas van en `notas/`.

## Cobertura y trazabilidad

Consulta la [matriz de cobertura](docs/cobertura.md), la [guía de Stanford](docs/stanford.md), el [índice de lenguajes y formatos](docs/lenguajes.md) y el [informe del temario](docs/informe-temario.md).

## Estructura

| Ruta | Qué contiene |
|---|---|
| `temario/<grupo>/<NN-área>.md` | Un área por archivo: cabecera con base recomendada, prueba de dominio y materiales; después, la lista de subtemas, sus niveles y sus conceptos |
| `temario/_itinerario.md` | Niveles, proyectos integradores, rutas de profundización y referencias |
| `temario/_fuentes.md` | Las 550 fuentes numeradas que citan las áreas |
| `notas/<id>.md` | Tus notas, una por tema, con las cinco secciones |
| `atlas.py` | Valida el temario, imprime el árbol y sirve la web |
| `web/` | La web, al estilo de la documentación del kernel de Linux |

Un área se escribe así (dos espacios por nivel, el nombre en inglés tras `|`):

```markdown
---
area: 19
base: 11, 18
prueba: Traza una carga de memoria desde la instrucción hasta la RAM…
materiales: 45, 93
---
# Arquitectura y microarquitectura | Computer architecture and microarchitecture

- CPU | Central processing unit
  - 1 · Contador y registros | Program counter and registers
  - 2 · Búsqueda y decodificación | Instruction fetch and decode
  - Ruta de datos | Datapath
    - Unidad aritmético-lógica | Arithmetic logic unit
```

Las líneas `1 · …` a `5 · …` son los niveles de estudio y van justo debajo del subtema. Lo demás son conceptos, a cualquier profundidad. Si dos temas comparten título bajo el mismo padre, añade al final un id propio, por ejemplo `{puerta-nand-digital}`. Después ejecuta `python3 atlas.py validar`.

La versión anterior, con lecciones, actividades y el inventario Atlas 3, se conserva en la rama `feature/HU-archivo-atlas-cursos-01`.

Tux, el pingüino, es obra de Larry Ewing, creado con The GIMP.
