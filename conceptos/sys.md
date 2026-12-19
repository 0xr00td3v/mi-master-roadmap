---
id: sys
titulo: Llamada al sistema
aliases:
  - syscall
  - syscalls
area: sistemas-operativos
temario:
  - cs-os-devices
requiere:
  - so
recomienda:
  - puntero
mecanismos:
  - so
problema: ¿Cómo solicita un programa un servicio protegido?
mecanismo: En Linux una interfaz definida permite pasar de código de usuario al núcleo para pedir una operación y recibir un resultado.
prueba: ¿Toda función de biblioteca entra en el núcleo?
contraste: Una suma local o un cálculo de longitud pueden completarse en modo usuario.
nucleo: false
modulo: 1C
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Llamada al sistema

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv) · github.com

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Solicitud de un programa al [[nucleo|núcleo]] mediante la interfaz que ofrece el sistema operativo.
>
> **Ejemplo** · En xv6, getpid pide el identificador del [[proceso|proceso]] actual. ¿Qué parte se ejecuta en modo usuario?
>
> **Conecta** · [[trampa|Trampa]] · [[nucleo|Núcleo]] · [[stub|Stub]]
>
> **Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]
>
> **Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)
>
> ## Comprueba el contexto
>
> **Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Llamada al sistema en el esquema del reto.
>
> > usuario → trampa → manejador → retorno
>
> **Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.
>
> **Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.
>
> [[Seminarios por área]]
