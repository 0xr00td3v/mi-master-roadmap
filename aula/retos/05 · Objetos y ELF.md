[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Del programa a la máquina]]

# ¿Dónde se resuelve el nombre de una función externa?

**Base sugerida** · [[04 · Punteros y reserva]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Un objeto puede dejar [[Def · Símbolo|símbolos]] pendientes. El [[Def · Enlazador|enlazador]] combina definiciones y referencias. La cabecera [[Def · ELF|ELF]] indica clase, arquitectura y ubicación de varias tablas.

Relaciona el símbolo que falta con el [[Def · Archivo objeto|archivo objeto]] que lo define. ¿Qué papel tiene el enlazador?

**Lectura focal** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html). Busca el mecanismo que explica tu predicción.

## Laboratorio
Separa main y suma en dos archivos. Compila con cc -c, inspecciona nm y enlaza. Compara readelf -h del objeto y del programa.

## Prueba sin ayuda
Omite el objeto que define suma. Clasifica la etapa que falla.

> [!tip]- Contraste y criterio de salida
> Guarda ambas tablas y escribe un lector de los primeros cuatro bytes que rechace archivos truncados y reconozca 7f 45 4c 46 como firma, sin afirmar que valida todo ELF.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 5 en [[Manual de estudio]].

**Para profundizar** · [[Del archivo al proceso]]
