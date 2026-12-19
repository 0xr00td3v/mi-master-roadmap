# 11 · Wireframes

Cinco pantallas sustituyen a las doce pedidas (ver 02). Ancho de referencia: 1440 px. Por debajo de 1100 px, el margen derecho pasa al final; por debajo de 760 px, el índice se vuelve un botón.

## Navegación completa

```text
Atlas     Hoy   Explorar   Programa   Biblioteca                 [/ buscar]  ◐
```

No hay más menús, ni barra lateral de “Herramientas”, ni enlaces duplicados al pie. El cuaderno se abre en Obsidian (tecla `n` o enlace “Abrir en Obsidian”, con la URI `obsidian://`).

## 1. Hoy (portada)

```text
────────────────────────────────────────────────────────────────────
 Atlas    Hoy  Explorar  Programa  Biblioteca          [/ buscar] ◐
────────────────────────────────────────────────────────────────────

  Viernes 19 de diciembre · N2

  Repasos (2 de 2)
    ○ Función           demostrado 5 dic · toca hoy        [Repasar]
    ○ Puntero           demostrado 12 dic · toca hoy       [Repasar]

  Nuevo
    Matemáticas   Inducción         ¿Cómo probar algo para todos los n?
                  Lectura: Lehman MCS §5.1                 [Empezar]
    Máquina       Registro          ¿Dónde guarda la CPU un operando?
                  Lectura: Nand2Tetris cap. 3              [Empezar]

  Salida de N2: Diferencia central en C            4 de 9 metas

  ──────────────────────────────────────────────
  Retomar: Límite §Interpretación geométrica · hace 2 días
────────────────────────────────────────────────────────────────────
```

**Estado vacío** (primera vez): una sola tarjeta “Empieza por Objeto: 20 minutos y dos hojas de papel”, y debajo “¿Ya sabes programar? Haz el diagnóstico de N1”.

## 2. Artículo (concepto, unidad, reto o laboratorio)

```text
──────────────────────────────────────────────────────────────────────────────
 Contenido          │ Matemáticas › Cálculo                      │ Prerrequisitos
                    │                                            │  ✓ Función
 Definición         │ Derivada                       [Estudiar]  │  ✓ Número real
 Intuición          │ requiere Límite · Demostrado · repaso 24/12│  ○ Límite  ← siguiente
 Ejemplo            │ ────────────────────────────────────────── │
 ¿Cuándo falla?     │                                            │ Conexiones
 Prueba             │ La derivada de una función mide…           │  ┌──────────────┐
 Lecturas           │                                            │  │  grafo local │
 Mis notas          │ [figura interactiva: tangente]             │  │  (fuerzas)   │
                    │                                            │  └──────────────┘
                    │ ## ¿Cuándo falla?                          │  se aplica en: Gradiente,
                    │ |x| en 0: cocientes laterales −1 y 1.      │  Velocidad
                    │                                            │
                    │ ## Lecturas                                │
                    │ 1. OpenStax Calc. 1 §3.1  (principal)      │
                    │ 2. 3Blue1Brown cap. 2     (intuición)      │
                    │ Wikipedia · resumen rev. 2026-11 · CC BY-SA│
                    │                                            │
                    │ ## Mis notas (2)  → abrir en Obsidian      │
   ← Volver a Puntero                                            │
──────────────────────────────────────────────────────────────────────────────
```

- **Una línea de estado** bajo el título; ningún otro control arriba.
- “Estudiar” abre el **modo estudio** en la misma página: oculta el margen, muestra la prueba, un temporizador opcional y el campo de evidencia (solo en local).
- Un borrador de IA muestra un filete gris a la izquierda con la palabra “Borrador · sin revisar”.

## 3. Modo estudio (estado del artículo)

```text
 Derivada · prueba                                         [Salir]
 ───────────────────────────────────────────────────────────────
 1. Sin mirar: ¿qué falla para |x| en 0?           [mostrar pista]
 2. Variante: calcula f'(2) para x³ con h = 0,1 y 0,01.
 3. ¿Con qué confianza respondiste?   ○1  ○2  ○3

 Evidencia  [C2-p14, cocientes −1 y 1, sin apuntes        ]
            [✓ Superada]  [✗ Repetir mañana]
```

## 4. Explorar (búsqueda, grafo global y áreas)

```text
 Explorar                                       [buscar en todo  ]
 ──────────────────────────────────────────────────────────────────
 Ramas   ● Fundamentos formales ● Física ● Computación ● Software …
 ┌──────────────────────────────────────────────────────────────┐
 │               grafo global agrupado por área                 │
 │      (clic en un área: se expande; clic en un nodo: abre)     │
 └──────────────────────────────────────────────────────────────┘
 Áreas (55)   Cálculo y análisis · 12 conceptos · 3 demostrados
              Sistemas operativos · 9 conceptos · 0 demostrados …
```

Los resultados de búsqueda sustituyen al grafo mientras escribes, agrupados por **Conceptos · Lecturas · Mis notas · Temario**.

## 5. Programa

```text
 Programa · N2                                    N1 ✓   N2 ●   N3 ○
 ──────────────────────────────────────────────────────────────────
 Matemáticas         Máquina                Programación
 ✓ Inducción         ✓ ALU                  ✓ Arrays
 ● Combinatoria      ● Registro             ○ Puntero
 ○ Grafo             ○ Ensamblador          ○ Memoria dinámica
 ○ Derivada

 Salida: Diferencia central en C con tabla de errores     [ver reto]
 Especializaciones: disponibles desde N4
```

“Curso” y “Proyecto” son esta misma vista filtrada por una etapa o por un reto.

## 6. Biblioteca

```text
 Biblioteca                                [buscar] [+ añadir por URL o DOI]
 ──────────────────────────────────────────────────────────────────────
 Tipo: Libros · Cursos · Artículos · Preprints · Documentación · Mis PDF
 OpenStax Calculus Vol. 1   libro · CC BY · abierto    usado en 6 conceptos
 Lamport 1978               artículo · DOI · revisado  usado en 1 concepto
 Attention Is All You Need  preprint · arXiv           sin revisión por pares
```

## No son pantallas

- **Cuaderno, proyecto e investigación:** Obsidian (ver 10). Atlas solo enlaza “Mis notas (n)” en cada artículo, leyendo la carpeta del cuaderno.
- **Grafo:** el local está en el margen del artículo y el global en Explorar.
- **Mi espacio:** se reduce a “Exportar” y “Respaldo” en un menú ◐ junto al cambio de tema.
