---
id: "contrato"
titulo: "Contrato"
alias: ["requisito", "especificación"]
unidad: "cs-sdf-practices"
requiere: ["imp"]
relaciones: {}
nucleo: false
principal: "cs-sdf-practices"
prueba: "¿Qué falta en «procesar rápido»?"
contraste: "Carga, entorno, métrica, umbral y forma de comprobarlos."
problema: "¿Qué puede esperar alguien que usa un componente?"
mecanismo: "Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio."
origen: "archivo"
revision: "heredado"
pagina: "idea-contrato"
---
# Contrato

Precondiciones y resultados delimitan la responsabilidad de una función.

**Ejemplo** · Una longitud acotada nunca supera n. Con n=0 no necesita leer ningún carácter.

**Prueba** · Formula una postcondición comprobable y un caso de frontera.

**Para ampliar** · SWEBOK v4, cap. 4 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Contrato)

[[02 · C y contratos]] · [[Seminarios por área]] · [[Glosario]]
