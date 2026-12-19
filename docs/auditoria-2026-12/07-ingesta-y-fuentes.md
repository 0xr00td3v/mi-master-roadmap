# 07 · Ingesta y fuentes externas

## Objetivo

Que Atlas **apunte** a las mejores fuentes y **guarde en privado** lo que se pueda guardar, sin mantener una copia de Wikipedia ni redactar lo que ya está bien explicado en otro sitio. La ingesta propone; tú confirmas.

## Fuentes

Marcadas con ✔ las condiciones verificadas en la documentación oficial durante esta auditoría (enlace en la columna). El resto está como “por verificar”: es conocimiento habitual, pero hay que confirmarlo en la página de licencia antes de automatizar.

| Fuente | API o exportación | Qué guardar | Redistribuir | Límites y autenticación | Relación con Atlas |
|---|---|---|---|---|---|
| **Wikipedia** | REST de Wikimedia (resumen por título) y Action API | Resumen, revisión y URL en la caché privada | Texto bajo CC BY-SA: atribución y misma licencia. No mezclar en tus fichas | ✔ User-Agent con contacto obligatorio, o `Api-User-Agent` desde el navegador ([política](https://www.mediawiki.org/wiki/Wikimedia_APIs/Access_policy)). Límites globales desde marzo de 2026 | Contexto externo (capa 3) |
| **Wikidata** | SPARQL y API de entidades | QID, etiquetas ES/EN y alias | CC0, por verificar | Mismo User-Agent | Identidad del concepto: `wikidata: Q…` y desambiguación (memoria en informática frente a neurociencia) |
| **Wikimedia Commons** | API de archivos | Enlace y metadatos de la figura | Licencia **por archivo** | — | Figuras con su atribución |
| **Kiwix** | Archivos ZIM sin conexión | El ZIM completo, privado | Hereda la licencia del contenido | — | Lectura sin red, opcional |
| **arXiv** | API Atom, OAI-PMH | Metadatos; PDF solo para uso personal | ✔ Metadatos CC0; e-prints sin redistribución salvo licencia ([condiciones](https://info.arxiv.org/help/api/tou.html)) | ✔ Una petición cada 3 s y una conexión | Ficha de biblioteca `tipo: preprint`, `revisada_por_pares: no` |
| **OpenAlex** | API REST y volcados | Metadatos, citas y conceptos | Datos gratuitos; licencia por verificar (se indica CC0) | ✔ Sin clave: 10 peticiones/s; clave gratuita: 30/s y presupuesto diario ([autenticación](https://help.openalex.org/api/authentication/)) | Encontrar artículos fundacionales y su impacto |
| **Crossref** | API REST | Metadatos por DOI | Metadatos abiertos | ✔ Pool público: 5/s por DOI y 1/s en listas; *polite* con `mailto`: 10/s y 3/s ([acceso](https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/)) | Verificar que una referencia existe |
| **Semantic Scholar** | Academic Graph API | Metadatos, citas y recomendaciones | Según su licencia de API | ✔ Sin clave comparte 1.000/s con todos los usuarios anónimos; con clave, 1/s inicial ([API](https://semanticscholar.org/product/api)) | Papers relacionados, opcional |
| **MIT OCW** | Sin API documentada; descargas por curso | Enlace al curso o lección, y PDF en privado | ✔ CC BY-NC-SA 4.0, con atribución a MIT y al autor ([condiciones](https://www.ocw.mit.edu/pages/privacy-and-terms-of-use/)) | — | Lectura ancla de cursos completos |
| **OpenStax** | Sin API pública estable documentada | Enlace a sección | CC BY 4.0 en la mayoría de libros, por verificar libro a libro | — | Lectura ancla de matemáticas y física |
| **Stanford, Berkeley, CMU** | No | Enlace al programa del curso | Variable; normalmente todos los derechos reservados | — | Referencia de currículo (ver 09) |
| **NIST DLMF** | No | Enlace a ecuación o sección | Por verificar | — | Referencia formal de funciones especiales |
| **Documentación del kernel de Linux** | Fuentes en el repo del kernel (RST) | Clon local | GPL-2.0, por verificar archivo a archivo | — | Lectura ancla de sistemas |
| **MDN** | Contenido en GitHub (`mdn/content`) | Clon o enlaces | Prosa CC BY-SA 2.5, por verificar | — | Web |
| **cppreference** | Volcados descargables | Enlaces | CC BY-SA y GFDL, por verificar | — | C y C++ |
| **GitHub** | REST y GraphQL | Repos marcados, issues y PR propios | Licencia de cada repo | Token personal para límites altos | Proyectos y contribuciones |
| **Platzi** | No se encontró API pública | Tu catálogo manual: curso, clase, certificado | No | Cuenta personal | Entrada en el cuaderno, no en la biblioteca pública |
| **PDF y libros propios** | Local | `documentos/` + índice FTS5 (ya existe) | **Nunca** | — | Lecturas ancla privadas con localizador de página |

**No se inventan endpoints.** El código ya implementado en `sistema/recursos.py` y `sistema/arxiv.py` es la referencia. Antes de añadir una fuente nueva, el conector debe citar en un comentario la página oficial de su API y su licencia.

## Canal de ingesta

```mermaid
flowchart LR
  A[Descubrir<br/>búsqueda, URL pegada, DOI] --> B[Identificar<br/>DOI, arXiv id, QID, ISBN]
  B --> C[Normalizar<br/>ficha biblioteca/*.yml]
  C --> D[Deduplicar<br/>por identificador, luego título+año]
  D --> E[Clasificar<br/>tipo de fuente, área, conceptos candidatos]
  E --> F{Tú revisas}
  F -->|acepta| G[Indexar<br/>FTS5 + enlace en concepto.lecturas]
  F -->|rechaza| X[Descartada, recordada para no reproponer]
  G --> H[Presentar<br/>sección Lecturas del artículo]
```

- **Bandeja:** `ATLAS_HOME/bandeja/*.yml`. Ya existe para Wikidata y OpenAlex; se unifica con el resto.
- **Deduplicación:** primero por identificador fuerte (DOI, arXiv, QID, ISBN). Si no hay, por título normalizado más año.
- **Actualización:** cada caché guarda `fecha` y `revision`. `estudio.py actualizar --mayor-que 90d` refresca lo antiguo.

## Separar el tipo de afirmación

Cada fuente y cada bloque mostrado lleva una etiqueta visible:

| Etiqueta | Ejemplo | Cómo se muestra |
|---|---|---|
| Explicación propia | Esqueleto revisado | Texto normal |
| Borrador de IA | `autor_esqueleto: ia` sin revisar | Borde lateral gris y la palabra “Borrador” |
| Enciclopedia | Resumen de Wikipedia | Bloque citado, con licencia y revisión |
| Documentación oficial | Norma C11, documentación del kernel | Icono de documento y localizador |
| Libro o curso | OpenStax, OCW | Cita con capítulo |
| Investigación revisada | Artículo con DOI en revista | Cita |
| Preprint | arXiv | “Sin revisión por pares” |
| Opinión o divulgación | Blog, vídeo | “Divulgación” |
| Evidencia experimental propia | Tu experimento | Enlace al cuaderno |

**Regla para la IA:** puede proponer conceptos, relaciones y preguntas, siempre como borrador. **No puede** añadir una fuente que no pase por la identificación (DOI, arXiv, URL que responde y título que coincide). Esto evita referencias inventadas.
