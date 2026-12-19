# Atlas 2 · De la pregunta a la evidencia

## Tu primera sesión

Ejecuta `python3 estudio.py web` desde la raíz. Abre http://127.0.0.1:4321/ y mantén la terminal abierta.

1. **Hoy** recomienda un repaso vencido o el primer paso sin demostrar. Al empezar abre Objeto. Dedica cinco minutos a dibujar dos ejemplares de una edición. ¿Qué contarían el bibliotecario y la editorial?
2. Dedica diez minutos a la lectura principal de F1. Cambia la etiqueta de un ejemplar y explica qué conserva su identidad. En **Explorar** puedes seguir conexiones, consultar la biblioteca o guardar una duda en Pendientes desde la vista previa.
3. Cierra la explicación. Dedica quince minutos a transferir tu criterio a dos fotos digitales. Busca un contraejemplo cambiando la resolución de una copia.
4. Fecha la hoja y pulsa Registrar evidencia. Incluye el folio y tu razonamiento. Marca la casilla si puedes defender la respuesta sin consultar. Si fallas, explica el error y deja la casilla vacía. El registro se basa en tu autoevaluación.

El Programa completo muestra las ocho etapas y el piloto experimental de quince fichas. Las metas son pensar con precisión, entender C y la máquina, aproximar el cambio, construir un procesador, investigar sistemas operativos, implementar un índice B-tree, reproducir un experimento y preparar una contribución. Las marcas de lectura libre no acreditan el programa.

## Terminal, respaldo y Obsidian

```bash
python3 estudio.py programa
python3 estudio.py hoy
python3 estudio.py progreso
python3 estudio.py exportar-eventos > ~/atlas-eventos.json
python3 estudio.py importar-eventos ~/atlas-eventos.json
```

Usa `python3 estudio.py listo objeto "tu evidencia real"` o `python3 estudio.py reintentar objeto "qué falló"`. Sustituye los ejemplos por tu trabajo. También se admiten F1 a F7 y números de reto de 1 a 15.

Los intentos distinguen Sin empezar, En curso, Demostrado y Consolidado. Para consolidar, supera la prueba inicial y dos repasos con al menos catorce días entre el primero y el último repaso. Los intervalos son 1, 3, 7, 14 y 30 días. Un repaso solo cuenta en su fecha prevista o después: un éxito anterior queda como práctica y no adelanta el calendario. Un fallo reinicia la secuencia.

Servidor local y CLI comparten `~/.local/share/atlas/progreso.db`. Configura ATLAS_HOME para cambiar la carpeta privada en ambos clientes. Recarga tras registrar desde otro cliente. El historial anterior de aula/avance.json se importa una vez sin borrar el original. En la copia HTML y Pages, Mi espacio permite exportar e importar evidencias del navegador. Haz otra copia desde Mis apuntes para conservar notas, listas y marcas.

Ejecuta `python3 estudio.py obsidian` y abre la carpeta cuaderno que imprime como bóveda personal. Hoy.md se regenera. Añade líneas a Entradas.md con fecha real y evidencia propia.

```text
- [x] objeto | 2026-01-10 | Carpeta E0, folio 3, defendí mi criterio
- [ ] reto-F1 | 2026-01-11 | Me falta comparar dos ediciones
```

Repite el comando para sincronizar. Conserva las líneas anteriores. Cada línea modificada se considera un evento nuevo. Consulta los artículos desde la bóveda del repositorio. Para planificar retos y cursos usa `python3 estudio.py semana 45,60,0,60,45,90,15 --curso "Platzi Git"`.

## Buscar fuentes

- `python3 estudio.py wikipedia derivada` guarda el resumen con revisión, fecha, licencia y atribución. Usa --actualizar para renovarlo o `--idioma en --titulo Derivative` para elegir un título exacto. En la web local selecciona el idioma bajo Wikipedia. La consulta envía el título al servicio. La copia autónoma ofrece el enlace externo.
- `python3 estudio.py wikidata "derivada"` y `python3 estudio.py openalex "numerical differentiation"` guardan candidatos en la bandeja privada. Revisa autoría y pertinencia. Las API externas pueden exigir credenciales o limitar consultas.
- `python3 estudio.py arxiv buscar "numerical differentiation" --categoria math.NA` busca prepublicaciones.
- Guarda PDF personales en documentos dentro de ATLAS_HOME. Usa `python3 estudio.py indexar` y `python3 estudio.py consultar "memoria virtual"`. El índice FTS5 se reconstruye con fichas públicas, resúmenes, documentos y cuaderno. Los PDF necesitan pdftotext de Poppler. Los escaneos requieren OCR previo.

## Ampliar el programa

Crea un borrador privado con `python3 estudio.py proponer "Ejemplo nuevo" cs-msf-discrete https://example.org`. Aparece en `ATLAS_HOME/bandeja`. Completa el texto y las propiedades. Para incorporarlo, muévelo a `conceptos/` y añade su ruta en `web/publicacion.txt`.

Las fichas usan YAML estándar: puedes editarlas desde el panel de Propiedades de Obsidian. Campos obligatorios: `id` (igual al nombre del archivo), `titulo`, `area`, `requiere`, `prueba`, `estado_redaccion` (`borrador`, `sin-revisar` o `revisado`) y `autor_esqueleto` (`propio`, `ia` o `importado`). Opcionales: `aliases`, `temario`, `recomienda`, `mecanismos`, `se_aplica_en`, `contrasta_con`, `parte_de`, `lecturas`, `problema`, `mecanismo`, `contraste`, `nucleo`.

Solo `requiere` determina el orden. Un borrador entra en la ruta como **tarea de verificación**: contrasta la ficha con su lectura, prueba los ejemplos y cambia `estado_redaccion: revisado` solo después de verificar. Las fichas importadas del sistema anterior están como `sin-revisar`: puedes estudiarlas, pero ninguna afirmación suya está contrastada por ti todavía.

Ejecuta `python3 -B sistema/comprobar.py` y `python3 estudio.py web validar` antes de publicar. Durante la primera semana registra el punto donde perdiste el hilo, qué fuente ayudó y qué pudiste repetir al día siguiente.
