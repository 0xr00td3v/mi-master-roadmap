# 01 · Diagnóstico real de Atlas

Auditado el commit `b874008` (el de referencia de Atlas 2.0). Es el último de `main`: no hay commits posteriores a fecha 18-12-2026. Clon limpio, `ATLAS_HOME` en una carpeta temporal y ningún cambio en el repositorio.

## Resumen en cinco frases

1. Atlas 2.0 dejó la migración a medias. Ahora conviven **cinco almacenes de conceptos**, cuando antes eran cuatro.
2. El motor (validador, ids estables y registro de eventos) es sólido. Hay que conservarlo.
3. El contenido es mucho más delgado de lo que aparenta. La mediana de una ficha es de 74 palabras, y 175 de las 182 fichas nunca se revisaron.
4. La repetición espaciada no respeta sus propios intervalos, y los apuntes viven solo en `localStorage`. Son los dos problemas P0.
5. La interfaz no falla por estética, sino por acumulación: unos diez controles aparecen antes de la primera frase de cada artículo.

## Qué se ejecutó

| Comando | Resultado | Observación |
|---|---|---|
| `python3 -B sistema/comprobar.py` | 41 pruebas OK en 9,2 s · 0 errores, 11.982 enlaces | Muchos `ResourceWarning: unclosed database`, de conexiones SQLite que nunca se cierran |
| `python3 estudio.py web construir` | OK en 5,6 s | Genera `web/dist/index.html` de **8,2 MB** |
| `python3 estudio.py web validar` | 0 fallos | Las pruebas de nodo no comprueban la experiencia de uso |
| `python3 estudio.py web` | Servidor en 4321 · carga 0,33 s · 20 MB de heap | Medido con Playwright y Chrome |
| `python3 estudio.py programa` | 8 etapas | E0 y E2 tienen conceptos “En revisión” que bloquean su salida |
| `python3 estudio.py hoy` | Recomienda Objeto | Correcto |
| `python3 estudio.py progreso` | **No imprime nada** sin historial | No hay estado vacío |

## Cómo funciona realmente

```mermaid
flowchart LR
  subgraph Datos en Git
    R[roadmap/ 302 unidades<br/>1.872 temas]
    C[conceptos/ 182 fichas]
    D[aula/conceptos/ 111 Def]
    I[aula/capas/ideas.tsv 100]
    B[aula/bases F1–F7]
    P[rutas/principal.yml]
  end
  S[sistema/sitio.py + atlas.integrate] --> J[data.json 7,2 MB]
  R & C & D & I & B & P --> S
  J --> W[web/dist/index.html 8,2 MB]
  W --> LS[(localStorage<br/>apuntes, marcas, listas)]
  W -->|POST /api/eventos| DB[(ATLAS_HOME/progreso.db)]
  CLI[estudio.py listo/hoy] --> DB
```

`sistema/atlas.py:integrate()` lee `conceptos/` y, para cada ficha, **fusiona** su texto en una página `idea-*` que ya existía porque venía de `ideas.tsv`. Las Def de `aula/conceptos/` siguen siendo páginas aparte, y 70 fichas enlazan a ellas en el cuerpo (`[[Def · Array]]`). El navegador recibe las 820 páginas de golpe, en un único JSON incrustado.

## Inventario de funcionalidades

| Funcionalidad | Estado | Evidencia |
|---|---|---|
| Validación de enlaces, anclas y ciclos | Completa | `sistema/motor/validar.py`, 0 errores |
| Programa ordenado por `requiere` | Completa en el motor, débil en los datos | `atlas.order()` y `program()` son correctos; los prerrequisitos están mal (ver 03) |
| Registro de evidencias | Completa | `atlas.store()`: idempotente, con id por hash y migración del JSON antiguo |
| Repetición espaciada | **Aparenta estar completa** | `atlas.states()` no comprueba que el repaso haya vencido (A-01) |
| Cuaderno | Parcial | `textarea` con plantillas, guardado en `localStorage` (A-02) |
| Grafo local | Aparenta estar completo | SVG radial fijo con 8 vecinos y relaciones sin tipo (U-02) |
| Grafo global | Aparenta estar completo | dagre por capas sobre 107 “ideas”, sin las 182 fichas (U-03) |
| Wikipedia | Completa en local | `recursos.wiki()` guarda revisión, licencia y atribución |
| Búsqueda FTS5 de PDF | Completa en CLI | `estudio.py indexar/consultar`; no aparece en la web |
| “Procesado con Quartz” | **Engañoso** | Solo usa `@quartz-community/remark-obsidian` como analizador; no hay Quartz |
| Curso `#/curso/<id>` | Rota con ids de concepto | Pantalla vacía con un único enlace “Elegir una ruta” |

## Hallazgos principales

### A-01 · La repetición espaciada no respeta los intervalos
- **Prioridad:** P0
- **Área:** progreso
- **Archivo o componente:** `sistema/atlas.py`, `states()`, líneas ~187–203
- **Evidencia:** cinco éxitos en cinco días seguidos llevan a la etapa 4, la del intervalo de 30 días. Éxitos los días 0, 1 y 15 dan “Consolidado”. Reproducido con `states([event(...)])`.
- **Problema:** cualquier éxito en un día distinto avanza la etapa, aunque el repaso no haya vencido.
- **Consecuencia para el estudiante:** repasar a diario durante una semana se registra como consolidación a largo plazo. La métrica premia la insistencia, no la retención.
- **Causa raíz:** falta la condición `día >= repaso_previsto`.
- **Solución recomendada:** un repaso solo cuenta si ocurre a partir de la fecha prevista. Antes de ella se registra como “práctica”, sin avanzar la etapa.
- **Alternativas:** FSRS (ver 08). Hoy no se justifica.
- **Esfuerzo estimado:** 1–2 horas con pruebas.
- **Riesgo de migración:** bajo; los eventos no cambian, solo se recalculan.
- **Criterio de aceptación:** cinco éxitos en días consecutivos dejan la etapa en 1.
- **Prueba de verificación:** prueba unitaria con las tres secuencias de este hallazgo.

### A-02 · Los apuntes viven solo en el navegador
- **Prioridad:** P0
- **Área:** cuaderno y datos
- **Archivo o componente:** `web/base.mjs:246–254` (`profileKey = 'atlas-roadmap:' + location.pathname + ':v1'`); el cuaderno muestra “Solo en este navegador”
- **Problema:** notas, listas y marcas de lectura van a `localStorage`, aunque exista un servidor local y `ATLAS_HOME`.
- **Consecuencia:** borrar los datos del navegador, cambiar de navegador o cambiar la ruta (la clave incluye `pathname`) pierde los apuntes sin aviso.
- **Causa raíz:** el servidor solo acepta `/api/eventos` y `/api/wiki`.
- **Solución recomendada:** los apuntes son archivos Markdown en `ATLAS_HOME/cuaderno/`, editados en Obsidian (ver 10). La web solo los enlaza.
- **Esfuerzo estimado:** 1–2 días.
- **Riesgo de migración:** medio; hay que exportar lo que ya está en `localStorage` antes de cambiar nada.
- **Criterio de aceptación:** cerrar y vaciar el navegador no borra ninguna nota.
- **Prueba de verificación:** Playwright escribe una nota, borra el almacenamiento y la encuentra en disco.

### A-03 · Dos sistemas de progreso con vocabularios distintos
- **Prioridad:** P1
- **Archivo o componente:** `web/base.mjs:262` (Estudiando, Por repasar, Con dudas, Dominado, en `localStorage`) frente a `web/programa.mjs:15–54` (Sin empezar, En curso, Demostrado, Consolidado, a partir de eventos)
- **Evidencia:** la leyenda del grafo usa el primer vocabulario y el programa el segundo. El selector del artículo dice “Sin explorar”.
- **Consecuencia:** puedes marcar “Dominado” algo que nunca demostraste. Contradice la regla del propio sistema.
- **Solución recomendada:** eliminar las marcas manuales. Un único estado calculado a partir de eventos, más una bandera libre “tengo dudas”.
- **Esfuerzo estimado:** medio día.

### C-01 · Cinco almacenes de conceptos
- **Prioridad:** P1
- **Archivo o componente:** `conceptos/` (182), `aula/conceptos/` (111 Def), `aula/capas/ideas.tsv` (100), `aula/bases/` (7), los temas de `roadmap/` (1.872); `atlas.integrate()`
- **Evidencia:** 70 fichas enlazan a `Def ·`. Al buscar “memoria” salen dos resultados con el mismo título (Concepto y Ruta). La página de Derivada enlaza a `Atlas por capas#Función` y a `Def · Derivada`.
- **Consecuencia:** no sabes cuál es la versión buena, y cada corrección hay que hacerla en varios sitios.
- **Causa raíz:** la migración copió las Def a `conceptos/` sin retirar los originales ni reescribir los enlaces.
- **Solución recomendada:** terminar la migración (ver 12, fase 1). `conceptos/` es la única fuente, las Def se convierten en redirecciones y `ideas.tsv` se retira.
- **Esfuerzo estimado:** 2–3 días con un script de migración y pruebas.

### C-02 · Nada está revisado y no hay fuentes por concepto
- **Prioridad:** P1
- **Evidencia:** 175 fichas tienen `revision: "heredado"` y 7 tienen `borrador`; **ninguna está revisada**. Ningún campo `fuentes` existe. El campo `principal` contiene el id de una unidad, pero `integrate()` lo valida como “Fuente”.
- **Consecuencia:** el sistema no puede decirte qué es fiable. Era una de tus quejas explícitas.
- **Solución recomendada:** sustituir `principal` por `lecturas: [{fuente, localizador}]` apuntando a la biblioteca, y exigir al menos una para entrar en la ruta acreditable.

### C-03 · Contenido mucho más delgado de lo que aparenta
- **Prioridad:** P1
- **Evidencia:** la mediana es de 74 palabras por ficha. 63 fichas tienen 40 palabras o menos, y en ellas el cuerpo repite el campo `mecanismo`. 75 tienen la `prueba` de plantilla “Explica X con un ejemplo propio y un caso límite” y el `problema` vacío. 98 enlazan solo a una búsqueda de Wikipedia. El artículo de SQL es una frase que aparece dos veces en la misma página.
- **Consecuencia:** falsa sensación de profundidad. Ver 03.

### C-04 · Conceptos asignados a unidades equivocadas
- **Prioridad:** P1
- **Evidencia:** `modelo` está en `cs-dm-nosql` (Sistemas NoSQL), `evidencia` en `cs-hci-user`, `vector` en `cs-ar-quantum` (Arquitecturas cuánticas), `cpu` en `cs-fpl-code` (Generación de código) y `memoria` en `cs-spd-embedded`.
- **Consecuencia:** las migas de pan y la clasificación engañan.
- **Causa raíz:** asignación automática a una unidad de 302 sin revisión.
- **Solución recomendada:** asignar los conceptos a un **área** (55), no a una unidad. Las unidades quedan como temario de referencia.

### C-05 · Prerrequisitos pedagógicamente incorrectos
- **Prioridad:** P1
- **Evidencia:** `distancia` requiere `numero` (natural), no números reales ni valor absoluto. `limite` no requiere `real`. `ml` solo requiere `funcion` y `datos`, sin probabilidad, álgebra lineal ni derivadas. `puntero` no requiere dirección, tipo ni array. 62 fichas están aisladas, sin requisitos ni dependientes. Árboles completos en 06.
- **Consecuencia:** el orden que calcula el motor es correcto para datos incorrectos.

### P-01 · El programa tiene inversiones y etapas que no se pueden cerrar
- **Prioridad:** P1
- **Evidencia:** la salida de E2 exige la diferencia central en C, pero `diferenciacion-numerica` e `implementacion-c` están excluidas por ser borradores. Datos y algoritmos (E5) va después de xv6 (E4). El álgebra lineal aparece por primera vez en E6. Suma y fracción aparecen en E2, después de los punteros. Ver 09.

### U-01 · Diez controles antes de la primera frase
- **Prioridad:** P1
- **Archivo o componente:** `web/vistas.mjs:article()`; capturas `08`, `09` y `10`
- **Evidencia:** Programa, Registrar evidencia, Fundamentos, Wikipedia, Modo estudio, Dificultad, Listas, Mi espacio, Guía del Atlas y Fuentes externas. Además, la barra lateral tiene dos grafos con relaciones distintas (“Conexiones” y “Mapa conceptual”).
- **Consecuencia:** carga cognitiva antes de leer y sensación de herramienta, no de libro.
- **Solución recomendada:** una sola línea de estado bajo el título. Todo lo demás va al final del artículo o al margen (ver 02 y 11).

### U-02 y U-03 · Grafos
Ver 06. El local es un SVG radial fijo (`web/estudiar.mjs:localGraph`) que mezcla nueve fuentes de relación e incluye páginas que no son conceptos, como “Glosario”. El global es un layout dagre ilegible (captura `13`).

### T-01 · El frontmatter no es compatible con Obsidian
- **Prioridad:** P1
- **Archivo o componente:** `sistema/atlas.py:concept()` exige un campo por línea con valor JSON (`line.split(": ", 1)`)
- **Evidencia:** la [documentación de Obsidian](https://obsidian.md/help/properties) indica que en las propiedades cada valor de una lista va en su propia línea con guion, y que las propiedades anidadas no están soportadas en la interfaz. Esto último afecta a `relaciones: {}`.
- **Consecuencia:** editar una ficha desde el panel de Propiedades de Obsidian reescribe las listas en bloque y **rompe el build**. Es una hipótesis basada en esa documentación; no se probó con Obsidian abierto.
- **Solución recomendada:** analizar YAML de verdad (PyYAML o un subconjunto estricto) y aplanar `relaciones` en claves de primer nivel (`contrasta_con:`, `se_aplica_en:`).

### T-02 · Un HTML de 8,2 MB con todo dentro
- **Prioridad:** P2
- **Evidencia:** 7,2 MB son un JSON incrustado con las 820 páginas, y 1,76 MB corresponden al texto de las unidades (en inglés). Se carga rápido en local (0,33 s), pero escala mal y en móvil pesa.
- **Solución recomendada:** una página estática por artículo y un índice de búsqueda aparte. Es lo que ya hace Quartz (ver 04).

### T-03 · Conexiones SQLite sin cerrar
- **Prioridad:** P3
- **Evidencia:** `with sqlite3.connect(...)` confirma la transacción, pero no cierra la conexión. Aparecen decenas de `ResourceWarning` en las pruebas.
- **Solución recomendada:** `contextlib.closing`.

### T-04 · La construcción pública incluye texto literal de CS2023 y SWEBOK
- **Prioridad:** P1, si se publica en Pages
- **Evidencia:** `web/publicacion.txt` lista 489 rutas de `roadmap/`, y las 302 unidades del `data.json` público contienen objetivos y temas literales. El propio `sistema/Limitaciones y mejoras.md` (punto 4) pide revisar ese material antes de publicar.
- **Solución recomendada:** sacar las unidades de la lista pública, o publicar solo el código, el título traducido y un enlace.

## Lo que hay que conservar

- `sistema/motor/validar.py` y `comprobar.py`, con la integración continua.
- Los ids estables y las zonas `%% gen %%`.
- `atlas.store()`: registro de eventos que solo se añade, idempotente, con migración segura.
- `atlas.order()`: ordenamiento topológico con detección de ciclos.
- `recursos.wiki()`, que guarda revisión, licencia y atribución, y el índice FTS5 de PDF.
- La pila “Volver a Derivada”, que conserva el hilo de exploración y funciona bien (capturas `09` y `20`).
- Las figuras interactivas (la tangente en Derivada) y KaTeX.
- Las 7 bases F1–F7 y las fichas del núcleo (objeto, conjunto, relación, función, número, límite, derivada): son el mejor contenido del repo, con 212–574 palabras, ejemplo, contraejemplo y prueba.
- La biblioteca en CSL JSON.

## Riesgos de seguir ampliando sin consolidar

1. Cada funcionalidad nueva lee de los cinco almacenes, y la deuda crece de forma combinatoria.
2. Más fichas automáticas de 20 palabras aumentan la falsa profundidad.
3. Un HTML monolítico con más contenido pierde rendimiento en móvil.
4. Si los apuntes siguen en `localStorage`, perder datos es cuestión de tiempo.

## Qué no se pudo comprobar

- La edición real en Obsidian; T-01 se infiere de la documentación oficial.
- Una sesión de estudio de varios días con una persona real.
- La portada después de varios días simulados, la vista de PDF y el panel de Wikipedia en vivo, que necesita red hacia Wikimedia y estaba bloqueada.
- Las capturas en las cinco resoluciones de todas las pantallas; se hicieron para Derivada y la portada.
