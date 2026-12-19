---
id: "stub"
titulo: "Stub"
alias: ["envoltorio"]
unidad: "cs-sdf-practices"
requiere: []
relaciones: {}
nucleo: false
principal: "https://github.com/mit-pdos/xv6-riscv"
prueba: "Explica Stub con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-stub"
---
# Stub

Pequeña rutina que adapta una llamada a otra interfaz.

**Ejemplo** · En xv6 para RISC-V el stub de getpid carga el número de llamada en a7 y ejecuta ecall. ¿Qué [[Def · Registro|registro]] recibe el resultado?

**Conecta** · [[Def · Llamada al sistema|Llamada al sistema]] · [[Def · Trampa|Trampa]] · [[Def · Núcleo|Núcleo]]

**Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]

**Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)

## Comprueba el contexto

**Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Stub en el esquema del reto.

> usuario → trampa → manejador → retorno

**Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.

**Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.

[Buscar Stub en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Stub) · [[Seminarios por área]]
