---
id: "grad"
titulo: "Gradiente"
alias: ["gradient", "optimización"]
unidad: "own-cal-02"
requiere: ["derivada", "vector"]
relaciones: {}
nucleo: false
principal: "own-cal-02"
prueba: "¿Restar el gradiente siempre reduce la función?"
contraste: "Un paso demasiado grande puede sobrepasar el mínimo."
problema: "¿Cómo describir variación local en varias direcciones?"
mecanismo: "En espacio euclídeo reúne las derivadas parciales de una función diferenciable. Su producto escalar con un paso aproxima el cambio."
origen: "archivo"
revision: "heredado"
pagina: "idea-grad"
---
# Gradiente

Vector de derivadas parciales que indica la dirección de máximo crecimiento local de una función diferenciable cuando es distinto de cero.

**Ejemplo** · Para f(w) = w² en w = 3, la derivada es 6. ¿Qué sucede con un paso de descenso de tamaño 0.1?

**Conecta** · [[Def · Error cuadrático medio|Error cuadrático medio]] · [[Def · Regresión lineal|Regresión lineal]] · [[Def · Hiperparámetro|Hiperparámetro]]

**Practica** · [[15 · Aprendizaje automático]] · [[Glosario]]

**Para ampliar** · [D2L · regresión desde cero](https://d2l.ai/chapter_linear-regression/linear-regression-scratch.html)

## Comprueba el contexto

**Antes** · Derivada y media aritmética. Dibuja el lugar que ocupa Gradiente en el esquema del reto.

> datos → predicción → pérdida → actualización

**Caso límite del reto** · Un error bajo en entrenamiento no basta para predecir el de entradas nuevas.

**Pista histórica** · Legendre publicó el método de mínimos cuadrados en 1805. Distingue el criterio de ajuste de los algoritmos para minimizarlo.

[Buscar Gradiente en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Gradiente) · [[Seminarios por área]]
