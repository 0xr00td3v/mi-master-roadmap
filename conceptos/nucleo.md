---
id: nucleo
titulo: Núcleo
aliases:
  - kernel
area: fundamentos-de-sistemas
temario:
  - cs-sf-overview
requiere:
  - so
prueba: Explica Núcleo con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Núcleo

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
> Parte privilegiada del sistema operativo que gestiona recursos y controla accesos al hardware.
>
> **Ejemplo** · El núcleo comprueba si un [[proceso|proceso]] tiene permiso para una operación. ¿Por qué no confiar en una dirección enviada por el usuario?
>
> **Conecta** · [[sys|Llamada al sistema]] · [[trampa|Trampa]] · [[stub|Stub]]
>
> **Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]
>
> **Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)
>
> ## Comprueba el contexto
>
> **Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Núcleo en el esquema del reto.
>
> > usuario → trampa → manejador → retorno
>
> **Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.
>
> **Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.
>
> [[Seminarios por área]]
