[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Ruta - Del programa a la máquina]]

# ¿Cómo se convierte una instrucción en un cambio de estado?

**Base sugerida** · [[05 · Objetos y ELF]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
El contador de programa selecciona la instrucción. La decodificación separa operación y operando. Define un acumulador de ocho bits que desborda módulo 256.

**Lectura focal** · [Berkeley · instrucciones y registros](https://cs61c.org/). Busca el mecanismo que explica tu predicción.

## Laboratorio
Simula CARGA 254, SUMA 3, ALTO en papel y luego en C. Cada paso imprime contador y acumulador.

## Prueba sin ayuda
Sustituye ALTO por una operación desconocida. ¿Cómo distingues error y parada normal?

> [!tip]- Contraste y criterio de salida
> Obtén 1 antes de parar. Añade límites al contador y un código de error para instrucción inválida.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 6 en [[Manual de estudio]].
