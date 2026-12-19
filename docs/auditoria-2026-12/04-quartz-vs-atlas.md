# 04 · Quartz frente al lector actual

## Qué hace hoy Atlas con Quartz

Casi nada. `web/package.json` depende de `@quartz-community/remark-obsidian` y lo usa como **analizador** de wikilinks y llamadas. La frase “Markdown procesado con Quartz” de `estudio.py web` es técnicamente cierta, pero lleva a pensar que Atlas usa Quartz, y no es así. Todo lo demás (enrutado, búsqueda, grafo, popovers, cuaderno) es código propio: unas 2.500 líneas en `web/*.mjs` y 1.750 de CSS.

## Qué ofrece Quartz v5 (documentación consultada el 18-12-2026)

- **Licencia y mantenimiento.** MIT; la rama por defecto es `v5` y el README se titula “Quartz v5” ([repo](https://github.com/jackyzha0/quartz)). Es un proyecto TypeScript activo, con miles de commits.
- **Funciones incluidas.** Compatibilidad con Obsidian, wikilinks y transclusiones, backlinks, grafo, popovers, búsqueda de texto completo, LaTeX, resaltado de sintaxis, recarga en caliente, reconstrucción incremental y navegación SPA ([sitio](https://quartz.jzhao.xyz/)).
- **Búsqueda.** Usa Flexsearch sobre `contentIndex.json`, con índices separados para título, contenido y etiquetas, y prioriza los títulos ([doc](https://quartz.jzhao.xyz/features/full-text-search)).
- **Grafo.** Es el plugin `@quartz-community/graph`, con opciones como `depth` (1 en local, −1 en global), `repelForce`, `centerForce`, `linkDistance`, `focusOnHover` y `enableRadial` ([doc](https://quartz.jzhao.xyz/features/graph-view)). Usa D3 para la simulación de fuerzas y PixiJS para dibujar con WebGL, y carga ambas solo cuando el grafo entra en pantalla ([plugin](https://github.com/quartz-community/graph)).
- **Plugins.** Transformadores (analizar), filtros y emisores (generar páginas), más componentes JSX en el diseño.

**No verificado aquí:** no se instaló Quartz v5 en este entorno. Su viabilidad con tu contenido es la puerta de la fase 2 del plan (ver 12).

## Cuatro alternativas

- **A. Refactorizar el lector actual.** Seguir con `web/*.mjs`, quitar duplicados y rehacer el grafo.
- **B. Migrar todo a Quartz.** Programa, evidencias y cuaderno como plugins y componentes de Quartz.
- **C. Quartz para leer y Obsidian para escribir, con un motor Python.** Quartz genera la enciclopedia estática (local y Pages). Obsidian es el cuaderno y el editor. Python valida, ordena el programa, registra evidencias, ingiere fuentes y **genera Markdown** (`Hoy.md`, `Programa.md`, la cobertura) que leen Quartz y Obsidian por igual. No hay una segunda aplicación web.
- **D. Híbrido.** Mantener el lector propio, pero adoptar las librerías y patrones de Quartz: una página por archivo, Flexsearch y un grafo con d3-force y canvas.

## Matriz de decisión

Puntuación de 1 (peor) a 5 (mejor). En “coste de migración” y “riesgo”, 5 significa barato o poco riesgo.

| Criterio | Peso | A | B | C | D |
|---|---|---|---|---|---|
| Experiencia de lectura | 12 | 3 | 5 | 5 | 4 |
| Coste de migración | 10 | 5 | 2 | 3 | 3 |
| Calidad de los grafos | 10 | 2 | 5 | 5 | 4 |
| Simplicidad de mantenimiento | 12 | 2 | 3 | 4 | 3 |
| Compatibilidad con Markdown y Obsidian | 12 | 2 | 5 | 5 | 3 |
| Integración con Python | 6 | 5 | 2 | 4 | 5 |
| Publicación en GitHub Pages | 4 | 4 | 5 | 5 | 4 |
| Cuaderno personal | 10 | 2 | 2 | 5 | 3 |
| Personalización | 6 | 5 | 3 | 3 | 5 |
| Rendimiento | 6 | 2 | 5 | 5 | 4 |
| Escalabilidad | 4 | 2 | 5 | 5 | 4 |
| Riesgo de perder funciones | 8 | 5 | 2 | 3 | 4 |
| **Total (sobre 100)** | 100 | **62** | **72** | **87** | **74** |

## Por qué C y no B

- **El cuaderno ya existe y se llama Obsidian.** Tú ya lo usas y la carpeta `.obsidian/` está en el repo. Construir un editor en la web (el cuaderno de `web/cuaderno.mjs`) es reinventar peor algo que ya tienes. Ni Quartz ni el lector propio deberían intentarlo.
- **Lo académico no es una interfaz, es un cálculo.** “Qué toca hoy”, “qué falta para cerrar E2” o “qué repaso venció” se resuelven con Python y se muestran como Markdown generado. Eso se lee igual en Obsidian, en Quartz y en la terminal, y no exige mantener formularios.
- **B obligaría a escribir componentes JSX con estado** (registro de evidencias, programa interactivo) dentro de un generador estático. Es posible, pero es justo la complejidad que quieres evitar. Además, cada versión mayor de Quartz podría romperlos.
- **A conserva la deuda.** El grafo, la búsqueda, el HTML monolítico y el cuaderno habría que rehacerlos de todas formas.

## Lo que se pierde con C, y cómo se compensa

| Se pierde | Compensación |
|---|---|
| Botón “Registrar evidencia” en la web | Una línea en `Entradas.md` (Obsidian) o `estudio.py listo`. Ya existe: `estudio.py obsidian` sincroniza `Entradas.md`. Opcional: un pequeño formulario que solo aparece en localhost |
| Figuras interactivas (la tangente) | Componente de Quartz o bloque HTML con JS incrustado. Hay que portar `web/figuras.mjs`; es la parte más cara |
| Pila “Volver a Derivada” | Se reimplementa como script cliente de unas 50 líneas sobre la navegación SPA de Quartz |
| Control total del CSS | Quartz admite tema y estilos propios; se pierde algo de libertad a cambio de no mantener el lector |

## Condición para decidir

C es la recomendación **condicionada a un experimento de dos o tres días** (fase 2 del plan): Quartz v5 con 30 conceptos reales, sus wikilinks, el grafo local, una figura interactiva portada y `Hoy.md` generado. Si en ese experimento la figura interactiva o la compatibilidad con el frontmatter salen caras, se pasa a **D** sin haber perdido nada, porque el motor Python y el contenido son los mismos en ambas.
