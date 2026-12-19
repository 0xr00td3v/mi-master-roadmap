---
id: registro
titulo: Registro
aliases:
  - registro de procesador
area: diseno-digital
temario:
  - own-dig-03
requiere:
  - estado
  - bit
mecanismos:
  - puerta
parte_de:
  - cpu
problema: ¿Dónde guardar un operando inmediato del cálculo?
mecanismo: Un registro de datos mantiene bits que una instrucción puede consultar o cambiar. El diseño físico puede usar biestables.
prueba: ¿Un registro de ocho bits distingue 300 estados a la vez?
contraste: "Puede codificar 256 patrones, insuficientes para identificar 300 valores distintos."
nucleo: false
modulo: "18"
bases_propuestas:
  - biestable
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Registro

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02) · nand2tetris.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Elemento de almacenamiento digital que retiene una palabra de [[bit|bits]].
>
> **Ejemplo** · Un registro de ocho bits puede conservar la salida del sumador entre ciclos. ¿Por qué una puerta sin memoria no basta?
>
> **Conecta** · [[sumador-completo|Sumador completo]] · [[acarreo|Acarreo]] · [[hdl|HDL]]
>
> **Practica** · [[07 · Lógica digital]] · [[Glosario]]
>
> **Para ampliar** · [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02)
>
> ## Comprueba el contexto
>
> **Antes** · Tabla de verdad. Dibuja el lugar que ocupa Registro en el esquema del reto.
>
> > entradas → lógica combinacional → registro
>
> **Caso límite del reto** · Un sumador sin almacenamiento no recuerda la suma del ciclo anterior.
>
> **Pista histórica** · Shannon relacionó álgebra booleana y circuitos de relés en su artículo de 1938.
>
> [[Seminarios por área]]
