# Auditoría de Atlas · 18-12-2026

Commit auditado: `b874008` (rama `main`, sin commits posteriores). El repositorio no se modificó: clon aparte, `ATLAS_HOME` temporal, sin commits ni push.

## Documentos

| N.º | Documento | Pregunta que responde |
|---|---|---|
| 01 | [Diagnóstico real](01-diagnostico-real.md) | ¿Qué funciona, qué solo lo aparenta, qué está duplicado? |
| 02 | [Interfaz y experiencia](02-auditoria-ui-ux.md) | ¿Por qué se siente confuso? Especificación tipográfica y perfiles |
| 03 | [Contenido](03-auditoria-contenido.md) | ¿Cuánta profundidad hay realmente? Inventario y 36 conceptos evaluados |
| 04 | [Quartz frente a Atlas](04-quartz-vs-atlas.md) | Matriz de decisión entre cuatro opciones |
| 05 | [Arquitectura propuesta](05-arquitectura-propuesta.md) | Carpetas, esquemas y tecnologías |
| 06 | [Grafo de conocimiento](06-grafo-de-conocimiento.md) | Tres vistas; árboles reales de prerrequisitos |
| 07 | [Ingesta y fuentes](07-ingesta-y-fuentes.md) | Qué se puede automatizar, guardar y redistribuir |
| 08 | [Metodología](08-metodologia-de-aprendizaje.md) | Qué técnicas tienen respaldo; intervalos y sesiones |
| 09 | [Programa académico](09-programa-academico.md) | Orden, huecos y tres líneas paralelas |
| 10 | [Cuaderno científico](10-cuaderno-cientifico.md) | Por qué Obsidian y cómo integrar el papel |
| 11 | [Wireframes](11-wireframes.md) | Cinco pantallas en vez de doce |
| 12 | [Plan de migración](12-plan-de-migracion.md) | Fases F0–F6 reversibles |
| 13 | [Prioridades](13-prioridades.md) | Qué hacer primero y qué no hacer |
| 14 | [Criterios de aceptación](14-criterios-de-aceptacion.md) | Cómo comprobar cada cosa |
| 15 | [Prompt para Codex](15-prompt-para-codex.md) | Instrucciones para F0 y F1 |

Las capturas y los scripts de la auditoría se entregaron aparte, fuera del repositorio. El estado de aplicación está en [ESTADO.md](ESTADO.md).

## Respuesta a la pregunta final

**¿Usaría el Atlas actual a diario durante diez años?** No en su forma actual, pero sí su núcleo. Hoy te pide decidir demasiado (qué control pulsar, qué grafo creer, qué versión del concepto es la buena) y te da menos de lo que promete: 1.872 temas que en su mayoría son títulos. Además, el registro de progreso puede decirte “consolidado” sin serlo, y los apuntes pueden desaparecer con el navegador.

**Eliminaría** los almacenes duplicados (Def, `ideas.tsv` y las marcas manuales de progreso), el cuaderno web, la mitad de los controles del artículo, la navegación triplicada y las cifras que inflan.

**Conservaría** el validador, los ids estables, el registro de eventos, el orden por prerrequisitos, la caché de Wikipedia con licencia, el índice FTS5, la pila “Volver”, las figuras interactivas, las bases F1–F7 y los siete artículos del núcleo.

**Reconstruiría** el modelo de concepto (YAML, una fuente y lecturas ancla), el programa en tres líneas paralelas y los grafos (local con fuerzas, global agrupado y árbol pedagógico).

**Automatizaría** la identidad (Wikidata), el contexto (resumen de Wikipedia en caché), los metadatos de papers (arXiv, OpenAlex y Crossref), la cobertura de cada concepto y la página Hoy. **No automatizaría** las explicaciones ni la evidencia.

**Para que estudiar sea natural:** abrir Hoy, ver dos repasos y un paso nuevo, leer la lectura ancla en Atlas, escribir en Obsidian al lado, defender la prueba en papel y registrar una línea. Nada más que configurar.

**La siguiente versión** no debería ser “Atlas 3”, sino **Atlas más pequeño**: un esquema, cinco pantallas y un cuaderno que ya existe, con la profundidad delegada en los mejores libros y cursos del mundo y tu síntesis en tus propias palabras.

## Lo que no se verificó

- Quartz v5 no se instaló: la recomendación C está condicionada al experimento F2.
- No se probó la edición en Obsidian: T-01 se basa en su documentación oficial de propiedades.
- No se simularon varios días de uso en la web ni se probaron la vista de PDF y el panel de Wikipedia en vivo, por las restricciones de red del entorno.
- Las capturas multirresolución se hicieron solo para la portada y Derivada.
- No se hizo un prototipo visual del grafo de fuerzas.
- Las licencias marcadas como “por verificar” en 07 deben confirmarse antes de automatizar.
- La evaluación de los 36 conceptos es un juicio experto sobre el texto, no una revisión por pares.

## Referencias consultadas

- Quartz: [repositorio](https://github.com/jackyzha0/quartz), [sitio](https://quartz.jzhao.xyz/), [grafo](https://quartz.jzhao.xyz/features/graph-view), [búsqueda](https://quartz.jzhao.xyz/features/full-text-search), [plugin de grafo](https://github.com/quartz-community/graph)
- Obsidian: [propiedades](https://obsidian.md/help/properties)
- Wikimedia: [política de acceso](https://www.mediawiki.org/wiki/Wikimedia_APIs/Access_policy)
- arXiv: [condiciones de la API](https://info.arxiv.org/help/api/tou.html)
- OpenAlex: [autenticación y límites](https://help.openalex.org/api/authentication/)
- Crossref: [acceso y límites](https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/)
- Semantic Scholar: [API](https://semanticscholar.org/product/api)
- MIT OCW: [condiciones](https://www.ocw.mit.edu/pages/privacy-and-terms-of-use/)
- Repetición espaciada: [benchmark de algoritmos](https://expertium.github.io/Benchmark.html)
- Literatura de aprendizaje: fichas del propio repositorio en `biblioteca/` (dunlosky-2013, roediger-karpicke-2006, cepeda-2006, rohrer-taylor-2007, kirschner-2006, kalyuga-2003, chi-1989, ericsson-1993, macnamara-2014, barnett-ceci-2002)
