# 03 · Auditoría del contenido

Respuesta corta: **sí, hay una falsa sensación de profundidad.** Los textos son, en general, correctos. Pero 1.872 temas, 302 unidades y 182 fichas suman unas pocas decenas de explicaciones reales. El resto son títulos, definiciones de una frase o enlaces a búsquedas.

## Inventario cuantitativo (medido con scripts sobre `b874008`)

### Fichas de `conceptos/` (182)

| Medida | Valor |
|---|---|
| Origen “archivo” (importado de Def o ideas) / “ia” | 175 / 7 |
| Revisión “heredado” / “borrador” / **“revisado”** | 175 / 7 / **0** |
| Núcleo (`nucleo: true`) | 15 |
| Palabras de cuerpo: mínimo / mediana / p90 / máximo | 8 / 74 / 158 / 575 |
| Fichas de 40 palabras o menos | 63 (35 %) |
| Fichas de 120 palabras o menos | 111 (61 %) |
| Cuerpo que repite el campo `mecanismo` (fichas cortas) | 63 |
| `prueba` de plantilla (“Explica X con un ejemplo propio…”) y `problema` vacío | 75 |
| Sin `requiere` | 63 |
| Aisladas: sin requisitos ni dependientes | 62 |
| `relaciones` vacías | 178 |
| Con campo de fuentes | **0** (`principal` es el id de una unidad, no una fuente) |
| Enlazan solo a una búsqueda de Wikipedia (`Special:Search`) | 98 |
| Con algún enlace externo directo que no es Wikipedia | 60 |
| Con fórmula LaTeX | 11 |
| Con sección o línea “Ejemplo” | 100 |
| Enlazan aún a `[[Def · …]]` | 70 |

### Taxonomía de `roadmap/`

| Medida | Valor |
|---|---|
| Unidades | 302, de las cuales 270 tienen procedencia `fuente`, 67 `sintesis` y 28 `decision` |
| Temas | 1.872, con una **mediana de 6 palabras**; son títulos, no lecciones |
| Temas con palabras en inglés | 916 (49 %) |
| Unidades con un capítulo concreto de lectura | 147 de 302 |
| Búsquedas de Wikipedia como “fuente” | 604 |

### Peso real del texto explicativo en la web

En el `data.json` publicado, las 107 páginas `idea` suman unos **50 KB** y las 75 `definicion` unos **60 KB**: es todo el contenido explicativo de conceptos. Las unidades suman 1,76 MB, pero son listas de objetivos en inglés.

## Muestra evaluada (36 conceptos)

Escala 0–2: 0 = ausente, 1 = parcial, 2 = bien. Evaluación propia, hecha leyendo el texto completo de cada ficha. Exactitud se refiere a lo que dice, no a lo que falta.

| Concepto | Área | Pal. | Exact. | Clar. | Rigor | Prof. | Proced. | Ej. | Contra. | Transf. | Valor |
|---|---|---|---|---|---|---|---|---|---|---|---|
| objeto | filosofía | 229 | 2 | 2 | 1 | 2 | 2 (SEP) | 2 | 2 | 2 | **2** |
| evidencia | filosofía | 14 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| modelo | filosofía | 14 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| causalidad | método | 26 | 2 | 2 | 1 | 1 | 0 | 1 | 2 | 1 | 1 |
| reproducibilidad | método | 60 | 2 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| conjunto | matemáticas | 244 | 2 | 2 | 2 | 2 | 0 | 2 | 2 | 2 | **2** |
| relación | matemáticas | 212 | 2 | 2 | 2 | 2 | 0 | 2 | 2 | 2 | **2** |
| función | matemáticas | 236 | 2 | 2 | 2 | 2 | 0 | 2 | 2 | 2 | **2** |
| número natural | matemáticas | 246 | 2 | 2 | 1 | 2 | 0 | 2 | 1 | 2 | **2** |
| número real | matemáticas | 30 | 2 | 1 | 2 | 0 | 0 | 0 | 2 | 1 | 1 |
| límite | matemáticas | 393 | 2 | 2 | 2 | 2 | 2 (OpenStax) | 2 | 2 | 2 | **2** |
| derivada | matemáticas | 574 | 2 | 2 | 2 | 2 | 2 (OpenStax) | 2 | 2 | 2 | **2** |
| vector | matemáticas | 19 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 |
| varianza | estadística | 27 | 2 | 2 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |
| seno | matemáticas | 28 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| energía | física | 151 | 2 | 2 | 1 | 1 | 1 | 2 | 1 | 1 | 1 |
| carga | física | 14 | **1** | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| transistor | electrónica | 16 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| puerta lógica | electrónica | 15 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| CPU | arquitectura | 17 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| registro | arquitectura | 129 | 2 | 2 | 1 | 1 | 1 (nand2tetris) | 2 | 1 | 1 | 1 |
| bit | arquitectura | 148 | 2 | 2 | 1 | 1 | 1 (C11) | 2 | 1 | 1 | 1 |
| byte | C | 160 | 2 | 2 | 2 | 1 | 1 (C11) | 2 | 1 | 1 | 1 |
| C | programación | 18 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 |
| puntero | C | 165 | 2 | 2 | 2 | 1 | 1 (Beej) | 2 | 2 | 1 | 1 |
| memoria | sistemas | 19 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 |
| compilador | lenguajes | 156 | 2 | 2 | 1 | 1 | 1 (Missing Semester) | 2 | 1 | 1 | 1 |
| sistema operativo | sistemas | 14 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| memoria virtual | sistemas | 14 | 2 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 |
| llamada al sistema | sistemas | 147 | 2 | 2 | 1 | 1 | 1 (xv6) | 2 | 1 | 1 | 1 |
| TCP | redes | 19 | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| SQL | datos | 22 | 2 | 1 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| B-tree | algoritmos | 25 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 |
| algoritmo | algoritmos | 22 | 2 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 |
| regresión lineal | IA | 149 | 2 | 2 | 1 | 1 | 1 (D2L) | 2 | 0 | 1 | 1 |
| aprendizaje automático | IA | 17 | 2 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 |

**Lectura de la tabla:**
- **8 de 36** tienen valor pedagógico alto: objeto, conjunto, relación, función, número natural, límite, derivada y, en parte, puntero. Son el núcleo escrito a mano para el piloto.
- **18 de 36** son una o dos frases correctas sin ejemplo, figura ni fuente. Sirven como definición rápida, no como lección.
- **Exactitud:** no se encontraron errores graves. La excepción es **carga**: la ficha se titula “Carga”, pero su mecanismo define la corriente media y nunca define la carga eléctrica.
- **Procedencia:** solo 3 de 36 citan un capítulo o sección concretos (límite, derivada y, en parte, byte, con la norma C11). El resto no tiene fuente o tiene una búsqueda.

## Por qué ocurre

1. Las fichas se generaron por **importación** de Def e ideas con un esquema que obliga a rellenar campos (`problema`, `mecanismo`, `prueba`, `contraste`). Donde no había texto, se rellenó con plantilla o se copió el mecanismo al cuerpo.
2. Los contadores (“1.872 temas”, “302 unidades”) aparecen en el README y en la interfaz como si fueran contenido.
3. No existe un estado “revisado por mí” que el sistema exija.

## Propuesta: dejar de redactar artículos y curar lecturas

La regla nueva: **Atlas no escribe explicaciones largas. Atlas dice qué leer, en qué orden, y qué tienes que poder hacer después.** La explicación la aportan las mejores fuentes existentes, y tu propia síntesis la aportas tú.

Cada concepto tiene cuatro capas, de las cuales solo una exige redacción propia y breve:

| Capa | Quién la escribe | Tamaño | Ejemplo para *Puntero* |
|---|---|---|---|
| 1. Esqueleto | Tú (o la IA como borrador que tú revisas) | 2–4 frases y una pregunta de prueba | “Valor que designa un objeto… ¿Por qué puedes formar p+3 pero no leerlo?” |
| 2. Lecturas ancla | Curadas: enlace a una sección concreta | 1–3 enlaces con localizador | Beej §5; C11 §6.5.6; CS:APP 3.8 |
| 3. Contexto externo | Automático, en caché privada | Resumen y enlace | Resumen de Wikipedia con revisión y licencia; Wikidata QID |
| 4. Tu síntesis | Tú, en el cuaderno | Libre | Nota en Obsidian enlazada a `[[puntero]]` |

**Cobertura** que calcula el validador por concepto:

```text
puntero   esqueleto ✓  lectura-ancla ✓  prueba ✓  prerrequisitos ✓  revisado ✗  mi-síntesis ✗
```

Una ficha entra en la ruta acreditable solo con esqueleto, lectura ancla, prueba y `revisado`. Esto convierte 182 fichas desiguales en una cola de trabajo explícita, sin escribir 1.800 artículos.

## Cifras honestas para la interfaz

Sustituir “302 unidades · 1.872 temas” por algo verdadero:

```text
15 conceptos revisados · 167 por revisar · 55 áreas en el temario
```
