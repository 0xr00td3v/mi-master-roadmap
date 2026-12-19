---
id: "sys"
titulo: "Llamada al sistema"
alias: ["syscall", "syscalls"]
unidad: "cs-os-devices"
requiere: ["so"]
relaciones: {}
nucleo: false
principal: "cs-os-devices"
prueba: "¿Toda función de biblioteca entra en el núcleo?"
contraste: "Una suma local o un cálculo de longitud pueden completarse en modo usuario."
problema: "¿Cómo solicita un programa un servicio protegido?"
mecanismo: "En Linux una interfaz definida permite pasar de código de usuario al núcleo para pedir una operación y recibir un resultado."
origen: "archivo"
revision: "heredado"
pagina: "idea-sys"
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
