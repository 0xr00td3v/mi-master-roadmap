# 14 · Criterios de aceptación

Cada criterio se puede comprobar con una prueba automática o con un paso manual concreto.

## Progreso

- [ ] Cinco éxitos en cinco días consecutivos dejan la etapa en 1, no en 4. *(prueba unitaria)*
- [ ] Un repaso registrado antes de su fecha queda como `practica` y no cambia `repaso`. *(prueba unitaria)*
- [ ] No existe ningún estado de progreso que no proceda de eventos (se retiran Estudiando, Por repasar y Dominado). *(`grep` en `web/` y Playwright)*
- [ ] `estudio.py progreso` sin historial imprime un mensaje de estado vacío con el siguiente paso.

## Datos y privacidad

- [ ] Ningún apunte depende solo de `localStorage`: tras vaciar el almacenamiento del navegador, todas las notas siguen en `ATLAS_HOME/cuaderno`. *(Playwright)*
- [ ] `estudio.py respaldo` produce un archivo que, restaurado en un `ATLAS_HOME` vacío, reproduce el estado de Hoy. *(prueba)*
- [ ] Cero `ResourceWarning` en `python3 -W error::ResourceWarning -B sistema/comprobar.py`.
- [ ] El paquete público no contiene texto literal de CS2023 ni de SWEBOK. *(prueba sobre `data.json` o sobre el sitio)*

## Modelo de contenido

- [ ] Existe exactamente un archivo por concepto; `aula/conceptos/` contiene solo redirecciones o no existe.
- [ ] `grep -r "Def ·" conceptos/ guia/ practica/` devuelve 0.
- [ ] Todo el frontmatter es YAML válido; abrir y guardar una ficha desde las Propiedades de Obsidian no rompe el validador. *(manual, una vez)*
- [ ] Cada concepto tiene un `area` existente entre las 55.
- [ ] Ningún concepto del programa N0–N2 está en `borrador` ni carece de `lecturas` o de `prueba`.
- [ ] Cada `lecturas[].fuente` existe en `biblioteca/`.
- [ ] El validador lista las fichas aisladas; en N0–N2 no queda ninguna.

## Programa

- [ ] Todas las salidas de N0–N2 se pueden alcanzar: sus metas y prerrequisitos están en la ruta.
- [ ] `requiere` no tiene ciclos (ya existe) y `derivada` alcanza `numero-real` por la cadena de prerrequisitos.
- [ ] Hoy propone como máximo 3 repasos y 1 paso nuevo por línea activa.

## Interfaz

- [ ] En un artículo, entre el título y el primer párrafo hay como máximo **una línea** de metadatos y **un botón**. *(Playwright: contar elementos interactivos antes de `#prose p:first-child`)*
- [ ] El menú principal tiene 4 entradas; ninguna pantalla repite enlaces del menú.
- [ ] Medida de línea del texto: 66 caracteres como máximo. *(cálculo en Playwright: ancho del contenedor ÷ ancho medio del carácter)*
- [ ] Contraste AA en temas claro y oscuro. *(axe-core sin violaciones de `color-contrast`)*
- [ ] A 390 px, el primer párrafo del artículo es visible sin desplazarse.
- [ ] Todas las rutas tienen un estado vacío con texto y una acción (`#/curso/<cualquiera>` incluida).
- [ ] Teclado: `/`, `n` y `[` funcionan; el grafo es navegable con Tab y Enter.

## Grafo

- [ ] El grafo local muestra solo conceptos (no Glosario, rutas ni guías) y distingue `requiere` del resto con el estilo de línea.
- [ ] El grafo local permite arrastrar, zoom y clic para navegar, y queda estático con `prefers-reduced-motion`.
- [ ] El global muestra **todas** las fichas, agrupadas por área.
- [ ] La vista pedagógica es un árbol sangrado generado solo con `requiere`, con el estado personal de cada nodo.

## Ingesta

- [ ] Añadir dos veces el mismo DOI o el mismo arXiv id no crea duplicados.
- [ ] Cada respuesta en caché guarda fuente, fecha, revisión o versión, y licencia.
- [ ] Ningún conector hace peticiones sin el User-Agent identificable que exige Wikimedia ni por encima de una petición cada 3 s en arXiv. *(prueba con servidor simulado)*
- [ ] Toda fuente propuesta por la IA pasa por la identificación antes de aparecer en una ficha.

## Rendimiento

- [ ] La primera carga de un artículo transfiere menos de 1 MB, excluidas las fuentes tipográficas en caché.
- [ ] La construcción completa tarda menos de 30 s en la máquina de referencia.
