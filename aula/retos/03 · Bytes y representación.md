[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Del programa a la máquina]]

# ¿Cómo se guarda 258?

**Base sugerida** · [[02 · C y contratos]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
258 equivale a 256 + 2. En una máquina de [[Def · Byte|bytes]] de ocho [[Def · Bit|bits]], los dos dígitos [[Def · Hexadecimal|hexadecimales]] inferiores son 02. Al recorrer la memoria desde la dirección menor puedes encontrar primero el byte de mayor o de menor peso.

El [[Def · Endianness|endianness]] se observa recorriendo direcciones crecientes. Compara dos bytes distintos para que el orden sea visible.

**Lectura focal** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf). Busca el mecanismo que explica tu predicción.

## Laboratorio
Dibuja 258 en base dos. Inspecciona un unsigned int mediante const unsigned char * y sizeof. Imprime cada byte con %02x convirtiéndolo a unsigned.

## Prueba sin ayuda
Predice los bytes de 513 antes de ejecutar. ¿Qué parte depende del equipo?

> [!tip]- Contraste y criterio de salida
> Entrega tu visor y dos diagramas. En un entero de 32 bits little endian con bytes de ocho bits espera 02 01 00 00 para 258.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 3 en [[Manual de estudio]].
