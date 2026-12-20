# Informe del temario · Tecnología y personas

Se cuentan los nodos del árbol, incluida la raíz. Las ramas y subtemas incluyen su nodo de cabecera. Las fuentes se cuentan por separado. El punto de partida es el commit `baddd98`.

| Indicador | Antes | Ahora |
| --- | ---: | ---: |
| Grupos | 9 | 11 |
| Áreas | 48 | 77 |
| Subtemas | 309 | 491 |
| Niveles | 1545 | 2455 |
| Conceptos | 3589 | 22141 |
| Temas | 5501 | 25176 |
| Profundidad desde la raíz | 10 | 11 |
| Niveles sin hijos | 1537 | 0 |
| Niveles con menos de tres hijos | 1542 | 0 |
| Subtemas con menos de 25 temas | 283 | 4 |
| Nodos con más de doce hijos | 231 | 0 |
| Conceptos directamente bajo subtema | 3038 | 0 |
| Títulos de concepto en varias áreas | 79 | 367 |
| Fuentes | 221 | 546 |

## Distribución por unidad

| Unidad | Mínimo anterior / actual | Mediana anterior / actual | Máximo anterior / actual |
| --- | --- | --- | --- |
| grupo | 183 / 594 | 648 / 2055 | 1118 / 4317 |
| area | 52 / 150 | 111.0 / 308 | 212 / 599 |
| subtema | 8 / 21 | 17 / 34 | 41 / 361 |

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
| A | 16, 22, 43 | Hoja en contextos distintos, revisar sinonimia |
| AAPCS64 | 11, 51 | Hoja en contextos distintos, revisar sinonimia |
| AC-3 | 33, 77 | Hoja en contextos distintos, revisar sinonimia |
| ACK | 22, 42 | Hoja en contextos distintos, revisar sinonimia |
| ACT-R | 33, 44 | Hoja en contextos distintos, revisar sinonimia |
| AND | 19, 56 | Hoja en contextos distintos, revisar sinonimia |
| ARM | 19, 51 | Desarrollo en 51 y referencias locales |
| Abstracción | 01, 25 | Hoja en contextos distintos, revisar sinonimia |
| Acceso de emergencia | 66, 68 | Hoja en contextos distintos, revisar sinonimia |
| Acción correctiva | 29, 57 | Hoja en contextos distintos, revisar sinonimia |
| Acoplamiento bibliográfico | 48, 64 | Hoja en contextos distintos, revisar sinonimia |
| Active | 20, 22 | Hoja en contextos distintos, revisar sinonimia |
| Acuerdo uniforme | 24, 70 | Hoja en contextos distintos, revisar sinonimia |
| Ada Lovelace | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| AdamW | 35, 38 | Hoja en contextos distintos, revisar sinonimia |
| Alan Turing | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| Alfabeto | 01, 13 | Hoja en contextos distintos, revisar sinonimia |
| Algoritmo | 01, 10 | Hoja en contextos distintos, revisar sinonimia |
| Algoritmo de Euclides | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Almacenamiento y reenvío | 42, 66 | Hoja en contextos distintos, revisar sinonimia |
| Anisotropía | 37, 76 | Hoja en contextos distintos, revisar sinonimia |
| Análisis de alias | 15, 26 | Desarrollo en 15 y referencias locales |
| Análisis de causa raíz | 57, 73 | Hoja en contextos distintos, revisar sinonimia |
| Análisis de sensibilidad | 30, 48 | Hoja en contextos distintos, revisar sinonimia |
| Análisis dimensional | 02, 16 | Hoja en contextos distintos, revisar sinonimia |
| Aprendizaje por imitación | 39, 41 | Hoja en contextos distintos, revisar sinonimia |
| Archivo de bloqueo | 25, 48 | Hoja en contextos distintos, revisar sinonimia |
| Arranque en frío | 36, 48 | Hoja en contextos distintos, revisar sinonimia |
| Asignación aleatoria | 07, 48 | Hoja en contextos distintos, revisar sinonimia |
| Asociatividad | 04, 19 | Hoja en contextos distintos, revisar sinonimia |
| Ataque de canal lateral | 19, 29 | Hoja en contextos distintos, revisar sinonimia |
| Avro | 24, 30 | Hoja en contextos distintos, revisar sinonimia |
| B | 19, 43 | Hoja en contextos distintos, revisar sinonimia |
| BF16 | 19, 38 | Hoja en contextos distintos, revisar sinonimia |
| BLAS | 21, 51 | Hoja en contextos distintos, revisar sinonimia |
| Banco de pruebas de rendimiento | 19, 48 | Hoja en contextos distintos, revisar sinonimia |
| Barras de error | 31, 48 | Hoja en contextos distintos, revisar sinonimia |
| Base de datos vectorial | 23, 38 | Hoja en contextos distintos, revisar sinonimia |
| Bash | 10, 20, 51 | Desarrollo en 51 y referencias locales |
| Bit | 09, 18 | Hoja en contextos distintos, revisar sinonimia |
| Bloqueo de cardán | 32, 43 | Hoja en contextos distintos, revisar sinonimia |
| BroadcastChannel | 27, 61 | Hoja en contextos distintos, revisar sinonimia |
| C | 11, 43, 51 | Desarrollo en 51 y referencias locales |
| CDCL | 03, 33 | Hoja en contextos distintos, revisar sinonimia |
| CLS | 27, 37 | Hoja en contextos distintos, revisar sinonimia |
| CMP | 19, 53 | Hoja en contextos distintos, revisar sinonimia |
| CMake | 10, 25 | Desarrollo en 10 y referencias locales |
| CONNECT | 22, 42 | Hoja en contextos distintos, revisar sinonimia |
| CORS | 27, 71 | Hoja en contextos distintos, revisar sinonimia |
| CPython | 10, 15 | Hoja en contextos distintos, revisar sinonimia |
| CRF | 36, 60 | Hoja en contextos distintos, revisar sinonimia |
| CUDA | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Canal confidencial | 69, 74 | Hoja en contextos distintos, revisar sinonimia |
| Canal de comunicación | 09, 67, 72 | Hoja en contextos distintos, revisar sinonimia |
| Carga cognitiva | 44, 47 | Hoja en contextos distintos, revisar sinonimia |
| Charles Babbage | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| Ciclo hamiltoniano | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Cinemática inversa | 32, 43 | Hoja en contextos distintos, revisar sinonimia |
| Circuito integrado | 01, 18 | Desarrollo en 18 y referencias locales |
| Clang | 11, 15 | Hoja en contextos distintos, revisar sinonimia |
| Claude Shannon | 09, 75 | Hoja en contextos distintos, revisar sinonimia |
| Cláusula de Horn | 03, 51 | Hoja en contextos distintos, revisar sinonimia |
| Coloreado de grafos | 13, 15 | Hoja en contextos distintos, revisar sinonimia |
| Comparar e intercambiar | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Compatibilidad electromagnética | 58, 69 | Hoja en contextos distintos, revisar sinonimia |
| Competencia profesional | 47, 57 | Hoja en contextos distintos, revisar sinonimia |
| Compilación cruzada | 15, 42 | Hoja en contextos distintos, revisar sinonimia |
| Comunidad de práctica | 47, 59 | Hoja en contextos distintos, revisar sinonimia |
| Constante | 02, 12 | Hoja en contextos distintos, revisar sinonimia |
| Contenedor | 25, 28 | Hoja en contextos distintos, revisar sinonimia |
| Contrabalanceo | 31, 47 | Hoja en contextos distintos, revisar sinonimia |
| Contraejemplo | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Contraejemplo mínimo | 12, 48 | Hoja en contextos distintos, revisar sinonimia |
| Control de versiones | 10, 25 | Desarrollo en 10 y referencias locales |
| Control positivo | 03, 46 | Hoja en contextos distintos, revisar sinonimia |
| Controlabilidad | 43, 56 | Hoja en contextos distintos, revisar sinonimia |
| Convolución | 35, 40 | Hoja en contextos distintos, revisar sinonimia |
| Cookie de sesión | 27, 68 | Hoja en contextos distintos, revisar sinonimia |
| Coq | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Correspondencia de Curry-Howard | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Coste unitario | 12, 28 | Hoja en contextos distintos, revisar sinonimia |
| Criterio de salida | 58, 71 | Hoja en contextos distintos, revisar sinonimia |
| Cuantización | 17, 38 | Desarrollo en 38 y referencias locales |
| CycloneDX | 28, 71 | Hoja en contextos distintos, revisar sinonimia |
| Cámara de eco | 47, 61 | Hoja en contextos distintos, revisar sinonimia |
| Código Gray | 17, 18 | Hoja en contextos distintos, revisar sinonimia |
| D | 18, 20, 43 | Hoja en contextos distintos, revisar sinonimia |
| D* Lite | 33, 43 | Hoja en contextos distintos, revisar sinonimia |
| DPLL | 03, 33 | Hoja en contextos distintos, revisar sinonimia |
| Datalog | 33, 51 | Desarrollo en 51 y referencias locales |
| Decodificación | 18, 19 | Hoja en contextos distintos, revisar sinonimia |
| Demostración matemática | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Dependencia funcional | 23, 58 | Hoja en contextos distintos, revisar sinonimia |
| Dependencia transitiva | 23, 25, 71 | Hoja en contextos distintos, revisar sinonimia |
| Desbordamiento de búfer | 11, 29 | Hoja en contextos distintos, revisar sinonimia |
| Desfase de reloj | 18, 73 | Hoja en contextos distintos, revisar sinonimia |
| Desigualdad de Hoeffding | 07, 34 | Hoja en contextos distintos, revisar sinonimia |
| DevOps | 25, 28 | Hoja en contextos distintos, revisar sinonimia |
| Diagrama de Bode | 16, 43 | Hoja en contextos distintos, revisar sinonimia |
| Difusión de innovaciones | 59, 66 | Hoja en contextos distintos, revisar sinonimia |
| Dilema del prisionero | 41, 52 | Hoja en contextos distintos, revisar sinonimia |
| Diseño de experimentos | 08, 48 | Hoja en contextos distintos, revisar sinonimia |
| Diseño factorial | 08, 48 | Hoja en contextos distintos, revisar sinonimia |
| Distancia euclídea | 02, 06 | Hoja en contextos distintos, revisar sinonimia |
| Distribución conjunta | 07, 67 | Hoja en contextos distintos, revisar sinonimia |
| Distribución uniforme | 07, 67 | Hoja en contextos distintos, revisar sinonimia |
| ECE | 22, 37 | Hoja en contextos distintos, revisar sinonimia |
| EDSAC | 01, 19 | Hoja en contextos distintos, revisar sinonimia |
| EDVAC | 19, 75 | Hoja en contextos distintos, revisar sinonimia |
| ENIAC | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| Elasticidad | 02, 28 | Hoja en contextos distintos, revisar sinonimia |
| Enlazador | 11, 15 | Hoja en contextos distintos, revisar sinonimia |
| Entropía conjunta | 09, 67 | Hoja en contextos distintos, revisar sinonimia |
| Entropía cruzada | 09, 37 | Hoja en contextos distintos, revisar sinonimia |
| Erlang | 14, 51 | Desarrollo en 51 y referencias locales |
| Error cuadrático medio | 07, 34 | Hoja en contextos distintos, revisar sinonimia |
| Error de omisión | 24, 36 | Hoja en contextos distintos, revisar sinonimia |
| Escalado de Dennard | 16, 19 | Hoja en contextos distintos, revisar sinonimia |
| Escenario de pérdida | 56, 74 | Hoja en contextos distintos, revisar sinonimia |
| Esquema explícito | 30, 63 | Hoja en contextos distintos, revisar sinonimia |
| Estabilidad de Lyapunov | 05, 43 | Hoja en contextos distintos, revisar sinonimia |
| Estado de creencia | 33, 41 | Hoja en contextos distintos, revisar sinonimia |
| Estado de proceso | 20, 73 | Desarrollo en 20 y referencias locales |
| Estadística descriptiva | 07, 30 | Hoja en contextos distintos, revisar sinonimia |
| Event | 27, 55 | Hoja en contextos distintos, revisar sinonimia |
| Evidencia negativa | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Expresiones regulares | 10, 51 | Desarrollo en 51 y referencias locales |
| FCFS | 20, 77 | Hoja en contextos distintos, revisar sinonimia |
| FETCH | 22, 23 | Hoja en contextos distintos, revisar sinonimia |
| FIFO | 19, 55 | Hoja en contextos distintos, revisar sinonimia |
| FP8 | 19, 38 | Hoja en contextos distintos, revisar sinonimia |
| FPGA | 18, 19 | Hoja en contextos distintos, revisar sinonimia |
| Falsa aceptación | 39, 68 | Hoja en contextos distintos, revisar sinonimia |
| Falso rechazo | 39, 68 | Hoja en contextos distintos, revisar sinonimia |
| Forma canónica | 14, 18 | Hoja en contextos distintos, revisar sinonimia |
| Fotolitografía | 16, 18 | Hoja en contextos distintos, revisar sinonimia |
| Fragmentación | 20, 24 | Hoja en contextos distintos, revisar sinonimia |
| Frecuencia de reporte | 61, 74 | Hoja en contextos distintos, revisar sinonimia |
| Fuente primaria | 45, 73 | Hoja en contextos distintos, revisar sinonimia |
| Funciones recursivas | 13, 75 | Desarrollo en 75 y referencias locales |
| Función | 02, 10 | Revisar desarrollo múltiple |
| Función inyectiva | 02, 04 | Hoja en contextos distintos, revisar sinonimia |
| Función sobreyectiva | 02, 04 | Hoja en contextos distintos, revisar sinonimia |
| Fuzzing | 25, 29 | Hoja en contextos distintos, revisar sinonimia |
| GCC | 11, 15 | Hoja en contextos distintos, revisar sinonimia |
| GELU | 35, 37 | Hoja en contextos distintos, revisar sinonimia |
| GET | 22, 23 | Hoja en contextos distintos, revisar sinonimia |
| GIN | 23, 35 | Hoja en contextos distintos, revisar sinonimia |
| GPGPU | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Ganancia de información | 34, 41 | Hoja en contextos distintos, revisar sinonimia |
| Gestión de incidentes | 28, 59 | Hoja en contextos distintos, revisar sinonimia |
| Go | 14, 51 | Desarrollo en 51 y referencias locales |
| Grace Hopper | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| GraphQL | 27, 51 | Desarrollo en 51 y referencias locales |
| HLS | 53, 60 | Hoja en contextos distintos, revisar sinonimia |
| HNSW | 36, 38 | Hoja en contextos distintos, revisar sinonimia |
| HTML | 27, 51 | Revisar desarrollo múltiple |
| Haskell | 14, 51 | Desarrollo en 51 y referencias locales |
| Homofilia | 47, 61 | Hoja en contextos distintos, revisar sinonimia |
| I | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| IEEE 754 | 18, 75 | Hoja en contextos distintos, revisar sinonimia |
| IEEE 802.11 | 22, 75 | Hoja en contextos distintos, revisar sinonimia |
| IF | 19, 44 | Hoja en contextos distintos, revisar sinonimia |
| IRI | 36, 65 | Hoja en contextos distintos, revisar sinonimia |
| Idempotencia | 06, 27 | Hoja en contextos distintos, revisar sinonimia |
| Influencia social | 47, 64 | Hoja en contextos distintos, revisar sinonimia |
| Interfaz de línea de comandos | 10, 31 | Hoja en contextos distintos, revisar sinonimia |
| Intervalo de predicción | 38, 48 | Hoja en contextos distintos, revisar sinonimia |
| Invariante de bucle | 03, 12, 26 | Hoja en contextos distintos, revisar sinonimia |
| Isabelle | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| J | 16, 19 | Hoja en contextos distintos, revisar sinonimia |
| JSON | 27, 51 | Desarrollo en 51 y referencias locales |
| JavaScript | 14, 27, 51 | Revisar desarrollo múltiple |
| Kotlin | 27, 51 | Desarrollo en 51 y referencias locales |
| LINPACK | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| LLVM IR | 15, 51 | Hoja en contextos distintos, revisar sinonimia |
| LOINC | 45, 66 | Hoja en contextos distintos, revisar sinonimia |
| LaTeX | 48, 51 | Desarrollo en 51 y referencias locales |
| Lean | 03, 26 | Hoja en contextos distintos, revisar sinonimia |
| Lema | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Ley de Gustafson | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| Ley de Little | 07, 22 | Hoja en contextos distintos, revisar sinonimia |
| Ley de potencias | 47, 64 | Hoja en contextos distintos, revisar sinonimia |
| Leyes de De Morgan | 03, 18 | Hoja en contextos distintos, revisar sinonimia |
| Make | 11, 25 | Hoja en contextos distintos, revisar sinonimia |
| Manchester Baby | 01, 75 | Hoja en contextos distintos, revisar sinonimia |
| Mapa de calor | 31, 45 | Hoja en contextos distintos, revisar sinonimia |
| Marco muestral | 07, 48 | Hoja en contextos distintos, revisar sinonimia |
| Masa crítica | 47, 64 | Hoja en contextos distintos, revisar sinonimia |
| Matriz de trazabilidad | 25, 56 | Hoja en contextos distintos, revisar sinonimia |
| Matriz fundamental | 05, 40 | Hoja en contextos distintos, revisar sinonimia |
| MeSH | 45, 66 | Hoja en contextos distintos, revisar sinonimia |
| Memoria de trabajo | 31, 44 | Hoja en contextos distintos, revisar sinonimia |
| Memoria flash | 19, 42 | Hoja en contextos distintos, revisar sinonimia |
| Memoria unificada | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| MessagePort | 27, 61 | Hoja en contextos distintos, revisar sinonimia |
| Modelo de difusión | 35, 44 | Desarrollo en 35 y referencias locales |
| Modo degradado | 56, 70 | Hoja en contextos distintos, revisar sinonimia |
| Muestreo de Gibbs | 08, 33 | Hoja en contextos distintos, revisar sinonimia |
| Multiplicadores de Lagrange | 05, 08 | Hoja en contextos distintos, revisar sinonimia |
| Mundo pequeño | 47, 64 | Hoja en contextos distintos, revisar sinonimia |
| Método de Morris | 48, 58 | Hoja en contextos distintos, revisar sinonimia |
| NMI | 19, 64 | Hoja en contextos distintos, revisar sinonimia |
| NTP | 22, 24 | Hoja en contextos distintos, revisar sinonimia |
| Navaja de Occam | 03, 34 | Hoja en contextos distintos, revisar sinonimia |
| Núcleo | 06, 20 | Hoja en contextos distintos, revisar sinonimia |
| OCaml | 14, 51 | Desarrollo en 51 y referencias locales |
| OR | 19, 56 | Hoja en contextos distintos, revisar sinonimia |
| Observabilidad | 25, 28, 43 | Hoja en contextos distintos, revisar sinonimia |
| Odometría visual | 40, 43 | Hoja en contextos distintos, revisar sinonimia |
| PATCH | 22, 25 | Hoja en contextos distintos, revisar sinonimia |
| PEP | 51, 68 | Hoja en contextos distintos, revisar sinonimia |
| PROV-O | 30, 45 | Desarrollo en 45 y referencias locales |
| PV | 28, 57 | Hoja en contextos distintos, revisar sinonimia |
| Paginación | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| Parada segura | 56, 70 | Hoja en contextos distintos, revisar sinonimia |
| Paradoja de Simpson | 07, 30 | Hoja en contextos distintos, revisar sinonimia |
| Paso fijo | 08, 32 | Hoja en contextos distintos, revisar sinonimia |
| Percepción | 33, 44 | Hoja en contextos distintos, revisar sinonimia |
| Pila de llamadas | 10, 19 | Hoja en contextos distintos, revisar sinonimia |
| Planificación de movimiento | 33, 43 | Hoja en contextos distintos, revisar sinonimia |
| Prerregistro | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Prioridad científica | 01, 48 | Hoja en contextos distintos, revisar sinonimia |
| Probabilidad de mejora | 08, 41 | Hoja en contextos distintos, revisar sinonimia |
| Problema de la mochila | 12, 13 | Hoja en contextos distintos, revisar sinonimia |
| Programación dinámica | 12, 41 | Hoja en contextos distintos, revisar sinonimia |
| Programación estructurada | 10, 14 | Hoja en contextos distintos, revisar sinonimia |
| Programación orientada a eventos | 14, 27 | Hoja en contextos distintos, revisar sinonimia |
| Prolog | 33, 51 | Desarrollo en 51 y referencias locales |
| PromQL | 23, 28 | Desarrollo en 28 y referencias locales |
| Propietario de servicio | 59, 73 | Hoja en contextos distintos, revisar sinonimia |
| Préstamo compartido | 14, 71 | Hoja en contextos distintos, revisar sinonimia |
| Préstamo exclusivo | 14, 71 | Hoja en contextos distintos, revisar sinonimia |
| Puerta NAND | 18, 19 | Desarrollo en 19 y referencias locales |
| Punto de contacto | 43, 74 | Hoja en contextos distintos, revisar sinonimia |
| PyPy | 10, 51 | Hoja en contextos distintos, revisar sinonimia |
| Python | 10, 14, 51 | Desarrollo en 51 y referencias locales |
| R | 19, 20, 51 | Desarrollo en 51 y referencias locales |
| RISC-V | 19, 51 | Desarrollo en 51 y referencias locales |
| RTO | 22, 28 | Hoja en contextos distintos, revisar sinonimia |
| Red de distribución de contenidos | 22, 28 | Hoja en contextos distintos, revisar sinonimia |
| Registro de cambios | 30, 73 | Hoja en contextos distintos, revisar sinonimia |
| Registro de decisiones | 39, 73 | Hoja en contextos distintos, revisar sinonimia |
| Registro de eventos | 10, 59 | Hoja en contextos distintos, revisar sinonimia |
| Registro de revisión | 56, 71 | Hoja en contextos distintos, revisar sinonimia |
| Regla de la cadena | 05, 35, 67 | Hoja en contextos distintos, revisar sinonimia |
| Regla del cociente | 04, 05 | Hoja en contextos distintos, revisar sinonimia |
| Reordenamiento | 22, 38 | Desarrollo en 38 y referencias locales |
| Resolutor recursivo | 22, 69 | Hoja en contextos distintos, revisar sinonimia |
| Retículo | 04, 26 | Hoja en contextos distintos, revisar sinonimia |
| Revisión humana | 39, 66 | Hoja en contextos distintos, revisar sinonimia |
| Revisión periódica | 29, 39, 77 | Hoja en contextos distintos, revisar sinonimia |
| Revisión por pares | 25, 71 | Hoja en contextos distintos, revisar sinonimia |
| Riesgo remanente | 39, 74 | Hoja en contextos distintos, revisar sinonimia |
| Rust | 14, 51 | Desarrollo en 51 y referencias locales |
| S | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| S4 | 37, 51 | Hoja en contextos distintos, revisar sinonimia |
| SBOM | 28, 29 | Desarrollo en 28 y referencias locales |
| SCI | 28, 56 | Hoja en contextos distintos, revisar sinonimia |
| SD | 19, 58 | Hoja en contextos distintos, revisar sinonimia |
| SELECT | 22, 23, 36 | Hoja en contextos distintos, revisar sinonimia |
| SNOMED CT | 45, 66 | Hoja en contextos distintos, revisar sinonimia |
| SOAR | 33, 73 | Hoja en contextos distintos, revisar sinonimia |
| SPARQL | 36, 51 | Hoja en contextos distintos, revisar sinonimia |
| SPDX | 28, 71 | Hoja en contextos distintos, revisar sinonimia |
| SPEC CPU | 19, 48 | Hoja en contextos distintos, revisar sinonimia |
| SPI | 42, 57 | Hoja en contextos distintos, revisar sinonimia |
| SPICE | 16, 53 | Hoja en contextos distintos, revisar sinonimia |
| SQLite | 23, 27 | Hoja en contextos distintos, revisar sinonimia |
| STREAM | 19, 22 | Hoja en contextos distintos, revisar sinonimia |
| Scheme | 14, 51 | Desarrollo en 51 y referencias locales |
| Seguimiento ocular | 31, 32 | Hoja en contextos distintos, revisar sinonimia |
| Sensor | 42, 61 | Hoja en contextos distintos, revisar sinonimia |
| Separación de dominios | 67, 69 | Hoja en contextos distintos, revisar sinonimia |
| Serie de Fourier | 05, 17 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo algorítmico | 39, 47 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo cognitivo | 03, 44 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo de cobertura | 30, 47 | Hoja en contextos distintos, revisar sinonimia |
| Sesgo de supervivencia | 30, 47 | Hoja en contextos distintos, revisar sinonimia |
| Shell de Unix | 10, 20 | Desarrollo en 20 y referencias locales |
| SiLU | 35, 37 | Hoja en contextos distintos, revisar sinonimia |
| Signo y magnitud | 18, 50 | Hoja en contextos distintos, revisar sinonimia |
| Sincronización diferida | 27, 38 | Hoja en contextos distintos, revisar sinonimia |
| Sintaxis | 01, 14 | Hoja en contextos distintos, revisar sinonimia |
| Sistema autónomo | 22, 69 | Hoja en contextos distintos, revisar sinonimia |
| Smalltalk-72 | 51, 75 | Hoja en contextos distintos, revisar sinonimia |
| Smalltalk-80 | 51, 75 | Hoja en contextos distintos, revisar sinonimia |
| Stub | 22, 25 | Hoja en contextos distintos, revisar sinonimia |
| Suavizado exponencial | 30, 42 | Hoja en contextos distintos, revisar sinonimia |
| Subasta de Vickrey | 47, 52 | Hoja en contextos distintos, revisar sinonimia |
| Superposición | 39, 46 | Hoja en contextos distintos, revisar sinonimia |
| SystemVerilog | 18, 51 | Hoja en contextos distintos, revisar sinonimia |
| T | 18, 20 | Hoja en contextos distintos, revisar sinonimia |
| TF32 | 19, 38 | Hoja en contextos distintos, revisar sinonimia |
| TLS | 22, 29 | Hoja en contextos distintos, revisar sinonimia |
| TMR | 54, 56 | Hoja en contextos distintos, revisar sinonimia |
| Tabla de páginas | 19, 20 | Hoja en contextos distintos, revisar sinonimia |
| Tamaño de lote | 37, 38 | Desarrollo en 38 y referencias locales |
| Tecnología de asistencia | 31, 47 | Hoja en contextos distintos, revisar sinonimia |
| Temporizador de vigilancia | 42, 56 | Hoja en contextos distintos, revisar sinonimia |
| Teorema CAP | 23, 24 | Hoja en contextos distintos, revisar sinonimia |
| Teorema chino del resto | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Teorema maestro | 04, 12 | Hoja en contextos distintos, revisar sinonimia |
| Teoría de colas | 07, 22 | Hoja en contextos distintos, revisar sinonimia |
| ThreadSanitizer | 11, 21 | Hoja en contextos distintos, revisar sinonimia |
| Tiempo de inactividad | 21, 68 | Hoja en contextos distintos, revisar sinonimia |
| Tiempo de proceso | 30, 77 | Hoja en contextos distintos, revisar sinonimia |
| Tiempo de resolución | 18, 66 | Hoja en contextos distintos, revisar sinonimia |
| Tiempo de subida | 18, 42 | Hoja en contextos distintos, revisar sinonimia |
| Tiempo máximo tolerable | 59, 73 | Hoja en contextos distintos, revisar sinonimia |
| Tipo primitivo | 10, 14 | Hoja en contextos distintos, revisar sinonimia |
| Transformada rápida de Fourier | 12, 17 | Hoja en contextos distintos, revisar sinonimia |
| TrueTime | 23, 24 | Hoja en contextos distintos, revisar sinonimia |
| TypeScript | 27, 51 | Desarrollo en 51 y referencias locales |
| U-Net | 35, 40 | Hoja en contextos distintos, revisar sinonimia |
| UMLS | 45, 66 | Hoja en contextos distintos, revisar sinonimia |
| UTF-8 | 11, 37 | Hoja en contextos distintos, revisar sinonimia |
| Unicode | 11, 37 | Desarrollo en 37 y referencias locales |
| Uniones | 11, 23 | Hoja en contextos distintos, revisar sinonimia |
| VHDL | 18, 51 | Desarrollo en 51 y referencias locales |
| Validez de consenso | 24, 70 | Hoja en contextos distintos, revisar sinonimia |
| Validez de constructo | 03, 48 | Hoja en contextos distintos, revisar sinonimia |
| Ventana deslizante | 12, 22, 30 | Hoja en contextos distintos, revisar sinonimia |
| Verilator | 18, 51 | Hoja en contextos distintos, revisar sinonimia |
| Verilog | 18, 51 | Desarrollo en 51 y referencias locales |
| Visualización de datos | 30, 31 | Hoja en contextos distintos, revisar sinonimia |
| Warp | 19, 21 | Hoja en contextos distintos, revisar sinonimia |
| WebRTC | 22, 61 | Desarrollo en 61 y referencias locales |
| World Wide Web | 01, 27 | Hoja en contextos distintos, revisar sinonimia |
| Yosys | 18, 51 | Hoja en contextos distintos, revisar sinonimia |
| Z | 20, 26 | Hoja en contextos distintos, revisar sinonimia |
| Zig | 14, 51 | Desarrollo en 51 y referencias locales |
| cd | 10, 16 | Hoja en contextos distintos, revisar sinonimia |
| cgroups | 20, 28 | Hoja en contextos distintos, revisar sinonimia |
| display | 10, 27 | Hoja en contextos distintos, revisar sinonimia |
| eBPF | 20, 22 | Hoja en contextos distintos, revisar sinonimia |
| epoll | 11, 20 | Desarrollo en 11 y referencias locales |
| float | 10, 11, 27 | Hoja en contextos distintos, revisar sinonimia |
| fsync | 11, 20 | Hoja en contextos distintos, revisar sinonimia |
| gRPC | 24, 27 | Desarrollo en 24 y referencias locales |
| int | 10, 11 | Hoja en contextos distintos, revisar sinonimia |
| pid | 20, 28 | Hoja en contextos distintos, revisar sinonimia |
| prov:Activity | 45, 65 | Hoja en contextos distintos, revisar sinonimia |
| prov:Agent | 45, 65 | Hoja en contextos distintos, revisar sinonimia |
| prov:Entity | 45, 65 | Hoja en contextos distintos, revisar sinonimia |
| prov:wasAttributedTo | 45, 65 | Hoja en contextos distintos, revisar sinonimia |
| prov:wasDerivedFrom | 45, 65 | Hoja en contextos distintos, revisar sinonimia |
| pyperf | 48, 55 | Hoja en contextos distintos, revisar sinonimia |
| pytest | 10, 25 | Desarrollo en 10 y referencias locales |
| seL4 | 20, 26 | Hoja en contextos distintos, revisar sinonimia |
| seccomp | 28, 29 | Hoja en contextos distintos, revisar sinonimia |
| select | 11, 27 | Hoja en contextos distintos, revisar sinonimia |
| skos:closeMatch | 36, 65 | Hoja en contextos distintos, revisar sinonimia |
| skos:exactMatch | 36, 65 | Hoja en contextos distintos, revisar sinonimia |
| static | 11, 21 | Hoja en contextos distintos, revisar sinonimia |
| strace | 11, 20 | Hoja en contextos distintos, revisar sinonimia |
| switch | 15, 32 | Hoja en contextos distintos, revisar sinonimia |
| systemd | 20, 28 | Desarrollo en 20 y referencias locales |
| transformer_lens.model_bridge.generalized_components.position_embedding_hooks_mixin | 37, 39 | Hoja en contextos distintos, revisar sinonimia |
| transformers.AutoModelForVisualQuestionAnswering | 37, 40 | Hoja en contextos distintos, revisar sinonimia |
| user | 20, 28 | Hoja en contextos distintos, revisar sinonimia |
| vDSO | 11, 20 | Hoja en contextos distintos, revisar sinonimia |
| waitpid | 11, 20 | Hoja en contextos distintos, revisar sinonimia |
| x86-64 | 19, 51 | Desarrollo en 51 y referencias locales |
| Ámbito | 10, 15 | Hoja en contextos distintos, revisar sinonimia |
| Árbol B | 12, 23 | Hoja en contextos distintos, revisar sinonimia |
| Épsilon de máquina | 08, 18 | Hoja en contextos distintos, revisar sinonimia |
