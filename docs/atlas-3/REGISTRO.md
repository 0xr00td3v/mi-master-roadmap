# Registro de integración de Atlas 3

Registro persistente del encargo [01_CLAUDE.md](01_CLAUDE.md). Si se corta el trabajo, se retoma desde «Siguiente acción», sin volver a planificar.

## Estado · 2026-12-19 (segunda sesión)

| Bloque | Estado | Comprobación |
| --- | --- | --- |
| 1 · Importar el inventario sin perder ids ni progreso | hecho | `atlas3/verificar.py` correcto · `test_atlas3` (doble importación, 93 rutas originales, grafo sin ciclos) |
| 2 · Web: tres puertas, 12 actividades, diagnóstico, áreas, niveles, módulos, rutas, «¿qué necesito antes?» con regreso | hecho | `web/navegador.py` a 1360 y 390 px · `web validar` |
| 3 · Lecciones completas con fuentes verificadas | 8 hechas | `test_atlas3.test_lecciones_completas_y_citadas`, código de las lecciones ejecutado |
| 4 · Pruebas, registro y subida | hecho | ver «Pruebas» |
| 5 · Python ejecutable con pruebas automáticas | hecho | `navegador.py` ejecuta un ejercicio, lo corrige y corta un bucle infinito |
| 6 · Vista Hoy e inicio simplificado | hecho | `navegador.py`; `Inicio.md` con una sola entrada; Obsidian oculta el temario anterior |
| 7 · Lecciones del camino principal y proyecto de salida | 9 nuevas | `test_atlas3`: secciones, citas, bloques de Python que compilan |

Último identificador trabajado: `instruccion-de-maquina` (18, borrador).

## Qué hay, con honestidad

| Tipo | Cantidad | Qué significa |
| --- | --- | --- |
| Actividades listas | 12 | Entrada desde cero, con pista, ayuda por error, segundo intento, caso nuevo y solución separada |
| Lecciones | 29 | Entender, hacer, profundizar, errores, ejercicios con solución (varios ejecutables en la web), evaluación y fuentes consultadas |
| Fichas de referencia | 182 | Las fichas anteriores: problema, prueba, a veces resumen citado; 13 son borradores |
| Pendientes | 1 022 | Título, módulo, bases propuestas y fuentes del módulo. **No** son lecciones y la web lo dice |
| Módulos / áreas / ramas / rutas | 89 / 9 / 60 / 27 | Navegables; sus preguntas, retos y fuentes vienen del paquete |
| Ítems de diagnóstico | 9 | Dos casos distintos cada uno; un fallo remite a un concepto concreto |
| Metas («quiero aprender…») | 6 | Transformer (4 modos), foto, CPU, web, buscador, primer programa |

Lecciones: `funcion-con-parametros`, `acarreo`, `demostracion-por-casos` (las tres continuaciones de las doce actividades) y `promedio-ponderado`, `producto-escalar`, `softmax`, `atencion`, `pixel` (metas Transformer y foto). Segunda sesión: `valor-posicional`, `sistema-binario`, `asignacion`, `condicional`, `bucle`, `caso-de-prueba` el `proyecto-contador` (salida del ciclo básico, nuevo en `ampliaciones.json`), `bit` y `algoritmo`. Todas están marcadas `estado_redaccion: borrador`, `autor_esqueleto: ia`: las escribió la IA y nadie las ha revisado todavía.

## 2026-12-19 · Bloque 01 · Representación de la información

- En orden de Roadmap, `dos-estados-distinguibles`, `conversion-entre-bases`, `codificacion-de-texto`, `punto-de-codigo` y `byte`. Cuatro pendientes y una ficha pasan a lección. Conservados los apartados personales y el texto anterior. Las cinco quedan en borrador.
- Leí Steve Ward, *Information* §§3.2, 3.2.1 y 3.2.1.1, la guía Unicode de Python (Definitions, Encodings, Comparing Strings), las funciones ord y chr, Unicode 16 §2.4 y N1570 §§3.6, 5.2.4.2.1 y 6.5.3.4. Los enlaces están en cada lección. Las tablas del patio y el museo son ejemplos propios.
- Calculé los ejemplos en Python, ejecuté el ejemplo de ord y chr y las cinco soluciones contra sus 36 comprobaciones. Talleres e índices regenerados, 58 pruebas OK, errores=0, avisos=0 y web 7/7.
- En 12, `numero` requiere `conjunto` (14), que aún es ficha. En 18, `complemento-a-dos` requiere `entero` (12) y `puerta` requiere `logica` (11). Se respetan los módulos reservados.

## 2026-12-19 · Bloque 02 · Texto, imágenes, sonido y compresión

- Cuatro pendientes de 1G pasan a lecciones en borrador. En orden, `utf-8`, `resolucion-de-imagen`, `muestreo-de-audio` y `compresion-sin-perdidas`. La lección de píxel ya estaba escrita.
- Fuentes abiertas y leídas en los apartados usados: Unicode 16 §2.5, Python Unicode guide (Encodings, The String Type y Converting to Bytes), W3C PNG tercera edición (Reference image, §11.2.1), Audacity Manual (Digital Audio Fundamentals) y Steve Ward, Information §3.3.
- Cálculos y vuelta de texto a bytes comprobados con Python. Cuatro soluciones con 31 pruebas, incluidos casos vacíos, entradas inválidas y límites exactos. Talleres e índices regenerados, 58 pruebas OK, errores=0, avisos=0 y web 7/7.

## 2026-12-19 · Bloque 03 · De las luces a las instrucciones

- `hexadecimal` completa las 13 lecciones de 1G. En 18 se desarrollaron `reloj-digital` e `instruccion-de-maquina`, las dos pendientes con las bases directas ya en lección. Las tres nuevas son borradores. Se conserva el texto anterior.
- Leí Computation Structures, Information §3.2.1.1, Sequential Logic §§8.3.3 y 8.3.5, Instruction Set Architectures §§14.3, 14.8 y 14.8.1 y la guía de Unicode de Python, Encodings. Verifiqué la separación de campos en Beta. El juego con órdenes de cuatro bits es un modelo didáctico propio.
- Talleres e índices regenerados, 58 pruebas OK, errores=0, avisos=0 y web 7/7. Ejecuté en Python los ejemplos, los cálculos y 23 comprobaciones de las soluciones. Repetí las 90 comprobaciones de los tres bloques y contrasté además todos los octetos, las señales de una a nueve marcas y las dieciséis tarjetas con totales iniciales de −9 a 9.
- La comparación con el inicio del bloque 01 conserva identificadores, bases, notas y texto anterior de las doce lecciones. No se editaron los módulos 11, 14 ni 1A.

## Decisiones (reversibles)

- `atlas3/ATLAS.json` no se edita. Los cambios propios van en `atlas3/ampliaciones.json`; si se borra, vuelve el inventario original.
- **Conceptos nuevos**: `promedio-ponderado` (12), `softmax` (2D) y `demostracion-por-casos` (11). A `atencion` se le añaden las bases `softmax` y `promedio-ponderado`. El paquete pedía estas piezas para la ruta del Transformer y la continuación «¿Cómo sé que mi regla siempre funciona?».
- **Fusiones** (mismo título, dos ids): se conserva el id anterior por sus enlaces y su progreso. `latencia→tiempo`, `gradiente→grad`, `fuente-primaria→historica`, `entropia-de-shannon→entropia`, `plan-de-consulta→plan`, `coste-de-oportunidad→coste`, `control-experimental→experimento`, `minimo-privilegio→priv`, `descriptor-de-archivo→fd`, `recuperacion-activa→recuerdo`.
- **Alias retirados**: 22 alias de fichas antiguas coincidían con conceptos que ahora tienen ficha propia. Por ejemplo, «coseno» estaba en Seno y «exponencial» en Potencia.
- **Bases**: 26 fichas sin bases adoptaron las de Atlas 3. Las que ya tenían bases conservan `requiere`. Si Atlas 3 propone otras, se anotan en `bases_propuestas` (86 fichas, pendientes de revisar).
- `Roadmap.md` tiene 4 niveles y 89 módulos, en el orden de la secuencia. Las ramas anteriores coinciden con los títulos de módulo, así que `activas` y `Práctica:` no cambiaron.
- La web guarda en el navegador las respuestas a las actividades y al diagnóstico. Eso nunca marca ● demostrado, que solo viene de `estudio.py listo`.

## Lectura en frío (revisión del autor, no prueba con personas)

- Portada: no aparecen «prerrequisito», «epistemología», «correspondencia uno a uno», «abstracción» ni «firma». Lo comprueba `navegador.py`.
- Lecciones: el resumen con citas usaba términos técnicos antes de explicarlos y se movió detrás del cuerpo. Términos corregidos de lugar: `def`, parámetro y `None` en Función con parámetros; módulo $2^n$ y `int` en Acarreo; distribución de probabilidad y arg max en Softmax; consulta, clave, valor y $\sqrt{d_k}$ en Atención; RGB y profundidad de color en Píxel.
- Función con parámetros: «firma» se reserva para el módulo 1J, como pide el encargo.
- Acarreo: el modelo de tres tarjetas se distingue de un tipo real de C. El ejemplo `7 + 1` imprime `8`; `(7 + 1) & 7` da `0`. Lo comprueba un test que compila y ejecuta el código.
- Pendiente: la prueba con estudiantes reales. Nada de lo anterior la sustituye.

## Fuentes consultadas en este bloque

Las 8 lecciones citan solo lo consultado:

- Python Tutorial §4.8.
- cppreference, «Arithmetic operators / Overflows».
- GNU C Intro, «Unsigned Overflow».
- GNU Autoconf, «Integer Overflow Basics».
- Nand2Tetris, proyecto 2.
- Hammack, *Book of Proof*, 3.ª ed., índice de §4.4, §4.5 y cap. 9.
- MIT 6.042J (2015), §1.7.
- Wikipedia: «Media ponderada», «Producto escalar» y «Píxel» (es); «Softmax function» (en).
- MathWorld, «Softmax Function».
- Python Tutorial §3.1.1, §3.2, §4.1, §4.2 y §4.3; Python Reference §7.3 (`assert`).
- Wikipedia (es): «Sistema binario», «Notación posicional», «Bit» y «Algoritmo».
- arXiv:1706.03762v7, §3.2 y §3.2.1, ec. (1).

No se reprodujo ningún entrenamiento ni resultado experimental.

## Pruebas

- `python3 atlas3/verificar.py atlas3/ATLAS.json` · correcto.
- `python3 -B sistema/comprobar.py` · 58 pruebas OK, `errores=0`.
- `python3 estudio.py web validar` · 7/7.
- `python3 web/navegador.py`, a 1360 y 390 px. Comprueba:
  - teclado en la actividad 1, el error con segundo intento, la recarga y el botón Atrás;
  - diagnóstico con dos casos;
  - búsquedas «cómo se guarda una foto» y «píxel»;
  - Transformer → Softmax → Volver, y las bases de Atención;
  - rutas originales #/logica, #/algebra y #/numero;
  - 9 áreas y 60 ramas, módulo 3B con «al menos una de», 4 niveles y el grafo;
  - árbol en móvil.

## Pendiente

1. Revisar a mano las 29 lecciones. Si están bien, pasarlas de `borrador` a `revisado`.
2. Escribir lecciones para el resto del ciclo básico, en orden de bases. Las ideas de las actividades (correspondencia uno a uno, pseudocódigo, expresión, depuración…) ya se enseñan en la propia actividad; lo siguiente es `estado`, `variable` en C y los módulos activos (Números y álgebra, Pensar con precisión, Programación en C).
3. Las 28 unidades CS2023 marcadas «Parcial». Para cada una hay que fijar la competencia que falta, una fuente, el módulo receptor, una actividad y un criterio de aceptación. No se ha empezado.
4. Revisar las 86 `bases_propuestas` con la pregunta: «¿qué paso concreto no podría hacer el estudiante sin esta base?».
5. Choque de títulos: la ficha `matriz` se titula «Transformación lineal» y Atlas 3 tiene `matriz` y `transformacion-lineal` por separado. Hay que decidir si se retitula o se divide.
6. Niveles 2–4: hoy solo tienen la estructura (módulos, conceptos, fuentes, CS2023, arXiv). Ninguna lección.

## Trabajo en paralelo

Claude y Codex escriben lecciones siguiendo [ESCRIBIR_LECCIONES.md](ESCRIBIR_LECCIONES.md). Claude se encarga de los módulos 12, 1G y 18, y Codex de 11, 14 y 1A, cada uno en su propia rama.

## Siguiente acción

Para los módulos 12 y 18, comprobar en la rama principal si `conjunto` y `relacion` (14) o `logica` (11) ya tienen lección. En 12 comenzar con `numero` al estar lista su base `conjunto`. Después seguir con `cero`, `suma` y `resta`. La rama de funciones necesita `relacion`. En 18 retomar `complemento-a-dos` al completar `entero` o desarrollar `puerta` antes de `algebra-de-boole` cuando esté lista `logica`. Para `registro`, `memoria` y `cpu` hace falta `estado` (10), que requiere `modelo` (11).

En paralelo queda el plan anterior de `estado` y de las primeras fichas de Pensar con precisión (`objeto`, `identidad`, `propiedad`). Revisar las bases antes de desarrollar cada una.
