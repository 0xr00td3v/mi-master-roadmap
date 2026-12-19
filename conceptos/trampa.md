---
id: "trampa"
titulo: "Trampa"
alias: ["trap"]
unidad: "cs-os-process"
requiere: []
relaciones: {}
nucleo: false
principal: "https://github.com/mit-pdos/xv6-riscv"
prueba: "Explica Trampa con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-trampa"
---
# Trampa

Transferencia de control a un manejador por un evento como una excepción o una interrupción en RISC-V.

**Ejemplo** · La instrucción ecall desde usuario provoca una excepción síncrona. ¿Cómo distingue el [[Def · Núcleo|núcleo]] esa causa de una interrupción del temporizador?

**Conecta** · [[Def · Llamada al sistema|Llamada al sistema]] · [[Def · Núcleo|Núcleo]] · [[Def · Stub|Stub]]

**Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]

**Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)

## Comprueba el contexto

**Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Trampa en el esquema del reto.

> usuario → trampa → manejador → retorno

**Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.

**Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.

[Buscar Trampa en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Trampa) · [[Seminarios por área]]
