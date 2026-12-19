---
id: stub
titulo: Stub
aliases:
  - envoltorio
area: fundamentos-de-programacion
temario:
  - cs-sdf-practices
requiere: []
lecturas:
  - "https://github.com/mit-pdos/xv6-riscv"
prueba: Explica Stub con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Stub

Pequeña rutina que adapta una llamada a otra interfaz.

**Ejemplo** · En xv6 para RISC-V el stub de getpid carga el número de llamada en a7 y ejecuta ecall. ¿Qué [[registro|registro]] recibe el resultado?

**Conecta** · [[sys|Llamada al sistema]] · [[trampa|Trampa]] · [[nucleo|Núcleo]]

**Practica** · [[11 · Laboratorio xv6]] · [[Glosario]]

**Para ampliar** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv)

## Comprueba el contexto

**Antes** · Registros y modos de privilegio. Dibuja el lugar que ocupa Stub en el esquema del reto.

> usuario → trampa → manejador → retorno

**Caso límite del reto** · Una llamada ordinaria a una función de tu programa no necesita cambiar al modo supervisor.

**Pista histórica** · El MIT desarrolló xv6 como sucesor docente de UNIX V6. Compara la edición x86 con RISC-V.

[[Seminarios por área]]
