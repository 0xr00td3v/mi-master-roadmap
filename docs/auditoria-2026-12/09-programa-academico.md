# 09 · Programa académico

## Las ocho etapas actuales (`rutas/principal.yml` y `estudio.py programa`)

| Etapa | Contenido real calculado | Problema |
|---|---|---|
| E0 · Pensar con precisión | 14 conceptos (objeto … prueba) + F1–F7 | Bien orientada. Pero propiedad, identidad y operación quedan “en revisión”, e **identidad** es el centro de F1 |
| E1 · La máquina por dentro | bit, byte, C, memoria, puntero, compilador + retos 1–5 | C llega bien de pronto. Pero puntero sin **dirección** ni **tipo**, y sin un bloque de programación básica (bucles, funciones, arrays) antes de los punteros |
| E2 · Cambio y aproximación | suma, álgebra, distancia, cuantificador, límite, producto, cero, división, fracción, derivada, medida | **Suma, división y fracción aparecen después de los punteros.** La salida (diferencia central en C) depende de 4 conceptos en borrador, excluidos de la ruta: **la etapa no se puede cerrar** |
| E3 · Del circuito al procesador | carga, energía, circuito, transistor, puerta, CPU, registro | Física mínima (dos conceptos); sin electricidad básica (tensión, corriente, resistencia como conceptos) |
| E4 · Sistema operativo | SO, memoria virtual, llamada al sistema, archivo, paralelo + xv6 | Llega **antes** que algoritmos y estructuras de datos, que xv6 usa (listas, colas, árboles) |
| E5 · Datos y algoritmos | orden, valor, coste, grafo, árbol, B-tree, índice, plan, SQL | Sin recursión, listas, tablas hash ni complejidad como conceptos (no existen en `conceptos/`) |
| E6 · Ciencia con código | hipótesis, experimento, probabilidad, vector, matriz, gradiente, datos, ML | Álgebra lineal y probabilidad aparecen por primera vez aquí, junto con ML |
| E7 · Investigar y contribuir | contrato, diseño, histórica + reto 12 | Bien como cierre; es muy corta |

**Diagnóstico.** La secuencia es una sola fila, pero el conocimiento real avanza en **varias líneas a la vez**: matemáticas, la máquina y la programación. Al forzarlo a una fila aparecen inversiones (aritmética después de punteros, sistemas operativos antes que algoritmos) y etapas con demasiadas cosas (E6).

## Comparación con referencias

| Referencia | Qué aporta | Qué adaptar | Qué sería excesivo |
|---|---|---|---|
| CS2023 (ACM, IEEE, AAAI) | Mapa completo de áreas y “core” | El temario como índice (ya está en `roadmap/`) | Recorrer las 17 áreas como asignaturas |
| OSSU | Secuencia de cursos abiertos completa | El orden: intro → matemáticas → sistemas → teoría | Su volumen total para una sola persona sin plazo |
| Teach Yourself CS | Nueve materias, con un libro y un curso por materia | **La regla de un libro principal por materia** | — |
| Nand2Tetris | De la puerta NAND al compilador, construyendo | **Eje de E1–E3**: es exactamente tu objetivo de “cómo están construidas las cosas” | — |
| CS:APP (CMU 15-213) | La máquina vista desde C | Eje de “La máquina” junto con Nand2Tetris | — |
| OSTEP + xv6 (MIT 6.1810) | Sistemas operativos | Etapa de sistemas | — |
| The Missing Semester (MIT) | Herramientas: shell, Git, editor | Etapa 0 de dos semanas | — |
| MIT OCW / OpenStax | Matemáticas y física con licencia abierta | Lecturas ancla | Cursos completos de física teórica al principio |

## Programa propuesto: tres líneas en paralelo

```mermaid
flowchart LR
  subgraph M[Matemáticas]
    M1[Lógica, conjuntos,<br/>demostración] --> M2[Discretas:<br/>inducción, combinatoria, grafos] --> M3[Cálculo I] --> M4[Álgebra lineal] --> M5[Probabilidad<br/>y estadística] --> M6[Cálculo II,<br/>métodos numéricos]
  end
  subgraph S[La máquina y los sistemas]
    S1[Nand2Tetris 1–5:<br/>puertas → CPU] --> S2[CS:APP 2–3, 6:<br/>datos, ensamblador, caché] --> S3[CS:APP 9 + OSTEP:<br/>memoria virtual, procesos] --> S4[xv6, redes,<br/>bases de datos]
  end
  subgraph P[Programación]
    P1[C básico:<br/>tipos, control, funciones, arrays] --> P2[Punteros, memoria,<br/>pruebas] --> P3[Algoritmos y<br/>estructuras de datos] --> P4[Intérpretes y<br/>compiladores]
  end
  N0[N0 · Herramientas y método<br/>2 semanas] --> M1 & S1 & P1
  M2 -.-> P3
  P2 -.-> S2
  M4 & M5 -.-> ML[ML e investigación]
  P3 -.-> S4
```

| Nivel | Matemáticas | Máquina y sistemas | Programación | Salida verificable |
|---|---|---|---|---|
| N0 (2 sem.) | — | Shell, Git, editor (Missing Semester) | Primer programa en C, compilar y depurar | Repositorio con un script y un `Makefile` |
| N1 | Lógica, conjuntos, relación, función, demostración (F1–F7 + Lehman *MCS* caps. 1–4) | Nand2Tetris proyectos 1–3 | C: tipos, control, funciones, arrays (Beej, K&R) | Siete folios defendidos; ALU de Hack; diez programas con pruebas |
| N2 | Inducción, combinatoria, grafos (MCS) · Cálculo I hasta la derivada (OpenStax vol. 1) | Nand2Tetris 4–5; CS:APP 2–3 | Punteros, memoria dinámica, `valgrind` | CPU Hack; laboratorio de bits de CS:APP; **diferencia central en C con tabla de errores** (la salida actual de E2, ahora alcanzable) |
| N3 | Álgebra lineal (Axler o Strang) | CS:APP 6 y 9: caché y memoria virtual | Algoritmos y estructuras: listas, hash, árboles, grafos, complejidad (Erickson) | Simulador de caché; asignador `malloc`; árbol B propio |
| N4 | Probabilidad (Blitzstein) | OSTEP + xv6; redes (Kurose y Ross) | Concurrencia en C | Modificación de xv6 con prueba; servidor TCP mínimo |
| N5 | Cálculo II, métodos numéricos | Bases de datos: índice y plan (SQLite) | *Crafting Interpreters* | Intérprete propio; consulta explicada con `EXPLAIN` |
| N6 | Estadística inferencial | Física: mecánica y electricidad (OpenStax University Physics) | ML desde cero (D2L) | Regresión y red pequeña sin librería; un experimento reproducible |
| N7 | — | Lectura de código del kernel | Contribución open source | Un parche revisado o un artículo técnico con referencias |

**Sobre las duraciones.** Con unas 10–15 horas por semana, N1–N4 son unos dos años. Es una **estimación**, no una medida. Lo que importa es la salida verificable, no el calendario.

## Reglas del paralelismo

- **Dos líneas activas como máximo** a la vez: una de matemáticas y una de máquina o programación. La tercera, en pausa.
- **Una tarea de cada línea por semana** como mínimo, para que el repaso espaciado no se rompa.
- **La filosofía no es una etapa.** Es la forma de trabajar: evidencia, definiciones y contraejemplos (F1–F7). Lecturas de epistemología, opcionales, en el nivel N7.
- **C aparece en N0/N1** junto con las puertas lógicas: ver el hardware y el lenguaje a la vez es lo que da sentido a los punteros.
- **Especializaciones** (sistemas, IA, seguridad, distribuidos, teoría) **después de N4**. Hasta entonces no hay suficiente base común.

## Cómo encaja en Atlas

`programa/principal.yml` deja de ser una lista única y pasa a tener líneas:

```yaml
- nivel: N2
  lineas:
    matematicas: {metas: [induccion, combinatoria, grafo, derivada], lectura: lehman-mcs}
    maquina:     {metas: [cpu, registro, ensamblador], lectura: nand2tetris}
    programacion: {metas: [puntero, memoria-dinamica], lectura: beej-c}
  salida: "Diferencia central en C con tabla de errores y explicación del redondeo"
```

El motor ordena cada línea por `requiere`. Hoy propone **un paso de cada línea activa**, respetando el máximo de tres repasos.
