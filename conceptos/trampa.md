---
id: trampa
titulo: Trampa
aliases:
  - trap
area: sistemas-operativos
temario:
  - cs-os-process
requiere: []
prueba: Explica Trampa con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Trampa

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [github.com](https://github.com/mit-pdos/xv6-riscv) · github.com

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Transferencia de control a un manejador por un evento como una excepción o una interrupción en RISC-V.
>
> **Ejemplo** · La instrucción ecall desde usuario provoca una excepción síncrona. ¿Cómo distingue el [[nucleo|núcleo]] esa causa de una interrupción del temporizador?
>
> **Conecta** · [[sys|Llamada al sistema]] · [[nucleo|Núcleo]] · [[stub|Stub]]
>
> **Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]
>
> **Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)
>
> ## Comprueba el contexto
>
> **Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Trampa en el esquema del reto.
>
> > usuario → trampa → manejador → retorno
>
> **Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.
>
> **Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.
>
> [[Seminarios por área]]
