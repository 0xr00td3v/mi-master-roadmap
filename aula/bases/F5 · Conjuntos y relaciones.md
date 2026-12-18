# ¿Cómo se representa una colección?

[[F4 · Número y representación|Anterior]] · [[Antes de programar]] · [[F6 · Funciones y cambio|Siguiente]]

En una biblioteca hay tres ejemplares A, B y C. A y B tienen el mismo título. Ana tiene A y B. Luis tiene C. Dibuja un punto por persona y uno por ejemplar. Traza una flecha por préstamo vigente.

## De contar a relacionar

Un conjunto queda determinado por sus miembros. Repetir un nombre dentro de un conjunto no añade otro miembro. Un par ordenado sí distingue posiciones. El producto cartesiano de dos conjuntos contiene todas las parejas posibles. Una relación selecciona algunas de ellas.

Escribe U = {Ana, Luis} y E = {A, B, C}. Lista los seis pares de U × E. Subraya los préstamos reales. ¿Cuántos quedan si conservas solo la columna de lectores y eliminas repeticiones? ¿Cuántas filas observarías si respetaras todas las apariciones?

> [!tip]- Contraste
> La relación contiene (Ana,A), (Ana,B) y (Luis,C). Quedan dos lectores distintos y tres apariciones. El orden de escritura es accidental. Los resultados de una consulta SQL pueden contener filas repetidas, y el orden requiere una petición explícita.

## Construye la operación desde el papel

Guarda los títulos en una segunda hoja con pares (A, Sol), (B, Sol), (C, Luna). Sustituye cada ejemplar prestado por su título buscando el mismo código. ¿Qué pierdes al guardar solo el nombre y el título? ¿Qué ocurriría si A apareciera con dos títulos en la segunda hoja?

**Origen** · [[codd-1970]] propuso separar la descripción lógica de los datos de los caminos físicos de acceso. Contrasta tu operación a mano con la idea de combinación de relaciones.

**Defensa F5** · Añade una persona sin préstamos. Explica por qué desaparece si solo miras los pares y cómo conservarla. Distingue conjunto vacío, dato ausente y cero.

**Para leer** · [[MSF-Discrete - Matemáticas discretas (CS2023)]] y [relación binaria](https://es.wikipedia.org/wiki/Relaci%C3%B3n_binaria).
