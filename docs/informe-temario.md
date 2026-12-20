# Informe del temario · Ciberseguridad

Se cuentan los nodos del árbol, incluida la raíz. Las ramas y subtemas incluyen su nodo de cabecera. Las fuentes se cuentan por separado. El punto de partida es el commit `baddd98`.

| Indicador | Antes | Ahora |
| --- | ---: | ---: |
| Grupos | 9 | 11 |
| Áreas | 48 | 77 |
| Subtemas | 309 | 491 |
| Niveles | 1545 | 2455 |
| Conceptos | 3589 | 4603 |
| Temas | 5501 | 7638 |
| Profundidad desde la raíz | 10 | 10 |
| Niveles sin hijos | 1537 | 2172 |
| Niveles con menos de tres hijos | 1542 | 2177 |
| Subtemas con menos de 25 temas | 283 | 415 |
| Nodos con más de doce hijos | 231 | 224 |
| Conceptos directamente bajo subtema | 3038 | 2948 |
| Títulos de concepto en varias áreas | 79 | 88 |
| Fuentes | 221 | 294 |

## Distribución por unidad

| Unidad | Mínimo anterior / actual | Mediana anterior / actual | Máximo anterior / actual |
| --- | --- | --- | --- |
| grupo | 183 / 38 | 648 / 672 | 1118 / 1456 |
| area | 52 / 37 | 111.0 / 100 | 212 / 212 |
| subtema | 8 / 6 | 17 / 15 | 41 / 41 |

[Desglose completo por grupo, área y subtema](conteos.md) · [Matriz de cobertura y criterios de asignación](cobertura.md) · [Lenguajes y formatos](lenguajes.md).

## Decisiones y revisión pendiente

- 76 separa los sistemas geográficos, las proyecciones y la topología espacial de la generación de gráficos. La referencia técnica es OGC.
- 77 reúne las aplicaciones de MSC 90 sobre asignación, inventarios y rutas. El área 08 conserva los métodos numéricos de optimización.
- El área 51 conserva las once familias y líneas históricas solicitadas. Prima la lista explícita sobre el máximo genérico de diez subtemas.
- En 45, «Cuantificar sesgos en datos educativos» mezcla dominio de aplicación y fuente de datos. Revisar si se desea orientar la pregunta a sesgos de cohortes biológicas. Se mantiene su título.
- En 19, «Ruta crítica» se refiere al camino de mayor retardo de un circuito. Revisar la traducción heredada «Critical path method», habitual en gestión de proyectos.
- La cobertura por identificador incluye destinos propuestos por rama. Falta revisar las hojas una por una, las equivalencias exactas de títulos en inglés y el inventario exhaustivo de cursos por universidad. El objetivo de 25.000 a 35.000 exige completar el desarrollo temático.
- El validador actual compara títulos hermanos antes de aplicar un id explícito. Hace falta distinguir esos títulos o revisar el validador por separado si se desean homónimos. No se cambió el formato.

## Renombres e identificadores

Se conservan los identificadores originales de las 48 áreas y sus descendientes. Las tres excepciones de grupo corresponden a los cambios de título solicitados. El repositorio de partida solo incluía el README de notas. Para una bóveda privada, revisar posibles archivos asociados a estos identificadores.

- `ingenieria-infraestructura-y-datos` → `ingenieria-de-software-infraestructura-y-datos`
- `interaccion-y-graficos` → `interaccion-graficos-y-medios`
- `sociedad-e-investigacion` → `sociedad-informacion-e-investigacion`

## Coincidencias entre áreas

La lista distingue etiquetas idénticas de equivalencias semánticas. Las hojas compartidas conservan rutas locales y las ramas repetidas requieren revisar si la descomposición tiene una única sede.

| Concepto | Áreas | Tratamiento |
| --- | --- | --- |
| Abstracción | 01, 25 | Hoja en contextos distintos, revisar sinonimia |
| Algoritmo | 01, 10 | Hoja en contextos distintos, revisar sinonimia |
| Algoritmo de Euclides | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Ataque de canal lateral | 19, 29 | Hoja en contextos distintos, revisar sinonimia |
| Banco de pruebas de rendimiento | 19, 48 | Hoja en contextos distintos, revisar sinonimia |
| Base de datos vectorial | 23, 38 | Hoja en contextos distintos, revisar sinonimia |
| Bash | 10, 20 | Hoja en contextos distintos, revisar sinonimia |
| Bit | 09, 18 | Hoja en contextos distintos, revisar sinonimia |
| CORS | 27, 71 | Hoja en contextos distintos, revisar sinonimia |
| CUDA | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Canal confidencial | 69, 74 | Hoja en contextos distintos, revisar sinonimia |
| Canal de comunicación | 09, 67, 72 | Hoja en contextos distintos, revisar sinonimia |
| Circuito integrado | 01, 18 | Desarrollo en 18 y referencias locales |
| Coloreado de grafos | 13, 15 | Hoja en contextos distintos, revisar sinonimia |
| Comparar e intercambiar | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Compilación cruzada | 15, 42 | Hoja en contextos distintos, revisar sinonimia |
| Contraejemplo | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Control de versiones | 10, 25 | Desarrollo en 10 y referencias locales |
| Convolución | 35, 40 | Hoja en contextos distintos, revisar sinonimia |
| Coq | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Correspondencia de Curry-Howard | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Cuantización | 17, 38 | Desarrollo en 38 y referencias locales |
| Demostración matemática | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Desbordamiento de búfer | 11, 29 | Hoja en contextos distintos, revisar sinonimia |
| DevOps | 25, 28 | Hoja en contextos distintos, revisar sinonimia |
| Diseño de experimentos | 08, 48 | Hoja en contextos distintos, revisar sinonimia |
| Distribución uniforme | 07, 67 | Hoja en contextos distintos, revisar sinonimia |
| Enlazador | 11, 15 | Hoja en contextos distintos, revisar sinonimia |
| Entropía conjunta | 09, 67 | Hoja en contextos distintos, revisar sinonimia |
| Entropía cruzada | 09, 37 | Hoja en contextos distintos, revisar sinonimia |
| Estadística descriptiva | 07, 30 | Hoja en contextos distintos, revisar sinonimia |
| FPGA | 18, 19 | Hoja en contextos distintos, revisar sinonimia |
| Fotolitografía | 16, 18 | Hoja en contextos distintos, revisar sinonimia |
| Fragmentación | 20, 24 | Hoja en contextos distintos, revisar sinonimia |
| Función | 02, 10 | Revisar desarrollo múltiple |
| Función inyectiva | 02, 04 | Hoja en contextos distintos, revisar sinonimia |
| Función sobreyectiva | 02, 04 | Hoja en contextos distintos, revisar sinonimia |
| Fuzzing | 25, 29 | Hoja en contextos distintos, revisar sinonimia |
| Interfaz de línea de comandos | 10, 31 | Hoja en contextos distintos, revisar sinonimia |
| Invariante de bucle | 12, 26 | Hoja en contextos distintos, revisar sinonimia |
| JavaScript | 14, 27 | Desarrollo en 27 y referencias locales |
| Lean | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Make | 11, 25 | Hoja en contextos distintos, revisar sinonimia |
| Mapa de calor | 31, 45 | Hoja en contextos distintos, revisar sinonimia |
| Memoria flash | 19, 42 | Hoja en contextos distintos, revisar sinonimia |
| Multiplicadores de Lagrange | 05, 08 | Hoja en contextos distintos, revisar sinonimia |
| Navaja de Occam | 03, 34 | Hoja en contextos distintos, revisar sinonimia |
| Núcleo | 06, 20 | Hoja en contextos distintos, revisar sinonimia |
| Observabilidad | 25, 28, 43 | Hoja en contextos distintos, revisar sinonimia |
| Paginación | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| Pila de llamadas | 10, 19 | Hoja en contextos distintos, revisar sinonimia |
| Planificación de movimiento | 33, 43 | Hoja en contextos distintos, revisar sinonimia |
| Problema de la mochila | 12, 13 | Hoja en contextos distintos, revisar sinonimia |
| Programación dinámica | 12, 41 | Hoja en contextos distintos, revisar sinonimia |
| Programación estructurada | 10, 14 | Hoja en contextos distintos, revisar sinonimia |
| Programación orientada a eventos | 14, 27 | Hoja en contextos distintos, revisar sinonimia |
| Puerta NAND | 18, 19 | Desarrollo en 19 y referencias locales |
| Python | 10, 14 | Hoja en contextos distintos, revisar sinonimia |
| Red de distribución de contenidos | 22, 28 | Hoja en contextos distintos, revisar sinonimia |
| Regla de la cadena | 05, 35, 67 | Hoja en contextos distintos, revisar sinonimia |
| Resolutor recursivo | 22, 69 | Hoja en contextos distintos, revisar sinonimia |
| Retículo | 04, 26 | Hoja en contextos distintos, revisar sinonimia |
| SOAR | 33, 73 | Hoja en contextos distintos, revisar sinonimia |
| SQLite | 23, 27 | Hoja en contextos distintos, revisar sinonimia |
| Separación de dominios | 67, 69 | Hoja en contextos distintos, revisar sinonimia |
| Serie de Fourier | 05, 17 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo algorítmico | 39, 47 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo cognitivo | 03, 44 | Hoja en contextos distintos, revisar sinonimia |
| Shell de Unix | 10, 20 | Desarrollo en 20 y referencias locales |
| Sintaxis | 01, 14 | Hoja en contextos distintos, revisar sinonimia |
| Sistema autónomo | 22, 69 | Hoja en contextos distintos, revisar sinonimia |
| Superposición | 39, 46 | Hoja en contextos distintos, revisar sinonimia |
| TLS | 22, 29 | Hoja en contextos distintos, revisar sinonimia |
| Tabla de páginas | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| Teorema CAP | 23, 24 | Hoja en contextos distintos, revisar sinonimia |
| Teorema chino del resto | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Teoría de colas | 07, 22 | Hoja en contextos distintos, revisar sinonimia |
| Transformada rápida de Fourier | 12, 17 | Hoja en contextos distintos, revisar sinonimia |
| UTF-8 | 11, 37 | Hoja en contextos distintos, revisar sinonimia |
| Unicode | 11, 37 | Desarrollo en 37 y referencias locales |
| Uniones | 11, 23 | Hoja en contextos distintos, revisar sinonimia |
| Ventana deslizante | 12, 22 | Hoja en contextos distintos, revisar sinonimia |
| Visualización de datos | 30, 31 | Hoja en contextos distintos, revisar sinonimia |
| World Wide Web | 01, 27 | Hoja en contextos distintos, revisar sinonimia |
| cgroups | 20, 28 | Hoja en contextos distintos, revisar sinonimia |
| Ámbito | 10, 15 | Hoja en contextos distintos, revisar sinonimia |
| Árbol B | 12, 23 | Hoja en contextos distintos, revisar sinonimia |
| Épsilon de máquina | 08, 18 | Hoja en contextos distintos, revisar sinonimia |
