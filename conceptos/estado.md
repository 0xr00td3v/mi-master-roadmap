---
id: "estado"
titulo: "Estado"
alias: ["máquina de estados", "autómata finito"]
unidad: "own-dig-02"
requiere: ["modelo"]
relaciones: {}
nucleo: false
principal: "own-dig-02"
prueba: "¿Cuántos estados bastan para indicar si el número de pulsos fue par?"
contraste: "Dos. Alterna en cada pulso."
problema: "¿Qué parte del pasado influye en la siguiente decisión?"
mecanismo: "Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista."
origen: "archivo"
revision: "heredado"
pagina: "idea-estado"
---
# Estado

Una asignación usa el estado previo y produce un valor nuevo.

**Ejemplo** · Con x=2, ejecutar dos veces x=x+3 deja 8. La expresión no es una igualdad algebraica.

**Prueba** · Reconstruye una traza con cero, una y cuatro iteraciones.

**Para ampliar** · Think Python 3, cap. 2 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Estado)

[[01 · Terminal y primer programa]] · [[Seminarios por área]] · [[Glosario]]
