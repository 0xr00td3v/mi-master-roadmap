# Observatorio arXiv

[[Articulos.pdf|Imprimir fichas y ejercicio]] · [[Campus]] · [[Seminarios por área]] · [[Actualidad]] · [[Réplica y publicación]] · [[Del PDF a la ecuación]]

**Una entrada para hoy**. Abre [[Del PDF a la ecuación]]. Necesitas dos productos escalares y una calculadora para convertir una fórmula de un artículo en una predicción comprobable. Si algo te frena, vuelve a la unidad de base y deja anotada la ecuación y la duda exactas.

## De la materia a una lectura

[Portada](https://arxiv.org/) · [Taxonomía oficial](https://arxiv.org/category_taxonomy) · [Búsqueda avanzada](https://arxiv.org/search/advanced) · [Identificadores y versiones](https://info.arxiv.org/help/arxiv_identifier.html) · [API](https://info.arxiv.org/help/api/user-manual.html)

La tabla propone puertas de entrada a las ocho familias. Consulta la taxonomía para ver el listado completo y las definiciones oficiales. En cada taller, el enlace de categoría apunta a trabajos recientes y el de palabras clave busca en todo arXiv. La combinación de ambos filtros está disponible en la consulta a la API.

| Familia | Explora una categoría | Pregunta que puedes llevar al papel |
|---|---|---|
| Computación | [Sistemas](https://arxiv.org/list/cs.OS/recent), [arquitectura](https://arxiv.org/list/cs.AR/recent), [algoritmos](https://arxiv.org/list/cs.DS/recent), [lenguajes](https://arxiv.org/list/cs.PL/recent), [aprendizaje](https://arxiv.org/list/cs.LG/recent), [IA](https://arxiv.org/list/cs.AI/recent) | ¿Qué se mantiene fijo al medir tiempo o memoria? |
| Matemáticas | [Anillos y álgebras](https://arxiv.org/list/math.RA/recent), [numérico](https://arxiv.org/list/math.NA/recent), [combinatoria](https://arxiv.org/list/math.CO/recent), [probabilidad](https://arxiv.org/list/math.PR/recent) | ¿Qué hipótesis se necesita en cada paso de la prueba? |
| Física | [Simulación](https://arxiv.org/list/physics.comp-ph/recent), [cuántica](https://arxiv.org/list/quant-ph/recent), [astrofísica](https://arxiv.org/list/astro-ph/recent), [materia condensada](https://arxiv.org/list/cond-mat/recent) | ¿Qué unidades tiene el resultado y qué magnitud se conserva? |
| Ingeniería eléctrica y sistemas | [Señales](https://arxiv.org/list/eess.SP/recent), [imagen](https://arxiv.org/list/eess.IV/recent), [control](https://arxiv.org/list/eess.SY/recent) | ¿Qué ocurre si bajo a la mitad la frecuencia de muestreo? |
| Estadística | [Métodos](https://arxiv.org/list/stat.ME/recent), [teoría](https://arxiv.org/list/stat.TH/recent), [aprendizaje](https://arxiv.org/list/stat.ML/recent) | ¿Qué fuentes de variabilidad recoge el intervalo? |
| Economía | [Econometría](https://arxiv.org/list/econ.EM/recent), [teoría](https://arxiv.org/list/econ.TH/recent) | ¿Qué supuesto permite hablar de causalidad? |
| Finanzas cuantitativas | [Métodos numéricos](https://arxiv.org/list/q-fin.CP/recent), [riesgo](https://arxiv.org/list/q-fin.RM/recent) | ¿Se eligieron parámetros usando datos del futuro? |
| Biología cuantitativa | [Poblaciones](https://arxiv.org/list/q-bio.PE/recent), [neuronas y cognición](https://arxiv.org/list/q-bio.NC/recent) | ¿Qué representa cada eje y qué deja fuera el modelo? |

## Búsqueda desde la terminal

Desde la raíz ejecuta la primera orden para ver las 55 áreas del atlas con una categoría sugerida y una frase en inglés por área. Puedes cambiar estas asociaciones en campus/investigacion/temas.tsv y regenerar los talleres. Las áreas aún sin unidades se pueden explorar por este índice.

```bash
python3 estudio.py arxiv temas
python3 estudio.py arxiv buscar "virtual memory" --categoria cs.OS
python3 estudio.py arxiv buscar "numerical stability" --categoria math.NA --consultar
python3 estudio.py arxiv ficha https://arxiv.org/pdf/1706.03762v1
```

Solo --consultar envía la búsqueda. Solicita hasta cinco registros ordenados por fecha de envío y espera al menos tres segundos entre llamadas manuales. Si la red falla, conserva el enlace o busca la frase desde la web. Las búsquedas no descargan PDF. La red de preparación bloqueó la web y la API con 403. Las pruebas locales usan respuestas Atom simuladas. Las referencias siguientes son propuestas de lectura pendientes de verificar en la versión que elijas.

## Guardar sin perder la versión

1. Abre **Abstract**. Revisa autores, fecha, historial de versiones, categorías, comentarios, DOI y publicación asociada. Comprueba si existe una corrección o retirada. El depósito en arXiv no acredita revisión por pares. Si hay publicación posterior identifica qué versión estás citando.
2. Selecciona la versión que vas a leer. El sufijo v1 fija la primera. Un enlace sin sufijo puede apuntar mañana a una revisión distinta. Copia la referencia en Zotero y comprueba que coincidan autores y título.
3. Genera tu ficha. La primera orden escribe bajo aula/privado/arxiv y conserva el trabajo anterior. Si decides compartir la referencia, la segunda orden modifica [[Mis fuentes]] y [[Catálogo]]. Las fichas privadas quedan fuera de Git. Haz copia de seguridad.
4. Guarda el PDF autorizado en una carpeta externa. Para localizar una fórmula escoge una palabra de su párrafo. La extracción de texto puede cambiar la notación matemática. Verifica en el original el signo, exponentes, índices y página.

```bash
python3 estudio.py arxiv ficha 1706.03762v1 --titulo "Attention Is All You Need" --guardar
python3 estudio.py arxiv ficha 1706.03762v1 --titulo "Attention Is All You Need" --catalogo
python3 estudio.py pdf "scaled dot-product" ../Libros
```

## Lecturas para seis proyectos

Elige una sola fila. Un ejemplo pequeño comprueba una idea. Reserva la palabra reproducción para un experimento que mantenga datos, método, condiciones y métrica comparables.

| Lectura y PDF | Qué extraer | Experimento propio |
|---|---|---|
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [PDF](https://arxiv.org/pdf/1706.03762) | §3.2.1, producto escalar escalado | [[Del PDF a la ecuación]] y tabla de pesos con dos claves. |
| [Adam](https://arxiv.org/abs/1412.6980) · [PDF](https://arxiv.org/pdf/1412.6980) | Algoritmo 1 y corrección de sesgo | Calcula el primer paso con gradiente constante, con y sin corrección. Compara con [[El tamaño de un paso]]. |
| [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385) · [PDF](https://arxiv.org/pdf/1512.03385) | §3.2 y suma de caminos | Dibuja las dimensiones de entrada y salida. ¿Cuándo requiere proyección sumar los dos caminos? |
| [Finding Structure with Randomness](https://arxiv.org/abs/0909.4061) · [PDF](https://arxiv.org/pdf/0909.4061) | Proyección sobre una base de menor dimensión | Elige una matriz diagonal 3 × 3 y mide el residuo de proyectar sobre dos ejes. Contrasta otra base. |
| [MCMC using Hamiltonian dynamics](https://arxiv.org/abs/1206.1901) · [PDF](https://arxiv.org/pdf/1206.1901) | Integrador de salto de rana en simulación | Compara el error de energía de dos integradores para el mismo oscilador y tiempo final. [[14 · Física y simulación]]. |
| [FlashAttention](https://arxiv.org/abs/2205.14135) · [PDF](https://arxiv.org/pdf/2205.14135) | Tráfico entre niveles de memoria | Dibuja los bloques y cuenta lecturas de un ejemplo de juguete. Distingue operaciones aritméticas y transferencias. [[Def · Caché]]. |

## Semana de investigación

Importa actualidad/fuentes.opml en un lector RSS. Ya incluye 18 canales de arXiv. En [[Actualidad]] tienes una alternativa desde Python. Filtra una materia para empezar. Reserva un bloque en el plan con `python3 estudio.py semana 45,60,0,60,30,90,15 --curso "arXiv · atención"`.

- **Primer bloque**. Elige por pregunta. Lee título, resumen y una figura. Escribe qué resultado te sorprendería y qué base te falta.
- **Segundo bloque**. Reconstruye una ecuación o figura con las páginas 24 y 25 del [[Cuaderno.pdf]]. Usa el mismo identificador de versión en la carpeta física y en Zotero.
- **Tercer bloque**. Ejecuta una variante en un repositorio externo y documenta qué condiciones difieren. Aplica [[Réplica y publicación]].
- **Defensa**. Cierra el PDF. Explica durante dos minutos el problema, una hipótesis, el cálculo y una limitación. Si usas [[Tutor y NotebookLM]], pide que localice el supuesto que no justificaste y verifica la cita. Guarda minutos reales con sesion.
