[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Del programa a la máquina]]

# ¿Cómo se construye una suma con puertas?

**Base sugerida** · [[06 · Procesador de juguete]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
En un [[Def · Sumador completo|sumador completo]] la salida baja expresa la paridad de tres entradas y el [[Def · Acarreo|acarreo]] indica que al menos dos valen uno. Encadena el acarreo para formar palabras.

[[Def · HDL|HDL]] permite describir el circuito. Dibuja primero el recorrido del acarreo entre dos sumadores.

**Lectura focal** · [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02). Busca el mecanismo que explica tu predicción.

## Laboratorio
Construye la tabla de ocho filas y un sumador completo en HDL. Une cuatro y conecta el resultado a un [[Def · Registro|registro]] en un simulador.

## Prueba sin ayuda
¿Qué distingue 15 + 1 de 0 + 0 si solo miras cuatro [[Def · Bit|bits]]?

> [!tip]- Contraste y criterio de salida
> Verifica las 256 parejas de operandos con acarreo inicial cero. Contrasta con el emulador y dibuja cómo añadirías control para CARGA y SUMA.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 7 en [[Manual de estudio]].
