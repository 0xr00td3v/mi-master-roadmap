---
aliases:
- syscall
---

# Llamada al sistema

Solicitud de un programa al [[Def · Núcleo|núcleo]] mediante la interfaz que ofrece el sistema operativo.

**Ejemplo** · En xv6, getpid pide el identificador del [[Def · Proceso|proceso]] actual. ¿Qué parte se ejecuta en modo usuario?

**Conecta** · [[Def · Trampa|Trampa]] · [[Def · Núcleo|Núcleo]] · [[Def · Stub|Stub]]

**Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]

**Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)

## Comprueba el contexto

**Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Llamada al sistema en el esquema del reto.

> usuario → trampa → manejador → retorno

**Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.

**Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.

[Buscar Llamada al sistema en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Llamada%20al%20sistema) · [[Seminarios por área]]
